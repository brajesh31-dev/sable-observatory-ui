# Component API and events

The standalone modules each register one browser-only tag. The umbrella registers all eight. The bubbling/composed user event is `observatory-change`. Setting a property from application code is silent.

| Element | Public state | Event detail |
| --- | --- | --- |
| `sable-aperture-wheel` | `diameter: 8–100` | `{diameter}` |
| `sable-transit-clock` | `minute: 0–59; running; start(), pause(), reset()` | `{minute, running, reason}` |
| `sable-declination-yoke` | `declination: −90 to +90` | `{declination}` |
| `sable-parallax-slider` | `baseline: −50 to +50 mm` | `{baseline}` |
| `sable-star-catalog` | `target: violet, lamp, saffron, meridian` | `{target}` |
| `sable-occultation-mask` | `separation: −100 to +100; coverage (read-only)` | `{separation, coverage}` |
| `sable-spectral-grating` | `wavelength: 380–740 nm (5 nm steps)` | `{wavelength}` |
| `sable-finder-reticle` | `focusOffset: −100 to +100 μm` | `{focusOffset}` |

Range inputs continuously preview a local value and emit when committed. Parallax direct drag emits once on completion and restores pre-drag state on cancellation. Catalog emits when its native select changes. Transit Clock lifecycle actions start, pause or reset emit `reason`; the ongoing model minute display does not emit events on every tick. Occultation coverage is the percentage overlap of two equal circles in the diagram, not a physical telescope correction.
