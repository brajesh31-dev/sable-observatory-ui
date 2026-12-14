# Star Catalog

Select one of four fictional guide stars and move the reticle to its actual location on the chart.

[Standalone demo](https://brajesh31-dev.github.io/sable-observatory-ui/star-catalog/) · [Component API](https://github.com/brajesh31-dev/sable-observatory-ui/blob/main/docs/components.md)

~~~html
<script type="module" src="https://brajesh31-dev.github.io/sable-observatory-ui/star-catalog/star-catalog.js"></script>
<sable-star-catalog></sable-star-catalog>
~~~

Use the labeled native controls with keyboard, mouse or touch. Public state: `target: violet, lamp, saffron, meridian`. The bubbling `observatory-change` event carries `{target}`. Property assignments do not emit.

Independent package: `@brajesh31-dev/sable-observatory-ui-star-catalog`. Verify its exact registry/version first or use a checksum-verified local tarball. MIT artwork and code © 2026 Brajesh Kumar.
