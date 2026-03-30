# Feature Design

## Overview

Rebrand the Fumadocs site from "Seed CLI" to "Hakobu" across three layers:

1. **Theme** — Swap CSS variables in `global.css` from green to Hakobu yellow/dark. Update OG image route colors.
2. **Branding** — Rewrite `lib/layout.shared.tsx` (nav title, GitHub URL), `app/layout.tsx` (metadata/icons), `app/og/[...slug]/route.tsx` (site name/colors), and `app/llms.txt/route.ts` (route header branding).
3. **Content** — Delete all inherited non-Hakobu MDX pages. Create new MDX pages organized into 6 sidebar sections, sourced primarily from `docs/`, `packages/hakobu/lib/*.ts`, `packages/hakobu/package.json`, and only selectively from `packages/hakobu/README.md` after verification against the current codebase.

No framework, build pipeline, or deployment changes.

---

## 1. Theme Changes

### `app/global.css`

```css
@import 'tailwindcss';
@import 'fumadocs-ui/css/neutral.css';
@import 'fumadocs-ui/css/preset.css';

:root {
  --hakobu-hbg: #16171d;
  --hakobu-hyellow: #facc15;
  --hakobu-hprimary: #b39aff;
  --hakobu-htext: #ffffff;

  --color-fd-primary: #facc15;
  --color-fd-primary-foreground: #16171d;
  --color-fd-ring: #facc15;
}

.dark {
  --color-fd-primary: #facc15;
  --color-fd-primary-foreground: #16171d;
  --color-fd-ring: #facc15;
}

body {
  background-color: var(--hakobu-hbg);
  color: var(--hakobu-htext);
}

::selection {
  background: rgba(250, 204, 21, 0.3);
  color: #facc15;
}
```

Rationale: Yellow `#facc15` is the Hakobu brand accent. The explicit Hakobu tokens make the docs theme share the same palette vocabulary as the landing page instead of only changing the accent color. Dark foreground `#16171d` ensures legibility on yellow. Any additional Fumadocs variables currently tied to the old green should be remapped to these Hakobu tokens during implementation.

### Font

`app/layout.tsx` already imports `Inter` from `next/font/google` — no change needed (Req 1.4 satisfied).

---

## 2. Branding Changes

### `lib/layout.shared.tsx`

```typescript
export const gitConfig = {
  user: 'hakobujs',
  repo: 'hakobu',
  branch: 'main',
};

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: (
        <>
          <div style={{
            width: 24, height: 24, borderRadius: 4,
            backgroundColor: '#facc15', display: 'flex',
            alignItems: 'center', justifyContent: 'center',
            color: '#16171d', fontWeight: 900, fontSize: 14,
          }}>
            H
          </div>
          Hakobu
        </>
      ),
    },
    githubUrl: `https://github.com/${gitConfig.user}/${gitConfig.repo}`,
  };
}
```

Changes: nav title → "Hakobu" with yellow H block (matching landing page logo), GitHub URL → `hakobujs/hakobu`, remove external logo image dependency.

### `app/layout.tsx` — Root metadata

Add default metadata export:

```typescript
export const metadata: Metadata = {
  title: {
    default: 'Hakobu Docs',
    template: '%s — Hakobu',
  },
  description: 'Documentation for Hakobu — the modern Node.js packager. Package your app into a standalone cross-platform binary.',
  icons: {
    icon: '/favicon.ico',
  },
};
```

### `app/og/[...slug]/route.tsx`

Replace all Seed CLI references:
- Background gradient: `rgba(124, 197, 118, 0.3)` → `rgba(250, 204, 21, 0.3)` (yellow)
- Site name text: `"Seed CLI"` → `"Hakobu"`
- Site name color: `rgb(124, 197, 118)` → `rgb(250, 204, 21)`

### `app/llms.txt/route.ts`

Replace the route header string:
- `# Seed CLI Documentation` → `# Hakobu Documentation`

### Favicon

Use a single concrete approach:
- Manually replace `app/favicon.ico` and `public/logo.ico` with Hakobu-branded assets
- Reference the active site icon via `metadata.icons` in `app/layout.tsx`
- Ensure the old Seed favicon is no longer the active site icon

---

## 3. Content Structure

### Sidebar Navigation (`content/docs/meta.json`)

```json
{
  "pages": [
    "index",
    "installation",
    "quick-start",
    "---Configuration---",
    "...configuration",
    "---Build---",
    "...build",
    "---Distribution---",
    "...distribution",
    "---API Reference---",
    "...api",
    "---Guides---",
    "...guides"
  ]
}
```

### File Map — New MDX Pages

All files live under `content/docs/`. Each has frontmatter with `title` and `description`.

### Source-of-Truth Hierarchy

1. `docs/*.md`, `packages/hakobu/lib/*.ts`, `packages/hakobu/lib-es5/*.js`, and `packages/hakobu/package.json` are the authoritative product sources.
2. `packages/hakobu/README.md` may only be used for examples or wording that are first verified against the current CLI/source behavior.
3. Inherited `pkg` / `@yao-pkg/pkg` README examples must not be copied verbatim into the new docs unless they have been explicitly rewritten and revalidated for Hakobu.

#### Getting Started (root level)

| File | Title | Primary source |
|---|---|---|
| `index.mdx` | Introduction | landing page copy + `docs/migration-from-pkg.md` + verified product facts from source |
| `installation.mdx` | Installation | `packages/hakobu/package.json` + `docs/migration-from-pkg.md` + verified CLI install flow |
| `quick-start.mdx` | Quick Start | `docs/migration-from-pkg.md` + `packages/hakobu/lib/bin.ts` + verified command output |

#### Configuration (`configuration/`)

| File | Title | Primary source |
|---|---|---|
| `configuration/meta.json` | — | Sidebar ordering |
| `configuration/package-json.mdx` | Package.json Config | `packages/hakobu/lib/config.ts` + `docs/migration-from-pkg.md` |
| `configuration/cli-flags.mdx` | CLI Flags Reference | `packages/hakobu/lib/bin.ts` + `packages/hakobu/lib-es5/bin.js` |

#### Build (`build/`)

| File | Title | Primary source |
|---|---|---|
| `build/meta.json` | — | Sidebar ordering |
| `build/targets.mdx` | Targets | `docs/target-policy.md` + `packages/hakobu/lib/packager.ts` |
| `build/native-mode.mdx` | Native Mode | `docs/runtime-support.md` + `packages/hakobu/lib/packager.ts` |
| `build/bundle-mode.mdx` | Bundle Mode | `docs/bundle-mode.md` |
| `build/assets.mdx` | Assets & Scripts | `packages/hakobu/lib/config.ts` + `docs/runtime-support.md` + verified examples |
| `build/native-addons.mdx` | Native Addons | `docs/runtime-support.md` native addons section |
| `build/snapshot-filesystem.mdx` | Snapshot Filesystem | `docs/runtime-support.md` + `packages/hakobu/lib/snapshot-fs.ts` + `packages/hakobu/lib/bootstrap.ts` |
| `build/compression.mdx` | Compression | `packages/hakobu/lib/bin.ts` + `packages/hakobu/lib/compress_type.ts` + verified CLI behavior |

#### Distribution (`distribution/`)

| File | Title | Primary source |
|---|---|---|
| `distribution/meta.json` | — | Sidebar ordering |
| `distribution/cross-platform.mdx` | Cross-Platform Targeting | `docs/multi-target.md` + `docs/target-policy.md` |
| `distribution/macos-signing.mdx` | macOS Signing & Notarization | `docs/macos-notarization.md` |
| `distribution/windows-signing.mdx` | Windows Signing & Metadata | `docs/windows-signing.md` + `docs/exe-metadata.md` |
| `distribution/linux-packaging.mdx` | Linux AppDir & AppImage | `packages/hakobu/lib/appdir.ts` + `packages/hakobu/lib/bin.ts` |
| `distribution/ci-cd.mdx` | CI/CD Integration | `docs/target-policy.md` + `docs/release-contract.md` + verified workflow patterns |

#### API Reference (`api/`)

| File | Title | Primary source |
|---|---|---|
| `api/meta.json` | — | Sidebar ordering |
| `api/programmatic.mdx` | Programmatic API | `packages/hakobu/lib/index.ts` + `docs/multi-target.md` + verified examples |

#### Guides (`guides/`)

| File | Title | Primary source |
|---|---|---|
| `guides/meta.json` | — | Sidebar ordering |
| `guides/migration-from-pkg.mdx` | Migration from pkg | `docs/migration-from-pkg.md` |
| `guides/runtime-support.mdx` | Runtime Support Matrix | `docs/runtime-support.md` |
| `guides/troubleshooting.mdx` | Troubleshooting | `docs/runtime-support.md` + validation records/checklists + verified failure cases from source |

### Files to Delete

All existing Seed CLI content pages under `content/docs/`:
- `content/docs/index.mdx` (replaced)
- `content/docs/installation.mdx` (replaced)
- `content/docs/quick-start.mdx` (replaced)
- `content/docs/llms-txt.mdx` (remove — Seed-specific)
- `content/docs/concepts/` (entire directory — Seed concepts)
- `content/docs/modules/` (entire directory — Seed modules)
- `content/docs/cli/` (entire directory — Seed CLI tools)

### Content Adaptation Strategy

For each page, the source material is adapted (not copy-pasted) into MDX:
- Frontmatter with `title` and `description`
- Fumadocs components: `<Callout>`, `<Steps>`, `<Tabs>`, `<Cards>`, `<Card>`
- Code blocks with `title` prop for filenames
- Tables for reference data (CLI flags, config options, targets)
- Cross-links between pages using relative paths

Content from `docs/*.md` files is restructured into the Fumadocs format but the technical substance is preserved where accurate. Any material taken from `packages/hakobu/README.md` must be cross-checked against the current package name, CLI help text, config interface, and source behavior before it is used.

---

## 4. Files Modified Summary

| File | Change type |
|---|---|
| `app/global.css` | Edit — swap color variables |
| `lib/layout.shared.tsx` | Edit — nav title, git config |
| `app/layout.tsx` | Edit — add Metadata export + branded icons |
| `app/og/[...slug]/route.tsx` | Edit — colors and site name |
| `app/llms.txt/route.ts` | Edit — update route header branding |
| `app/favicon.ico` | Manual replacement — Hakobu favicon |
| `public/logo.ico` | Manual replacement if still used by the app or deployment environment |
| `content/docs/meta.json` | Rewrite — new sidebar structure |
| `content/docs/index.mdx` | Rewrite |
| `content/docs/installation.mdx` | Rewrite |
| `content/docs/quick-start.mdx` | Rewrite |
| `content/docs/llms-txt.mdx` | Delete |
| `content/docs/concepts/*` | Delete entire directory |
| `content/docs/modules/*` | Delete entire directory |
| `content/docs/cli/*` | Delete entire directory |
| `content/docs/configuration/*` | New directory + 2 MDX + meta.json |
| `content/docs/build/*` | New directory + 7 MDX + meta.json |
| `content/docs/distribution/*` | New directory + 5 MDX + meta.json |
| `content/docs/api/*` | New directory + 1 MDX + meta.json |
| `content/docs/guides/*` | New directory + 3 MDX + meta.json |

**Total**: ~21 new MDX pages, 3 rewrites, ~20 deletions (Seed content).

---

## 5. Testing Strategy

- `bun run build` must succeed with zero errors
- All sidebar links resolve (no 404s)
- Search API returns Hakobu content (no Seed CLI results)
- OG images render with yellow/dark branding
- `/llms.txt` returns `# Hakobu Documentation` as the header
- `rg -ni "Seed CLI|SeedCLI|seedcli|CloakMail" app content lib components` returns zero matches
