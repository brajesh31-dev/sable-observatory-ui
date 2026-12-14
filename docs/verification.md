# Verification

Use Node 22+ and Chromium/Playwright in a tooling environment. No runtime dependencies are installed.

~~~sh
tools="$(mktemp -d)"
npm install --prefix "$tools" --ignore-scripts playwright@1.62.1
"$tools/node_modules/.bin/playwright" install chromium
npm test
npm run build
npm run pack
(cd artifacts && sha256sum --check SHA256SUMS)
NODE_PATH="$tools/node_modules" npm run test:browser
~~~

Set CHROMIUM_PATH for an existing compatible browser. Verify all eight leaves independently, their native input and motion endpoints, cold tarball installs, and the shared root. Live Pages SHA, GitHub Release, GitHub Packages and public npm need their own checks.
