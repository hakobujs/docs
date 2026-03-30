# Requirements Document

## Introduction

Transform the existing Fumadocs documentation site (currently branded for "Seed CLI") into the official Hakobu documentation. This involves three workstreams: (1) re-theming to match the Hakobu landing page colors, (2) rebranding all metadata/SEO/nav to Hakobu, and (3) replacing all doc content with accurate Hakobu project documentation sourced from the actual codebase (`packages/hakobu/README.md`, `docs/` folder, and source code). The user specifically requests that "Build" and "Distribution" be separate doc sections/categories.

## Requirements

### Requirement 1: Theme — Color and Typography Alignment

**User Story:** As a visitor, I want the docs site to visually match the Hakobu landing page, so the brand feels cohesive across marketing and documentation.

#### Acceptance Criteria

1. WHEN the docs site is loaded THEN the primary color SHALL be Hakobu yellow `#facc15` (replacing Seed green `#7cc576`) applied to `--color-fd-primary`, `--color-fd-ring`, and any other Fumadocs CSS variables that reference the old green.
2. WHEN the primary color is used on light backgrounds THEN `--color-fd-primary-foreground` SHALL be set to `#16171d` (dark text) to maintain contrast against the yellow.
3. WHEN dark mode is active THEN the color scheme SHALL use the same Hakobu palette tokens: `hbg (#16171d)`, `hyellow (#facc15)`, `hprimary (#b39aff)`, and `htext (#ffffff)`.
4. WHEN the docs site is loaded THEN the font stack SHALL use Inter as the sans-serif body font, matching the landing page.

### Requirement 2: Branding — Logo, Nav, Metadata, SEO

**User Story:** As a developer, I want the docs site to clearly identify as Hakobu documentation, so I know I'm in the right place.

#### Acceptance Criteria

1. WHEN the sidebar or top nav renders the site title THEN it SHALL display "Hakobu" (not "Seed CLI") with the Hakobu logo (yellow H block or external logo URL).
2. WHEN the GitHub link is rendered THEN it SHALL point to `https://github.com/hakobujs/hakobu` with branch "main".
3. WHEN `<head>` metadata is rendered THEN `<title>` SHALL include "Hakobu" and the meta description SHALL reference "Node.js packager" and "standalone executable".
4. WHEN the Open Graph image is generated THEN the site name SHALL be "Hakobu" and the branding SHALL reflect the yellow/dark theme.
5. WHEN the favicon is loaded THEN it SHALL be a Hakobu-branded icon (replacing the Seed CLI favicon).

### Requirement 3: Documentation Content — Accurate Hakobu Coverage

**User Story:** As a developer evaluating or using Hakobu, I want documentation that accurately covers the tool's features, so I can install, configure, and use it confidently.

#### Acceptance Criteria

1. WHEN the docs index page is loaded THEN it SHALL introduce Hakobu as "the modern Node.js packager — the successor to @yao-pkg/pkg" with a clear value proposition.
2. WHEN the installation page is loaded THEN it SHALL cover: npm/pnpm/yarn/bun install commands for `@hakobu/hakobu`, global vs local install, and verify with `hakobu --version`.
3. WHEN the quick-start page is loaded THEN it SHALL walk through packaging a simple Node.js app into an executable with the `hakobu` CLI command, showing real output.
4. WHEN any doc page references CLI flags, config fields, or API functions THEN the information SHALL be sourced from the actual codebase (`packages/hakobu/README.md`, `docs/` folder, `lib/` source) and SHALL be accurate.
5. ALL inherited non-Hakobu content SHALL be removed — no references to Seed CLI, SeedCLI, seedcli, bun create seedcli, CloakMail, or other unrelated product branding/content SHALL remain.

### Requirement 4: Sidebar Navigation — Separate Build and Distribution

**User Story:** As a developer, I want the docs organized with Build and Distribution as distinct categories, so I can quickly find packaging vs deployment information.

#### Acceptance Criteria

1. WHEN the sidebar is rendered THEN it SHALL contain these top-level sections (at minimum):
   - **Getting Started** — Introduction, Installation, Quick Start
   - **Configuration** — Config reference (package.json "hakobu" field, CLI flags)
   - **Build** — Packaging modes (native/bundle), targets, entry detection, assets, native addons, snapshot filesystem, bytecode compilation, compression
   - **Distribution** — Cross-platform targeting, macOS signing/notarization, Windows PE metadata/signing, Linux AppDir/AppImage, CI/CD integration
   - **API Reference** — Programmatic API (`exec()`, `packageApp()`), TypeScript types
   - **Guides** — Migration from pkg, troubleshooting, runtime support matrix, bundle mode
2. WHEN the "Build" section is navigated THEN it SHALL focus on how Hakobu analyzes, bundles, and compiles your app into a binary.
3. WHEN the "Distribution" section is navigated THEN it SHALL focus on what happens after the binary is produced: signing, platform packaging, CI/CD delivery.
4. WHEN meta.json files are updated THEN the sidebar order SHALL reflect the navigation structure above.

### Requirement 5: Content Quality and Source Accuracy

**User Story:** As a developer reading the docs, I want content that matches the actual tool behavior, so I don't waste time on outdated or incorrect instructions.

#### Acceptance Criteria

1. WHEN CLI commands or flags are documented THEN they SHALL match the flags parsed in `packages/hakobu/lib-es5/bin.js` and `lib/bin.ts`.
2. WHEN configuration options are documented THEN they SHALL match the `HakobuConfig` interface in the source code.
3. WHEN target platforms are listed THEN they SHALL match the 7 active targets: `node24-linux-x64`, `node24-linux-arm64`, `node24-win-x64`, `node24-win-arm64`, `node24-macos-x64`, `node24-macos-arm64`, `node24-linuxstatic-x64`.
4. WHEN existing docs in the `docs/` folder (migration-from-pkg.md, runtime-support.md, bundle-mode.md, target-policy.md, etc.) contain accurate content THEN that content SHALL be adapted into the Fumadocs MDX pages rather than rewritten from scratch.
5. WHEN `packages/hakobu/README.md` contains usage examples THEN those examples SHALL be incorporated into the appropriate doc pages.

### Requirement 6: Code-Only Changes — No Framework Migration

**User Story:** As a developer maintaining the docs, I want changes scoped to content, config, and styles — not framework upgrades.

#### Acceptance Criteria

1. WHEN changes are made THEN the Fumadocs framework, Next.js version, Vinext setup, and Cloudflare deployment config SHALL remain unchanged.
2. WHEN changes are made THEN `bun run build` SHALL succeed with zero errors.
3. WHEN changes are made THEN the search API, LLMs.txt routes, and OG image generation SHALL continue functioning.
