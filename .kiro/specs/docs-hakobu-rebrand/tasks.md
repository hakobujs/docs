# Implementation Plan

- [ ] 1. Theme — CSS variables and global styles
  - [ ] 1.1 Rewrite `app/global.css`
    - Replace green `#7cc576` with Hakobu yellow `#facc15` for `--color-fd-primary` and `--color-fd-ring`
    - Set `--color-fd-primary-foreground` to `#16171d`
    - Add Hakobu palette tokens (`--hakobu-hbg`, `--hakobu-hyellow`, `--hakobu-hprimary`, `--hakobu-htext`)
    - Add body background, color, and `::selection` styles per design
    - _Requirements: 1.1, 1.2, 1.3_

- [ ] 2. Branding — Nav, metadata, OG, favicon, LLMs route
  - [ ] 2.1 Rewrite `lib/layout.shared.tsx`
    - Change `gitConfig` to `{ user: 'hakobujs', repo: 'hakobu', branch: 'main' }`
    - Change nav title to yellow "H" block + "Hakobu" text (inline style, no external image)
    - Remove Seed CLI logo image import
    - _Requirements: 2.1, 2.2_

  - [ ] 2.2 Update `app/layout.tsx` with Hakobu metadata and favicon reference
    - Add `export const metadata: Metadata` with title template `'%s — Hakobu'`, default `'Hakobu Docs'`, description, and `icons: { icon: '/favicon.ico' }`
    - _Requirements: 2.3, 2.5_

  - [ ] 2.3 Update `app/og/[...slug]/route.tsx`
    - Replace gradient color `rgba(124, 197, 118, 0.3)` → `rgba(250, 204, 21, 0.3)`
    - Replace site name `"Seed CLI"` → `"Hakobu"`
    - Replace site name color `rgb(124, 197, 118)` → `rgb(250, 204, 21)`
    - _Requirements: 2.4_

  - [ ] 2.4 Update `app/llms.txt/route.ts` header branding
    - Replace `# Seed CLI Documentation` → `# Hakobu Documentation` (or equivalent header string)
    - _Requirements: 3.5_

  - [ ] 2.5 Wire the Hakobu favicon asset provided manually by the user
    - Update `metadata.icons` in `app/layout.tsx` to reference the final favicon asset path
    - Ensure the old Seed favicon is no longer the active site icon
    - _Requirements: 2.5_

- [ ] 3. Delete all inherited Seed CLI content
  - [ ] 3.1 Delete Seed-specific content directories and files
    - Delete `content/docs/concepts/` directory (all files + meta.json)
    - Delete `content/docs/modules/` directory (all files + meta.json)
    - Delete `content/docs/cli/` directory (all files + meta.json)
    - Delete `content/docs/llms-txt.mdx`
    - _Requirements: 3.5_

- [ ] 4. Sidebar navigation structure
  - [ ] 4.1 Rewrite `content/docs/meta.json`
    - Define new sidebar: Getting Started (index, installation, quick-start), Configuration, Build, Distribution, API Reference, Guides
    - _Requirements: 4.1, 4.4_

  - [ ] 4.2 Create section `meta.json` files
    - `content/docs/configuration/meta.json` — page order: package-json, cli-flags
    - `content/docs/build/meta.json` — page order: targets, native-mode, bundle-mode, assets, native-addons, snapshot-filesystem, compression
    - `content/docs/distribution/meta.json` — page order: cross-platform, macos-signing, windows-signing, linux-packaging, ci-cd
    - `content/docs/api/meta.json` — page order: programmatic
    - `content/docs/guides/meta.json` — page order: migration-from-pkg, runtime-support, troubleshooting
    - _Requirements: 4.1, 4.4_

- [ ] 5. Getting Started pages (root level)
  - [ ] 5.0 Review `packages/hakobu/README.md` for reusable examples before writing docs pages
    - Identify only the examples that can be verified against the current Hakobu package name, CLI help text, config interface, and source behavior
    - Map each verified example to the appropriate destination page instead of copying inherited `pkg` examples verbatim
    - _Requirements: 5.5_

  - [ ] 5.1 Rewrite `content/docs/index.mdx`
    - Introduce Hakobu as "the modern Node.js packager — the successor to @yao-pkg/pkg"
    - Value proposition, feature highlights, at least one verified usage example, Next Steps cards
    - Source: landing page copy + `docs/migration-from-pkg.md` + verified product facts
    - _Requirements: 3.1, 5.5_

  - [ ] 5.2 Rewrite `content/docs/installation.mdx`
    - npm/pnpm/yarn/bun install tabs for `@hakobu/hakobu`
    - Global vs local install, verify with `hakobu --version`
    - Reuse any verified install/usage examples from `packages/hakobu/README.md` only after cross-checking them against the current package
    - Source: `packages/hakobu/package.json` + `docs/migration-from-pkg.md`
    - _Requirements: 3.2, 5.5_

  - [ ] 5.3 Rewrite `content/docs/quick-start.mdx`
    - Walk through packaging a hello-world Node.js app
    - Show the `hakobu` CLI command and real verified output captured from the current tool or a verified fixture run
    - Source: `docs/migration-from-pkg.md` + `packages/hakobu/lib/bin.ts`
    - _Requirements: 3.3_

- [ ] 6. Configuration pages
  - [ ] 6.1 Create `content/docs/configuration/package-json.mdx`
    - Document the `"hakobu"` field in package.json with all config options
    - Legacy `"pkg"` field backward compatibility note
    - Source: `packages/hakobu/lib/config.ts` + `docs/migration-from-pkg.md`
    - _Requirements: 3.4, 5.2_

  - [ ] 6.2 Create `content/docs/configuration/cli-flags.mdx`
    - Complete CLI flags reference table with flag, alias, type, description, default
    - Source: `packages/hakobu/lib/bin.ts` + `packages/hakobu/lib-es5/bin.js`
    - _Requirements: 3.4, 5.1_

- [ ] 7. Build section pages
  - [ ] 7.1 Create `content/docs/build/targets.mdx`
    - Target identifier format, 7 active targets, tier classification
    - Source: `docs/target-policy.md`
    - _Requirements: 4.2, 5.3_

  - [ ] 7.2 Create `content/docs/build/native-mode.mdx`
    - Default packaging mode, entry detection, how it works, ESM/CJS support, what gets included, and current bytecode/source behavior
    - Explicitly explain Hakobu's current behavior where inherited `pkg` docs mention bytecode compilation, so the Build section still covers that topic accurately
    - Source: `docs/runtime-support.md`
    - _Requirements: 4.1, 4.2, 5.4_

  - [ ] 7.3 Create `content/docs/build/bundle-mode.mdx`
    - When to use, Rolldown integration, CLI usage, semantic differences from native mode
    - Source: `docs/bundle-mode.md`
    - _Requirements: 4.2_

  - [ ] 7.4 Create `content/docs/build/assets.mdx`
    - Scripts and assets glob patterns, include/exclude, how assets are embedded
    - Source: `packages/hakobu/lib/config.ts` + `docs/runtime-support.md`
    - _Requirements: 4.2_

  - [ ] 7.5 Create `content/docs/build/native-addons.mdx`
    - .node file handling, extraction, caching, compilation requirements
    - Source: `docs/runtime-support.md` native addons section
    - _Requirements: 4.2_

  - [ ] 7.6 Create `content/docs/build/snapshot-filesystem.mdx`
    - /snapshot/ prefix, path resolution, __dirname vs process.cwd(), require behavior
    - Source: `docs/runtime-support.md` + source code
    - _Requirements: 4.2_

  - [ ] 7.7 Create `content/docs/build/compression.mdx`
    - Brotli/GZip options, CLI flags, tradeoffs
    - Source: `packages/hakobu/lib/bin.ts` + `packages/hakobu/lib/compress_type.ts`
    - _Requirements: 4.2_

- [ ] 8. Distribution section pages
  - [ ] 8.1 Create `content/docs/distribution/cross-platform.mdx`
    - Multi-target builds, target specification, cross-compilation
    - Source: `docs/multi-target.md` + `docs/target-policy.md`
    - _Requirements: 4.3_

  - [ ] 8.2 Create `content/docs/distribution/macos-signing.mdx`
    - Code signing, notarization, entitlements
    - Source: `docs/macos-notarization.md`
    - _Requirements: 4.3_

  - [ ] 8.3 Create `content/docs/distribution/windows-signing.mdx`
    - PE metadata injection, Authenticode signing
    - Source: `docs/windows-signing.md` + `docs/exe-metadata.md`
    - _Requirements: 4.3_

  - [ ] 8.4 Create `content/docs/distribution/linux-packaging.mdx`
    - AppDir structure, AppImage creation
    - Source: `packages/hakobu/lib/appdir.ts` + `packages/hakobu/lib/bin.ts`
    - _Requirements: 4.3_

  - [ ] 8.5 Create `content/docs/distribution/ci-cd.mdx`
    - GitHub Actions example, caching, multi-target matrix builds
    - Source: `docs/target-policy.md` + `docs/release-contract.md`
    - _Requirements: 4.3_

- [ ] 9. API Reference page
  - [ ] 9.1 Create `content/docs/api/programmatic.mdx`
    - `exec()` and `packageApp()` functions, TypeScript types, usage examples
    - Source: `packages/hakobu/lib/index.ts` + `docs/multi-target.md`
    - _Requirements: 3.4, 5.2_

- [ ] 10. Guides pages
  - [ ] 10.1 Create `content/docs/guides/migration-from-pkg.mdx`
    - Step-by-step migration from @yao-pkg/pkg, config field mapping, behavioral differences
    - Source: `docs/migration-from-pkg.md` (adapt directly)
    - _Requirements: 5.4_

  - [ ] 10.2 Create `content/docs/guides/runtime-support.mdx`
    - Feature matrix: ESM, CJS, child_process, worker_threads, native addons, known limits
    - Source: `docs/runtime-support.md` (adapt directly)
    - _Requirements: 5.4_

  - [ ] 10.3 Create `content/docs/guides/troubleshooting.mdx`
    - Common errors, debug flags, environment variables, known issues
    - Source: `docs/runtime-support.md` known limits + validation records
    - _Requirements: 3.4_

- [ ] 11. Cleanup and build verification
  - [ ] 11.1 Run `rg -ni "Seed CLI|SeedCLI|seedcli|CloakMail" app content lib components` and fix any remaining references
    - _Requirements: 3.5_

  - [ ] 11.2 Run `bun run build` and fix any errors
    - Verify all sidebar links resolve (no 404s)
    - Verify search API returns Hakobu content
    - _Requirements: 6.2, 6.3_

  - [ ] 11.3 Verify `/llms.txt` route output after the rebrand
    - Confirm the response header is `# Hakobu Documentation`
    - Confirm the route still lists docs pages correctly after content replacement
    - _Requirements: 6.3_

  - [ ] 11.4 Verify generated OG images use Hakobu branding
    - Check a representative docs page OG route and confirm it renders the Hakobu site name with yellow/dark branding
    - _Requirements: 2.4, 6.3_
