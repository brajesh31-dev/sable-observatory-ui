# Spectral Grating

Move a witness marker across an illustrative 380–740 nm band and read a numeric wavelength.

[Standalone demo](https://brajesh31-dev.github.io/sable-observatory-ui/spectral-grating/) · [Component API](https://github.com/brajesh31-dev/sable-observatory-ui/blob/main/docs/components.md)

~~~html
<script type="module" src="https://brajesh31-dev.github.io/sable-observatory-ui/spectral-grating/spectral-grating.js"></script>
<sable-spectral-grating></sable-spectral-grating>
~~~

Use the labeled native controls with keyboard, mouse or touch. Public state: `wavelength: 380–740 nm (5 nm steps)`. The bubbling `observatory-change` event carries `{wavelength}`. Property assignments do not emit.

Independent package: `@brajesh31-dev/sable-observatory-ui-spectral-grating`. Verify its exact registry/version first or use a checksum-verified local tarball. MIT artwork and code © 2026 Brajesh Kumar.
