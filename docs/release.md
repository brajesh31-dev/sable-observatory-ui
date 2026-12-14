# Release gates

Use the final main commit with locally verified browser, packages and static output. Resolve applicable issues/PRs, dependency alerts and workflow failures. Main, CI, the Pages run and live version.json must identify the exact same SHA. Only dispatch for a new version and never replace old tags.

The release workflow publishes absolute local archives to GitHub Packages, checks exact integrity, performs nine authenticated isolated installs, verifies installed entry bytes, rechecks live SHA and queues and then creates the GitHub Release. Any public npm publication needs a separate qualified action. See [distribution](distribution.md).
