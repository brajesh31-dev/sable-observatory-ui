# Occultation Mask

Sweep two equal discs across an eye-piece and calculate the circular area covered.

[Standalone demo](https://brajesh31-dev.github.io/sable-observatory-ui/occultation-mask/) · [Component API](https://github.com/brajesh31-dev/sable-observatory-ui/blob/main/docs/components.md)

~~~html
<script type="module" src="https://brajesh31-dev.github.io/sable-observatory-ui/occultation-mask/occultation-mask.js"></script>
<sable-occultation-mask></sable-occultation-mask>
~~~

Use the labeled native controls with keyboard, mouse or touch. Public state: `separation: −100 to +100; coverage (read-only)`. The bubbling `observatory-change` event carries `{separation, coverage}`. Property assignments do not emit.

Independent package: `@brajesh31-dev/sable-observatory-ui-occultation-mask`. Verify its exact registry/version first or use a checksum-verified local tarball. MIT artwork and code © 2026 Brajesh Kumar.
