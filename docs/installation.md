# Installation

Serve native modules over HTTP. Copy a reviewed module or use Pages as a moving preview:

~~~html
<script type="module" src="https://brajesh31-dev.github.io/sable-observatory-ui/finder-reticle/finder-reticle.js"></script>
<sable-finder-reticle></sable-finder-reticle>
~~~

Run npm run pack, verify (cd artifacts && sha256sum --check SHA256SUMS), then install a selected tarball from your checkout or an identically verified release. The umbrella registers everything; one standalone leaf registers only itself.

Use authorized credentials for GitHub Packages, kept in local environment or CI settings. Once exact versions are verified in the desired registry, these are independent commands, not a required sequence:

~~~sh
npm install @brajesh31-dev/sable-observatory-ui-aperture-wheel@1.0.0
npm install @brajesh31-dev/sable-observatory-ui-transit-clock@1.0.0
npm install @brajesh31-dev/sable-observatory-ui-declination-yoke@1.0.0
npm install @brajesh31-dev/sable-observatory-ui-parallax-slider@1.0.0
npm install @brajesh31-dev/sable-observatory-ui-star-catalog@1.0.0
npm install @brajesh31-dev/sable-observatory-ui-occultation-mask@1.0.0
npm install @brajesh31-dev/sable-observatory-ui-spectral-grating@1.0.0
npm install @brajesh31-dev/sable-observatory-ui-finder-reticle@1.0.0
~~~

Public npm and GitHub Packages are separate; see [distribution](distribution.md).
