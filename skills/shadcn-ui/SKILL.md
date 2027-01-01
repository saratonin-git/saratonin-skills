---
name: shadcn-ui
description: Manages shadcn/ui components and design systems — adding, searching, fixing, styling, and composing UI with semantic tokens and CLI tooling.
category: Design
subcategory: Frontend & UI
origin: curated
upstream: https://ui.shadcn.com
license: MIT
tags: [design-system, react, tailwind, ui]
why_i_use_it: Stops AI agents from hand-rolling custom divs and hardcoded hex colors — enforces semantic tokens and accessible Radix/shadcn composition.
added: 2027-01-01
---

# shadcn/ui

A framework for building UI, components, and design systems. Components are added as source code to the project via the CLI (`pnpm dlx shadcn@latest` or `npx shadcn@latest`).

## Principles

1. **Use existing components first.** Check `src/components/ui/` and run `pnpm dlx shadcn@latest search` before writing custom UI markup.
2. **Compose, don't reinvent.** Combine `Card`, `Badge`, `Table`, `Tabs`, `Chart`, `Sheet`, `Separator`, `Progress`, and `Button` rather than hand-rolling styled `div`s.
3. **Use built-in variants before custom styles.** Prefer `variant="outline"`, `size="sm"`, etc.
4. **Use semantic tokens.** Use `bg-background`, `bg-card`, `text-foreground`, `text-muted-foreground`, `border-border` — never raw Tailwind palette colors or hardcoded hex values inside components.

## Critical Rules

- **`className` for layout, not styling.** Avoid overriding core component typography/color internals unnecessarily.
- **No `space-x-*` or `space-y-*`.** Always use `flex gap-*` or `flex flex-col gap-*`.
- **Use `size-*` for equal width/height.** (`size-10`, not `w-10 h-10`).
- **Use `cn()` from `@/lib/utils`** for conditional classes.
- **Full Card composition.** Use `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter` instead of dumping everything into `CardContent`.
- **Accessible Overlays.** `Dialog`, `Sheet`, and `Drawer` always require a Title (`SheetTitle` / `DialogTitle`; use `className="sr-only"` if visually hidden).
- **Tabs.** `TabsTrigger` must always live inside `TabsList`.
- **Use `Badge`, `Separator`, `Alert`, `Progress`, `Table`, and `Chart` (Recharts)** instead of custom-styled spans, borders, or hand-drawn SVG bars.
- **TypeScript `verbatimModuleSyntax`.** Always use `import type` for type-only imports.

## CLI Workflow

1. Inspect project config: `pnpm dlx shadcn@latest info --json`
2. Search registry: `pnpm dlx shadcn@latest search <query>`
3. Add components: `pnpm dlx shadcn@latest add <component>`
4. Fetch docs: `pnpm dlx shadcn@latest docs <component>`
