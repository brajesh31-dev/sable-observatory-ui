# Transit Clock

Run, pause or reset an accelerated model clock, with a continuous brass sweep arm.

[Standalone demo](https://brajesh31-dev.github.io/sable-observatory-ui/transit-clock/) · [Component API](https://github.com/brajesh31-dev/sable-observatory-ui/blob/main/docs/components.md)

~~~html
<script type="module" src="https://brajesh31-dev.github.io/sable-observatory-ui/transit-clock/transit-clock.js"></script>
<sable-transit-clock></sable-transit-clock>
~~~

Use the labeled native controls with keyboard, mouse or touch. Public state: `minute: 0–59; running; start(), pause(), reset()`. The bubbling `observatory-change` event carries `{minute, running, reason}`. Property assignments do not emit.

Independent package: `@brajesh31-dev/sable-observatory-ui-transit-clock`. Verify its exact registry/version first or use a checksum-verified local tarball. MIT artwork and code © 2026 Brajesh Kumar.
