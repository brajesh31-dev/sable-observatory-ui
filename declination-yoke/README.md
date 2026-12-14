# Declination Yoke

Pivot a mounted telescope on its cradled axis from southern to northern declination.

[Standalone demo](https://brajesh31-dev.github.io/sable-observatory-ui/declination-yoke/) · [Component API](https://github.com/brajesh31-dev/sable-observatory-ui/blob/main/docs/components.md)

~~~html
<script type="module" src="https://brajesh31-dev.github.io/sable-observatory-ui/declination-yoke/declination-yoke.js"></script>
<sable-declination-yoke></sable-declination-yoke>
~~~

Use the labeled native controls with keyboard, mouse or touch. Public state: `declination: −90 to +90`. The bubbling `observatory-change` event carries `{declination}`. Property assignments do not emit.

Independent package: `@brajesh31-dev/sable-observatory-ui-declination-yoke`. Verify its exact registry/version first or use a checksum-verified local tarball. MIT artwork and code © 2026 Brajesh Kumar.
