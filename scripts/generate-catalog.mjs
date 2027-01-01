#!/usr/bin/env node
// Run from the repository root. No network requests or package dependencies.
import fs from "node:fs";
import assert from "node:assert/strict";

const REPO = "saratonin-git/saratonin-skills";
const START = "<!-- SKILLS_CATALOG:START -->";
const END = "<!-- SKILLS_CATALOG:END -->";
const categories = new Map([
  ["Design", ["🎨", "How it looks & feels"]],
  ["Product", ["🧠", "What to build & why"]],
  ["Engineering", ["⚡", "How it works & ships"]],
  ["Content & Creator", ["🎬", "How you share it"]],
  ["General", ["✨", "Everyday builder boosters"]],
]);

// A deliberately small YAML subset: one JSON string per line, no implicit types.
// A second parser in CI checks that standard YAML readers see the same values.
function parseFrontmatter(text) {
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  assert(match && match[2].trim(), "Expected frontmatter and an instruction body");
  const fm = Object.create(null);
  let nested = false;
  for (const line of match[1].split(/\r?\n/)) {
    if (/^\s*(?:#.*)?$/.test(line)) continue;
    if (line === "metadata:") {
      assert(!nested, "Duplicate metadata");
      fm.metadata = Object.create(null);
      nested = true;
      continue;
    }
    const field = line.match(/^( *)([a-z][a-z0-9_-]*): (".*")$/);
    assert(field && field[1].length === (nested ? 2 : 0), `Invalid field or indentation: ${line}`);
    const [, , key, value] = field;
    const target = nested ? fm.metadata : fm;
    if (!nested) assert(["name", "description", "license", "compatibility", "allowed-tools"].includes(key), `Put ${key} under metadata`);
    assert(!Object.hasOwn(target, key), `Duplicate field: ${key}`);
    const parsed = JSON.parse(value);
    assert(typeof parsed === "string" && parsed.trim() && !/[\u0000-\u001f\u2014]/u.test(parsed), `Invalid string: ${key}`);
    target[key] = parsed;
  }
  assert(nested, "Missing metadata");
  return fm;
}

function loadSkill(slug) {
  const path = `skills/${slug}/SKILL.md`;
  const { name, description, license, metadata: m } = parseFrontmatter(fs.readFileSync(path, "utf8"));
  assert(name === slug && name.length <= 64 && /^[a-z0-9]+(-[a-z0-9]+)*$/.test(name), "Invalid name or folder mismatch");
  assert(description && [...description].length <= 1024 && license, "Check description and license");
  for (const key of ["category", "subcategory", "origin", "tags", "why_i_use_it", "added", "example", "skip_when", "evidence"]) {
    assert(m[key], `Missing metadata.${key}`);
  }
  assert(categories.has(m.category), `Unknown category: ${m.category}`);
  assert(["curated", "original"].includes(m.origin), "Invalid origin");
  assert(/^\d{4}-\d{2}-\d{2}$/.test(m.added) && new Date(m.added).toISOString().startsWith(m.added), "Invalid date");
  const tags = m.tags.split(",").map(tag => tag.trim());
  assert(tags.every(t => /^[a-z0-9]+(-[a-z0-9]+)*$/.test(t)) && new Set(tags).size === tags.length, "Expected unique, lowercase tags");
  let upstream = null;
  if (m.origin === "curated") {
    assert(/^[0-9a-f]{40}$/.test(m.upstream_version), "Expected a full upstream commit");
    assert(/^https:\/\/github\.com\/[\w.-]+\/[\w.-]+\/blob\/main\/[\w./-]+$/.test(m.upstream) && !m.upstream.includes(".."), "Expected a GitHub blob/main file");
    upstream = m.upstream.replace("/blob/main/", `/blob/${m.upstream_version}/`);
    assert(fs.readdirSync(`skills/${slug}`).some(f => /^LICENSE(?:\.md|\.txt)?$/.test(f)), "Missing license notice");
  } else {
    assert(!m.upstream && !m.upstream_version, "Use curated for adaptations");
  }
  if (m.review_url) assert(/^https:\/\/[^\s|<>()[\]]+$/.test(m.review_url) && new URL(m.review_url).hostname, "Invalid review URL");
  return {
    slug, name, description, category: m.category, subcategory: m.subcategory,
    origin: m.origin, upstream, upstream_version: m.upstream_version ?? null, license, tags,
    why_i_use_it: m.why_i_use_it, added: m.added, example: m.example, skip_when: m.skip_when,
    evidence: m.evidence, review_url: m.review_url ?? null, path,
    raw_url: `https://raw.githubusercontent.com/${REPO}/main/${path}`,
  };
}

function loadSkills() {
  const skills = [];
  for (const dir of fs.readdirSync("skills", { withFileTypes: true })) {
    if (!dir.isDirectory()) continue;
    try {
      skills.push(loadSkill(dir.name));
    } catch (error) {
      throw new Error(`skills/${dir.name}/SKILL.md: ${error.message}`, { cause: error });
    }
  }
  return skills.sort((a, b) => a.origin === b.origin ? a.slug.localeCompare(b.slug, "en") : a.origin === "original" ? -1 : 1);
}

function buildCategoryTree(skills) {
  const tree = [];
  for (const [name, [icon, subtitle]] of categories) {
    const groups = new Map();
    for (const skill of skills) {
      if (skill.category !== name) continue;
      if (!groups.has(skill.subcategory)) groups.set(skill.subcategory, []);
      groups.get(skill.subcategory).push(skill.slug);
    }
    if (!groups.size) continue;
    const subcategories = [...groups.keys()].sort().map(key => ({ name: key, skills: groups.get(key) }));
    tree.push({ name, subtitle, icon, subcategories });
  }
  return tree;
}

const label = c => `${c.icon} ${c.name} (${c.subtitle})`;
const cell = text => text.replaceAll("|", "\\|");
function renderCatalogMarkdown(skills, tree) {
  const bySlug = new Map(skills.map(s => [s.slug, s]));
  const lines = ["```text", "saratonin-skills"];
  for (const cat of tree) {
    const last = cat === tree.at(-1);
    lines.push(`${last ? "└" : "├"}── ${label(cat)}`);
    for (const sub of cat.subcategories) {
      const fork = sub === cat.subcategories.at(-1) ? "└" : "├";
      lines.push(`${last ? " " : "│"}   ${fork}── ${sub.name}  →  ${sub.skills.join(", ")}`);
    }
  }
  lines.push("```");
  for (const cat of tree) {
    lines.push("", `### ${label(cat)}`, "", "| Skill | Pick it when... | Try saying | Basis |", "| :--- | :--- | :--- | :--- |");
    for (const sub of cat.subcategories) {
      for (const slug of sub.skills) {
        const s = bySlug.get(slug);
        const source = s.upstream ? `[Source](${s.upstream})` : "Original";
        const basis = s.review_url ? `[${cell(s.evidence)}](${s.review_url})` : cell(s.evidence);
        lines.push(`| [**${slug}**](${s.path}) | ${cell(s.why_i_use_it)} | ${cell(s.example)} | ${source} · ${basis} |`);
      }
    }
  }
  return lines.join("\n");
}

function updateReadme(markdown) {
  const readme = fs.readFileSync("README.md", "utf8");
  const start = readme.indexOf(START);
  const end = readme.indexOf(END);
  assert(start >= 0 && end > start && start === readme.lastIndexOf(START) && end === readme.lastIndexOf(END), "Expected one ordered pair of README catalog markers");
  const updated = `${readme.slice(0, start + START.length)}\n\n${markdown}\n\n${readme.slice(end)}`;
  if (updated !== readme) fs.writeFileSync("README.md", updated);
}

const skills = loadSkills();
const tree = buildCategoryTree(skills);
const catalog = { repo: REPO, count: skills.length, categories: tree, skills };
updateReadme(renderCatalogMarkdown(skills, tree));
fs.writeFileSync("skills.json", JSON.stringify(catalog, null, 2) + "\n");
console.log(`Catalog: ${skills.length} skills across ${tree.length} categories.`);
