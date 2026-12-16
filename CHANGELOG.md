# Changelog

All notable changes to this project are documented in this file.
See [docs/releasing.md](docs/releasing.md).

## [0.4.4](https://github.com/ItinerisLtd/wpc-builder/compare/0.4.3...0.4.4) (2026-12-16)


### Bug Fixes

* **customizer:** enqueue controls stylesheet unconditionally ([#154](https://github.com/ItinerisLtd/wpc-builder/issues/154)) ([aaf69fa](https://github.com/ItinerisLtd/wpc-builder/commit/aaf69fa18ac0fcb8a784815dcd6e6c15e958f94b))
* **toggle:** display control title as block ([#155](https://github.com/ItinerisLtd/wpc-builder/issues/155)) ([d478ddd](https://github.com/ItinerisLtd/wpc-builder/commit/d478dddb149a03610e3a22a5e3223c3a4fee198f))

## [0.4.3](https://github.com/ItinerisLtd/wpc-builder/compare/0.4.2...0.4.3) (2026-12-14)


### Bug Fixes

* **image:** preview attachments served from another network site ([#147](https://github.com/ItinerisLtd/wpc-builder/issues/147)) ([bd5f403](https://github.com/ItinerisLtd/wpc-builder/commit/bd5f403bb581b882948e958619d24dc50b5f24ec))

## [0.4.2](https://github.com/ItinerisLtd/wpc-builder/compare/0.4.1...0.4.2) (2026-12-10)


### Bug Fixes

* **editor:** keep untouched Editor values on publish ([#141](https://github.com/ItinerisLtd/wpc-builder/issues/141)) ([4a72a55](https://github.com/ItinerisLtd/wpc-builder/commit/4a72a553b70663f6e9273342ea14fc89e351b7b1))

## [0.4.1](https://github.com/ItinerisLtd/wpc-builder/compare/0.4.0...0.4.1) (2026-12-03)


### Bug Fixes

* **repeater:** support toggle sub-fields ([#136](https://github.com/ItinerisLtd/wpc-builder/issues/136)) ([8393d0c](https://github.com/ItinerisLtd/wpc-builder/commit/8393d0c68f934960950e79746f9f98191c704f2c))

## [0.4.0](https://github.com/ItinerisLtd/wpc-builder/compare/v0.3.2...0.4.0) (2026-11-19)


### Features

* **post-select:** offer a none choice by default ([#118](https://github.com/ItinerisLtd/wpc-builder/issues/118)) ([3c7e020](https://github.com/ItinerisLtd/wpc-builder/commit/3c7e020b28bcf08d9fcd3f6a39032ad2660b715a))


### Bug Fixes

* **ci:** install a Compose release with bake entitlement grants ([#119](https://github.com/ItinerisLtd/wpc-builder/issues/119)) ([d854f7a](https://github.com/ItinerisLtd/wpc-builder/commit/d854f7a4545d854c4329d08b24d5e22dd0315cd2))


### Performance Improvements

* **customizer:** build registrars and section fields only inside their hook callbacks ([#124](https://github.com/ItinerisLtd/wpc-builder/issues/124)) ([0463a52](https://github.com/ItinerisLtd/wpc-builder/commit/0463a52e06aad0fcaa2fc0a4ce6a5c6eff559470))

## [0.3.2] - 2026-09-29

### What's Changed
* chore(deps-dev): bump phpstan/phpstan from 2.2.12 to 2.2.13 by @dependabot[bot] in https://github.com/ItinerisLtd/wpc-builder/pull/46
* chore(deps-dev): bump jsdom from 30.1.0 to 30.1.1 by @dependabot[bot] in https://github.com/ItinerisLtd/wpc-builder/pull/47
* chore(deps-dev): bump @wordpress/e2e-test-utils-playwright from 1.54.0 to 2.1.0 by @dependabot[bot] in https://github.com/ItinerisLtd/wpc-builder/pull/48
* chore(deps-dev): bump vite from 8.3.0 to 8.3.1 by @dependabot[bot] in https://github.com/ItinerisLtd/wpc-builder/pull/49
* chore(deps-dev): bump postcss-nesting from 14.0.1 to 14.0.2 by @dependabot[bot] in https://github.com/ItinerisLtd/wpc-builder/pull/51
* chore(deps-dev): bump vitest from 5.0.1 to 5.0.2 by @dependabot[bot] in https://github.com/ItinerisLtd/wpc-builder/pull/52
* fix(select): enqueue wp-components stylesheet for the enhanced select UI by @codepuncher in https://github.com/ItinerisLtd/wpc-builder/pull/54
* fix(select): mount enhanced select with createRoot by @codepuncher in https://github.com/ItinerisLtd/wpc-builder/pull/55


**Full Changelog**: https://github.com/ItinerisLtd/wpc-builder/compare/v0.3.1...v0.3.2

## [0.3.1] - 2026-09-24

### What's Changed
* fix(assets): auto-resolve Asset::url/path/version to dist/ by @codepuncher in https://github.com/ItinerisLtd/wpc-builder/pull/42
* fix(repeater): follow WP admin colour scheme on focus/active states by @codepuncher in https://github.com/ItinerisLtd/wpc-builder/pull/43
* fix(security): resolve issues found in external security review by @codepuncher in https://github.com/ItinerisLtd/wpc-builder/pull/44


**Full Changelog**: https://github.com/ItinerisLtd/wpc-builder/compare/0.3.0...v0.3.1

## [0.3.0] - 2026-09-23

### What's Changed
* chore(deps-dev): bump @playwright/test from 1.62.1 to 1.63.0 by @dependabot[bot] in https://github.com/ItinerisLtd/wpc-builder/pull/16
* chore(deps-dev): bump eslint from 10.9.1 to 10.10.0 by @dependabot[bot] in https://github.com/ItinerisLtd/wpc-builder/pull/17
* chore(deps-dev): bump stylelint from 17.14.1 to 17.15.0 by @dependabot[bot] in https://github.com/ItinerisLtd/wpc-builder/pull/18
* chore(deps-dev): bump autoprefixer from 10.5.4 to 10.5.5 by @dependabot[bot] in https://github.com/ItinerisLtd/wpc-builder/pull/19
* chore(deps): bump js-yaml by @dependabot[bot] in https://github.com/ItinerisLtd/wpc-builder/pull/20
* chore(deps-dev): bump @wordpress/env from 11.14.0 to 11.15.0 by @dependabot[bot] in https://github.com/ItinerisLtd/wpc-builder/pull/21
* chore(deps-dev): bump vite from 8.2.2 to 8.3.0 by @dependabot[bot] in https://github.com/ItinerisLtd/wpc-builder/pull/24
* chore(deps): bump packagist/artifact-publish-github-action from 1.0.1 to 1.0.2 by @dependabot[bot] in https://github.com/ItinerisLtd/wpc-builder/pull/25
* chore(deps-dev): bump autoprefixer from 10.5.5 to 10.6.0 by @dependabot[bot] in https://github.com/ItinerisLtd/wpc-builder/pull/26
* chore(deps-dev): bump wp-phpunit/wp-phpunit from 7.1.0 to 7.1.1 by @dependabot[bot] in https://github.com/ItinerisLtd/wpc-builder/pull/27
* chore(deps-dev): bump roots/wordpress from 7.1 to 7.1.1 by @dependabot[bot] in https://github.com/ItinerisLtd/wpc-builder/pull/28
* chore(deps-dev): bump adm-zip from 0.6.0 to 0.6.1 by @dependabot[bot] in https://github.com/ItinerisLtd/wpc-builder/pull/29
* chore(deps-dev): bump phpstan/phpstan from 2.2.9 to 2.2.10 by @dependabot[bot] in https://github.com/ItinerisLtd/wpc-builder/pull/30
* chore(deps-dev): bump autoprefixer from 10.6.0 to 10.6.1 by @dependabot[bot] in https://github.com/ItinerisLtd/wpc-builder/pull/33
* chore(deps-dev): bump vitest from 5.0.0 to 5.0.1 by @dependabot[bot] in https://github.com/ItinerisLtd/wpc-builder/pull/31
* chore(deps-dev): bump jsdom from 30.0.1 to 30.1.0 by @dependabot[bot] in https://github.com/ItinerisLtd/wpc-builder/pull/32
* chore(deps-dev): bump phpstan/phpstan from 2.2.10 to 2.2.12 by @dependabot[bot] in https://github.com/ItinerisLtd/wpc-builder/pull/34
* chore(deps-dev): bump eslint from 10.10.0 to 10.11.0 by @dependabot[bot] in https://github.com/ItinerisLtd/wpc-builder/pull/35
* chore(deps-dev): bump roots/wordpress from 7.1.1 to 7.1.2 by @dependabot[bot] in https://github.com/ItinerisLtd/wpc-builder/pull/37
* feat(customizer): add Tabs field/control for grouping a section's fields by @codepuncher in https://github.com/ItinerisLtd/wpc-builder/pull/36


**Full Changelog**: https://github.com/ItinerisLtd/wpc-builder/compare/0.2.0...0.3.0

## [0.2.0] - 2026-09-07

### What's Changed
* chore(deps-dev): bump eslint from 10.8.1 to 10.9.0 by @dependabot[bot] in https://github.com/ItinerisLtd/wpc-builder/pull/2
* chore(deps-dev): bump szepeviktor/phpstan-wordpress from 2.0.3 to 2.0.4 by @dependabot[bot] in https://github.com/ItinerisLtd/wpc-builder/pull/3
* chore(deps-dev): bump eslint from 10.9.0 to 10.9.1 by @dependabot[bot] in https://github.com/ItinerisLtd/wpc-builder/pull/4
* chore(deps): bump adm-zip and @wordpress/env by @dependabot[bot] in https://github.com/ItinerisLtd/wpc-builder/pull/5
* chore(deps-dev): bump @wordpress/e2e-test-utils-playwright from 1.53.0 to 1.54.0 by @dependabot[bot] in https://github.com/ItinerisLtd/wpc-builder/pull/7
* chore(deps): bump fast-uri from 3.1.5 to 3.1.7 by @dependabot[bot] in https://github.com/ItinerisLtd/wpc-builder/pull/8
* test(e2e): full field-type, panel, and Site Identity e2e coverage by @codepuncher in https://github.com/ItinerisLtd/wpc-builder/pull/9
* chore(deps-dev): bump globals from 17.11.0 to 17.12.0 by @dependabot[bot] in https://github.com/ItinerisLtd/wpc-builder/pull/11
* chore(deps-dev): bump vitest from 4.1.11 to 5.0.0 by @dependabot[bot] in https://github.com/ItinerisLtd/wpc-builder/pull/10
* feat(row-label): let RowLabel::fromField() take a custom blank-field label by @codepuncher in https://github.com/ItinerisLtd/wpc-builder/pull/13
* chore(release): exclude changelog-labelled PRs from auto-generated notes by @codepuncher in https://github.com/ItinerisLtd/wpc-builder/pull/14

### New Contributors
* @itinerisbot made their first contribution in https://github.com/ItinerisLtd/wpc-builder/pull/1
* @dependabot[bot] made their first contribution in https://github.com/ItinerisLtd/wpc-builder/pull/2
* @codepuncher made their first contribution in https://github.com/ItinerisLtd/wpc-builder/pull/9

**Full Changelog**: https://github.com/ItinerisLtd/wpc-builder/compare/0.1.0...0.2.0

## [0.1.0] - 2026-08-21

Initial release

**Full Changelog**: https://github.com/ItinerisLtd/wpc-builder/commits/0.1.0
