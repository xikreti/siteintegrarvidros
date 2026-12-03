Recreate the website "Halden Arkitekter" with high visual fidelity as a React site using Vite. The objective is to reproduce the exact experience of the current landing page which functions as a high-fidelity iframe-based architectural portfolio.

### SOURCE QUIRKS
- The site utilizes a Gzip-compressed and Base64-encoded HTML blob as its primary source of truth, rendered through an iframe `srcDoc`.
- If the decompression fails, a fallback white-on-black link appears in the top-left corner.
- The root styling forces a full-viewport, overflow-hidden container.

### CRITICAL FIDELITY CONSTRAINTS
- The background must be strictly `#0d0d0d` (near black) during any loading or fallback state.
- The iframe must allow `autoplay` and `fullscreen` to maintain the interactive nature of the architectural showcase.
- No additional navbars, footers, or overlays should be added; the codebase suggests a single-page immersive experience.

### TECH STACK / DEPENDENCIES
- React 18.2.0 (Functional Components, Hooks)
- Vite 5.4.21
- TypeScript 5.6.3
- DecompressionStream API (Native browser support required for Gzip handling)

### GLOBAL STYLE
- `html, body, #root`: width: 100%, height: 100%, margin: 0, padding: 0, overflow: hidden.
- Background Color: `#0d0d0d`
- Text Color (Fallback): `#fff`

### ASSET MAP
- Primary Iframe Source (Internal): Decompressed HTML from `halden-data.ts`
- External Fallback Link: `https://halden-arkitekter.aura.build/`

### MEDIA BEHAVIOR
- **Iframe**: Title: "Halden Arkitekter — Architecture & Interiors".
- **Attributes**: `allow="autoplay; fullscreen"`.
- **Styles**: `display: block`, `width: 100%`, `height: 100%`, `border: none`.

### LAYER STACK / POSITIONING MAP
- **Foreground (Iframe Layer)**: Occupies 100% of the viewport. Z-index implicitly top.
- **Background Layer**: `#0d0d0d` fill, visible before the `page` state is set.
- **Fallback Layer (Conditional)**: An `<a>` tag positioned at the top-left with `padding: 24px`, only visible if decompression fails.

### CODEBASE MAP
- `src/App.tsx`: Main logic for Base64 decoding, Gzip decompression (using `DecompressionStream`), and state management (`page`, `failed`).
- `src/halden-data.ts`: Exports a massive Base64 string containing the full website markup.
- `src/main.tsx`: Standard React 18 root rendering.
- `style.css`: Global reset for 100% width/height and hidden overflow.

### COMPONENT / STATE CONTRACTS
- `page` state: Stores the decompressed HTML string.
- `failed` state: Boolean for error handling.
- `useEffect`: Triggers on mount; converts Base64 to `Uint8Array`, pipes through `DecompressionStream("gzip")`, and converts the resulting stream to text.

### SECTION 1 - IMMERSIVE VIEWER
- The entire page is a single `srcDoc` iframe.
- Copy (SEO/Meta): "Halden Arkitekter — Architecture & Interiors".
- Fallback text: "Open Halden Arkitekter".

### IMPLEMENTATION REQUIREMENTS
- Implement the decompression logic exactly: `Uint8Array.from(atob(packedPage), c => c.charCodeAt(0))` then use the `Response` and `Blob` APIs to pipe through `DecompressionStream("gzip")`.
- Ensure the `iframe` occupies the full screen without scrollbars.
- Use the exact Base64 string provided in the source for `halden-data.ts` to ensure the content is identical.