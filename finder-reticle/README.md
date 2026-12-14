# Finder Reticle

Bring a guide star into focus by moving either side of the focal plane.

[Standalone demo](https://brajesh31-dev.github.io/sable-observatory-ui/finder-reticle/) · [Component API](https://github.com/brajesh31-dev/sable-observatory-ui/blob/main/docs/components.md)

~~~html
<script type="module" src="https://brajesh31-dev.github.io/sable-observatory-ui/finder-reticle/finder-reticle.js"></script>
<sable-finder-reticle></sable-finder-reticle>
~~~

Use the labeled native controls with keyboard, mouse or touch. Public state: `focusOffset: −100 to +100 μm`. The bubbling `observatory-change` event carries `{focusOffset}`. Property assignments do not emit.

Independent package: `@brajesh31-dev/sable-observatory-ui-finder-reticle`. Verify its exact registry/version first or use a checksum-verified local tarball. MIT artwork and code © 2026 Brajesh Kumar.
