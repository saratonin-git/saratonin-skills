#!/usr/bin/env node
/**
 * Zero-dependency catalog generator for saratonin-skills.
 * Scans skills/<slug>/SKILL.md, parses YAML frontmatter, writes skills.json
 * (with flat list + category tree), and updates the catalog inside README.md.
 */

import fs from "node:fs";
import path from "node:path";

const REPO = "saratonin-git/saratonin-skills";
const BRANCH = "main";
const SKILLS_DIR = path.resolve("skills");
const CATALOG_PATH = path.resolve("skills.json");
const README_PATH = path.resolve("README.md");

const START_MARKER = "<!-- SKILLS_CATALOG:START -->";
const END_MARKER = "<!-- SKILLS_CATALOG:END -->";

const CATEGORY_META = {
  Design: {
    icon: "🎨",
    subtitle: "How it looks & feels",
    order: 1,
  },
  Product: {
    icon: "🧠",
    subtitle: "What to build & why",
    order: 2,
  },
  Engineering: {
    icon: "⚡",
    subtitle: "How it works & ships",
    order: 3,
  },
  "Content & Creator": {
    icon: "🎬",
    subtitle: "How you share it",
    order: 4,
  },
  General: {
    icon: "✨",
    subtitle: "Everyday builder boosters",
    order: 5,
  },
};

function getCategoryMeta(category) {
  return (
    CATEGORY_META[category] || {
      icon: "📁",
      subtitle: null,
      order: 99,
    }
  );
}

function formatCategoryLabel(cat) {
  return cat.subtitle ? `${cat.name} (${cat.subtitle})` : cat.name;
}

function parseFrontmatter(markdown) {
  const match = markdown.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return {};

  const data = {};
  const lines = match[1].split(/\r?\n/);
  let currentArrayKey = null;

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;

    if (currentArrayKey && line.startsWith("- ")) {
      data[currentArrayKey].push(stripQuotes(line.slice(2).trim()));
      continue;
    }

    currentArrayKey = null;
    const colonIdx = line.indexOf(":");
    if (colonIdx === -1) continue;

    const key = line.slice(0, colonIdx).trim();
    const rawVal = line.slice(colonIdx + 1).trim();

    if (rawVal === "") {
      data[key] = [];
      currentArrayKey = key;
    } else if (rawVal.startsWith("[") && rawVal.endsWith("]")) {
      data[key] = rawVal
        .slice(1, -1)
        .split(",")
        .map((item) => stripQuotes(item.trim()))
        .filter(Boolean);
    } else {
      data[key] = stripQuotes(rawVal);
    }
  }

  return data;
}

function stripQuotes(val) {
  if (
    (val.startsWith('"') && val.endsWith('"')) ||
    (val.startsWith("'") && val.endsWith("'"))
  ) {
    return val.slice(1, -1);
  }
  return val;
}

function loadSkills() {
  if (!fs.existsSync(SKILLS_DIR)) return [];

  const entries = fs.readdirSync(SKILLS_DIR, { withFileTypes: true });
  const skills = [];

  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    const slug = entry.name;
    const skillFile = path.join(SKILLS_DIR, slug, "SKILL.md");
    if (!fs.existsSync(skillFile)) continue;

    const content = fs.readFileSync(skillFile, "utf8");
    const fm = parseFrontmatter(content);

    skills.push({
      slug,
      name: fm.name || slug,
      description: fm.description || "",
      category: fm.category || "General",
      subcategory: fm.subcategory || "Other",
      origin: fm.origin || "original",
      upstream: fm.upstream || null,
      license: fm.license || null,
      tags: Array.isArray(fm.tags) ? fm.tags : [],
      why_i_use_it: fm.why_i_use_it || null,
      added: fm.added || null,
      path: `skills/${slug}/SKILL.md`,
      raw_url: `https://raw.githubusercontent.com/${REPO}/${BRANCH}/skills/${slug}/SKILL.md`,
    });
  }

  skills.sort((a, b) => {
    if (a.origin !== b.origin) {
      return a.origin === "original" ? -1 : 1;
    }
    return a.name.localeCompare(b.name);
  });

  return skills;
}

function buildCategoryTree(skills) {
  const catMap = new Map();

  for (const skill of skills) {
    if (!catMap.has(skill.category)) {
      catMap.set(skill.category, new Map());
    }
    const subMap = catMap.get(skill.category);
    if (!subMap.has(skill.subcategory)) {
      subMap.set(skill.subcategory, []);
    }
    subMap.get(skill.subcategory).push(skill);
  }

  const sortedCategories = [...catMap.keys()].sort((a, b) => {
    const ma = getCategoryMeta(a);
    const mb = getCategoryMeta(b);
    if (ma.order !== mb.order) return ma.order - mb.order;
    return a.localeCompare(b);
  });

  return sortedCategories.map((category) => {
    const meta = getCategoryMeta(category);
    const subMap = catMap.get(category);
    const subcategories = [...subMap.keys()]
      .sort((a, b) => a.localeCompare(b))
      .map((subcategory) => ({
        name: subcategory,
        skills: subMap.get(subcategory),
      }));

    return {
      name: category,
      subtitle: meta.subtitle,
      icon: meta.icon,
      subcategories,
    };
  });
}

function renderCatalogMarkdown(skills, tree) {
  if (skills.length === 0) {
    return "_No skills added yet._";
  }

  const sections = [];

  // 1. Visual Category Tree
  const treeLines = ["```text", "saratonin-skills"];
  tree.forEach((cat, catIdx) => {
    const isLastCat = catIdx === tree.length - 1;
    const catPrefix = isLastCat ? "└── " : "├── ";
    const childIndent = isLastCat ? "    " : "│   ";
    treeLines.push(`${catPrefix}${cat.icon} ${formatCategoryLabel(cat)}`);

    cat.subcategories.forEach((sub, subIdx) => {
      const isLastSub = subIdx === cat.subcategories.length - 1;
      const subPrefix = isLastSub ? "└── " : "├── ";
      const slugs = sub.skills.map((s) => s.slug).join(", ");
      treeLines.push(`${childIndent}${subPrefix}${sub.name}  →  ${slugs}`);
    });
  });
  treeLines.push("```");
  sections.push(treeLines.join("\n"));

  // 2. Detailed tables grouped by category
  for (const cat of tree) {
    sections.push(`### ${cat.icon} ${formatCategoryLabel(cat)}`);

    const rows = [];
    for (const sub of cat.subcategories) {
      for (const s of sub.skills) {
        const link = `[**${s.name}**](${s.path})`;
        const originBadge =
          s.origin === "original"
            ? "Original"
            : s.upstream
              ? `[Curated](${s.upstream})`
              : "Curated";
        const note = (s.why_i_use_it || s.description).replace(/\|/g, "\\|");
        const tags = s.tags.map((t) => `\`${t}\``).join(" ");
        rows.push(`| ${link} | ${sub.name} | ${originBadge} | ${note} | ${tags} |`);
      }
    }

    sections.push(
      [
        "| Skill | Focus | Origin | Why It's In The Stack | Tags |",
        "| :--- | :--- | :--- | :--- | :--- |",
        ...rows,
      ].join("\n")
    );
  }

  return sections.join("\n\n");
}

function updateReadme(catalogMarkdown) {
  if (!fs.existsSync(README_PATH)) return;
  const readme = fs.readFileSync(README_PATH, "utf8");
  const startIdx = readme.indexOf(START_MARKER);
  const endIdx = readme.indexOf(END_MARKER);

  if (startIdx === -1 || endIdx === -1) {
    console.warn("Catalog markers not found in README.md; skipping README update.");
    return;
  }

  const before = readme.slice(0, startIdx + START_MARKER.length);
  const after = readme.slice(endIdx);
  const updated = `${before}\n\n${catalogMarkdown}\n\n${after}`;
  fs.writeFileSync(README_PATH, updated, "utf8");
}

const skills = loadSkills();
const tree = buildCategoryTree(skills);

const catalog = {
  repo: REPO,
  count: skills.length,
  categories: tree.map((cat) => ({
    name: cat.name,
    subtitle: cat.subtitle,
    icon: cat.icon,
    subcategories: cat.subcategories.map((sub) => ({
      name: sub.name,
      skills: sub.skills.map((s) => s.slug),
    })),
  })),
  skills,
};

fs.writeFileSync(CATALOG_PATH, `${JSON.stringify(catalog, null, 2)}\n`, "utf8");
updateReadme(renderCatalogMarkdown(skills, tree));

console.log(
  `Generated skills.json and updated README.md with ${skills.length} skill(s) across ${tree.length} category(ies).`
);
