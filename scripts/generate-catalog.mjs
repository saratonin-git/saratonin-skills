#!/usr/bin/env node
/**
 * Zero-dependency catalog generator for saratonin-skills.
 * Scans skills/<slug>/SKILL.md, parses YAML frontmatter, writes skills.json,
 * and updates the catalog table inside README.md.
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

  // Sort: original first, then curated, then alphabetically by name
  skills.sort((a, b) => {
    if (a.origin !== b.origin) {
      return a.origin === "original" ? -1 : 1;
    }
    return a.name.localeCompare(b.name);
  });

  return skills;
}

function renderCatalogMarkdown(skills) {
  if (skills.length === 0) {
    return "_No skills added yet._";
  }

  const rows = skills.map((s) => {
    const link = `[**${s.name}**](${s.path})`;
    const originBadge =
      s.origin === "original"
        ? "Original"
        : s.upstream
          ? `[Curated](${s.upstream})`
          : "Curated";
    const tags = s.tags.map((t) => `\`${t}\``).join(" ");
    const desc = s.description.replace(/\|/g, "\\|");
    return `| ${link} | ${originBadge} | ${desc} | ${tags} |`;
  });

  return [
    "| Skill | Origin | Description | Tags |",
    "| :--- | :--- | :--- | :--- |",
    ...rows,
  ].join("\n");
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
const catalog = {
  repo: REPO,
  count: skills.length,
  skills,
};

fs.writeFileSync(CATALOG_PATH, `${JSON.stringify(catalog, null, 2)}\n`, "utf8");
updateReadme(renderCatalogMarkdown(skills));

console.log(`Generated skills.json and updated README.md with ${skills.length} skill(s).`);
