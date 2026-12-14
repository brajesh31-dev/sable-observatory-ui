# Architecture

Each instrument folder is its own package root, with an HTML demo, standalone ESM, documentation, and license. A declarative root gallery imports all eight through a small umbrella entry. No root src folder, runtime dependencies, network data, or required backend.

Open shadow roots keep native inputs and original SVG paint local to each element. Geometry and public state remain separately testable from the paint. CSS transitions stage most optical responses. Parallax follows input with independently timed near/far layers and restores state on pointer cancellation. The model clock samples monotonic time only while running and cancels its interval when detached.

Build output is static and records the exact source hash in version.json. Package output includes a metadata-checked leaf archive for each instrument plus an umbrella and SHA-256 manifest. Browser code is neither a calibrated optical model nor a replacement for astronomical publication data.
