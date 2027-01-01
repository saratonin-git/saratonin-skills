---
name: "shadcn-ui"
description: "Use when building or fixing shadcn/ui components: search the registry, compose existing primitives and apply semantic tokens in a React project."
license: "MIT"
metadata:
  category: "Design"
  subcategory: "Frontend & UI"
  origin: "curated"
  upstream: "https://github.com/shadcn-ui/ui/blob/main/skills/shadcn/SKILL.md"
  upstream_version: "8e277dbcc3cb2753c3f0354455338f68443e63f8"
  tags: "design-system, react, tailwind, ui"
  why_i_use_it: "The new screen should look like it belongs in the existing app."
  added: "2027-01-01"
  example: "Build a keyboard-friendly invite dialog using our existing components."
  skip_when: "The project uses a different component library."
  evidence: "CLI docs"
  review_url: "https://ui.shadcn.com/docs/cli"
---

# shadcn/ui

Saratonin's local composition guide, checked against the official shadcn skill. It is not the full upstream package. See [MIT notice](LICENSE.md).

Use in a shadcn project. If another component library is established, stop and use that library instead of adding a second one. Read `components.json`, package manager and aliases first. Components are added as project source code, so preserve local changes.

## Principles

1. **Use existing components first.** Check the configured UI directory (often `src/components/ui/`) and search the registry before writing custom UI markup.
2. **Compose, don't reinvent.** Combine `Card`, `Badge`, `Table`, `Tabs`, `Chart`, `Sheet`, `Separator`, `Progress`, and `Button` rather than hand-rolling styled `div`s.
3. **Use built-in variants before custom styles.** Prefer `variant="outline"`, `size="sm"`, etc.
4. **Use semantic tokens.** Use `bg-background`, `bg-card`, `text-foreground`, `text-muted-foreground`, `border-border`, never raw Tailwind palette colors or hardcoded hex values inside components.

## Critical Rules

- **`className` for layout, not styling.** Avoid overriding core component typography/color internals unnecessarily.
- **No `space-x-*` or `space-y-*`.** Always use `flex gap-*` or `flex flex-col gap-*`.
- **Use `size-*` for equal width/height.** (`size-10`, not `w-10 h-10`).
- **Use `cn()` from `@/lib/utils`** for conditional classes, respecting the project's configured alias.
- **Full Card composition.** Use `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter` instead of dumping everything into `CardContent`.
- **Accessible Overlays.** `Dialog`, `Sheet`, and `Drawer` always require a Title (`SheetTitle` / `DialogTitle` / `DrawerTitle`; use `className="sr-only"` if visually hidden).
- **Tabs.** `TabsTrigger` must always live inside `TabsList`.
- **Use `Badge`, `Separator`, `Alert`, `Progress`, `Table`, and `Chart` (Recharts)** instead of custom-styled spans, borders, or hand-drawn SVG bars.
- **TypeScript `verbatimModuleSyntax`.** Always use `import type` for type-only imports.

## CLI workflow

Use the project's approved runner and version. The examples use pnpm; for npm, substitute `npx shadcn@latest`. If a package download or project change needs permission, ask first.

1. Inspect project config: `pnpm dlx shadcn@latest info --json`
2. Search the registry: `pnpm dlx shadcn@latest search @shadcn -q "dialog"`
3. Check the API: `pnpm dlx shadcn@latest docs dialog`
4. Only if missing and authorized: `pnpm dlx shadcn@latest add dialog`. Do not overwrite local components.

For an invite dialog, test opening by keyboard, tab order, validation, Escape and focus returning to the trigger. Report what was reused, what changed and which checks you actually ran.
