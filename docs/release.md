# Release

## Commands
Run them in this order. Stop at the first one that fails.

1. Version: set `version` in `package.json`.
2. Commit and push the version.
3. Checks: `bash scripts/check.sh` and `bash scripts/audit.sh`.
4. Smoke test: `bash scripts/smoke.sh` (needs the network) installs a pack of this checkout in a clean app. Then
   `pnpm build`, `pnpm exec vite preview` and open the site. After step 6, run
   `bash scripts/smoke.sh github:ngtongsheng/design-system#v1.2.3` to prove that the tag installs.
5. Manual list below, when the change touches one of its checks.
6. Tag: `git tag -a v1.2.3 -m "v1.2.3"` on the checked commit of `main`, then `git push origin v1.2.3`.
7. Build: none. Apps install the tag from GitHub.

A pushed tag is never moved or reused; a fix gets the next patch version.

## Manual list
At most 10 checks that need ears, eyes or hardware; everything else belongs in `scripts/check.sh`. A person does
them. A release waits for a check only when the change since the last tag touches its files; the release notes name the checks
that were skipped.

| # | Do | Expect | Files |
|---|---|---|---|
