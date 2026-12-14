# Sable Observatory UI

![Original Sable Observatory plate with a copper telescope, dark indigo sky and a crescent optical field](docs/visuals/night-hero.svg)

**Eight analog instruments for a browser observatory.** Open the iris, shift your baseline, track a simulated occultation, or tune the finder until the star comes into focus. Hand-drawn vector optics in opal, muted violet and copper, by [Brajesh Kumar](https://github.com/brajesh31-dev).

[Live observatory](https://brajesh31-dev.github.io/sable-observatory-ui/) · [Quickstart](#quickstart) · [Documentation](docs/README.md) · [Distribution](docs/distribution.md)

| **8 instruments** | **8 isolated demos** | **9 archive manifests** | **MIT** |
| --- | --- | --- | --- |
| Native, actual input | Independent HTML routes | Eight leaves and one umbrella | Original artwork/code |

## Instrument rack

| Instrument | Operation | Live | Separate package |
| --- | --- | --- | --- |
| [Aperture Wheel](aperture-wheel/README.md) | Set the opening of a six-leaf diaphragm. Each blade pivots away from the optical axis. | [Try it](https://brajesh31-dev.github.io/sable-observatory-ui/aperture-wheel/) | `@brajesh31-dev/sable-observatory-ui-aperture-wheel` |
| [Transit Clock](transit-clock/README.md) | Run, pause or reset an accelerated model clock, with a continuous brass sweep arm. | [Try it](https://brajesh31-dev.github.io/sable-observatory-ui/transit-clock/) | `@brajesh31-dev/sable-observatory-ui-transit-clock` |
| [Declination Yoke](declination-yoke/README.md) | Pivot a mounted telescope on its cradled axis from southern to northern declination. | [Try it](https://brajesh31-dev.github.io/sable-observatory-ui/declination-yoke/) | `@brajesh31-dev/sable-observatory-ui-declination-yoke` |
| [Parallax Slider](parallax-slider/README.md) | Drag the observer's baseline. A foreground star shifts more than the background plate. | [Try it](https://brajesh31-dev.github.io/sable-observatory-ui/parallax-slider/) | `@brajesh31-dev/sable-observatory-ui-parallax-slider` |
| [Star Catalog](star-catalog/README.md) | Select one of four fictional guide stars and move the reticle to its actual location on the chart. | [Try it](https://brajesh31-dev.github.io/sable-observatory-ui/star-catalog/) | `@brajesh31-dev/sable-observatory-ui-star-catalog` |
| [Occultation Mask](occultation-mask/README.md) | Sweep two equal discs across an eye-piece and calculate the circular area covered. | [Try it](https://brajesh31-dev.github.io/sable-observatory-ui/occultation-mask/) | `@brajesh31-dev/sable-observatory-ui-occultation-mask` |
| [Spectral Grating](spectral-grating/README.md) | Move a witness marker across an illustrative 380–740 nm band and read a numeric wavelength. | [Try it](https://brajesh31-dev.github.io/sable-observatory-ui/spectral-grating/) | `@brajesh31-dev/sable-observatory-ui-spectral-grating` |
| [Finder Reticle](finder-reticle/README.md) | Bring a guide star into focus by moving either side of the focal plane. | [Try it](https://brajesh31-dev.github.io/sable-observatory-ui/finder-reticle/) | `@brajesh31-dev/sable-observatory-ui-finder-reticle` |

## Motion studies

![Three original optics studies showing a diaphragm, near/far depth and equal-disc occultation](docs/visuals/choreography.svg)

*Original illustrations, not screenshots.* Adjustable leaves, overlapping discs and two depth plates move separately. Tool state does not depend on drawing or animation finishing. The tools do not replace a calibrated telescope, clock, or observing model.

## Quickstart

Use a browser entry with an HTTP server. Pages is a moving preview, not a pinned release.

~~~html
<script type="module" src="https://brajesh31-dev.github.io/sable-observatory-ui/parallax-slider/parallax-slider.js"></script>
<sable-parallax-slider></sable-parallax-slider>
~~~

~~~js
import '@brajesh31-dev/sable-observatory-ui-parallax-slider';
const parallax = document.querySelector('sable-parallax-slider');
parallax.addEventListener('observatory-change', ({ detail }) => {
  console.log(detail.baseline);
});
~~~

Build and checksum the local archives with `npm run pack`; install a single leaf or the umbrella. Consult [installation](docs/installation.md) and [channel verification](docs/distribution.md) for remote availability.

## Documentation

| Explore | Integrate | Maintain |
| --- | --- | --- |
| [Documentation index](docs/README.md) | [API and semantic events](docs/components.md) | [Verification](docs/verification.md) |
| [Optical choreography](docs/choreography.md) | [Authoring callbacks](docs/authoring.md) | [Release](docs/release.md) |
| [Accessibility](docs/accessibility.md) | [Architecture](docs/architecture.md) | [Support](SUPPORT.md) · [Security](SECURITY.md) · [Contributing](CONTRIBUTING.md) |

Node 22+ is needed for repo tools; the browser components have no runtime dependencies. Use Playwright and Chromium for verification. Local builds are not published Packages or npm versions; verify channels independently.

Original artwork and code © 2026 Brajesh Kumar. [MIT](LICENSE) · [Asset provenance](NOTICE).
