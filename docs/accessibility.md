# Accessibility

Every tool supports native controls: use Tab to focus, Space/Enter for buttons, Arrow/Home/End for ranges, and browser keyboard interactions for select. Parallax direct touch and pointer gestures have the same baseline range fallback. The sky art is decorative, with label, range and numeric output available outside the SVG. The clock announces user button state without reading every tick.

Reduced motion removes CSS transition travel but keeps the same input range, output and observatory-change events. Native scroll is preserved outside the controls and on vertical parallax gestures. Maintain focus rings, exact values and visible legends in your application.

Acceptance covers Chromium desktop, 390px phone emulation, real keyboard/touch, pointer cancellation, and reduced-motion end states. Browser/OS range values, screen-reader interaction, real phone hardware and WCAG conformance require separate checks.
