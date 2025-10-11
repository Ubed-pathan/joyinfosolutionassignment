# MyEwaCare - Frontend (Internship)

This repository contains a React + Vite + Tailwind CSS scaffold implementing the UI for the "Multispeciality Surgery Consultations" page from the design attachments.

Tech stack
- React 18
- Vite
- Tailwind CSS v3

Setup (Windows / bash)

1. Open a bash terminal in the `frontend` directory.
2. Install dependencies:

```bash
npm install
```

If you encounter dependency resolution errors on older npm versions, run:

```bash
npm install --legacy-peer-deps
```

Troubleshooting tips:
- Use a recent Node.js and npm (npm v9+ recommended). Older npm clients sometimes have stricter peerDependency behavior.
- If you see weird cache-related errors, try:

```bash
npm cache clean --force
```

3. Start the development server:

```bash
npm run dev
```

This will start Vite on the default port (5173). Open http://localhost:5173 to view the app.

Notes
- I added placeholder images and simplified SVGs to match the layout and color palette. Replace `img` placeholders in `src/components` with real assets as needed.
- To build for production run `npm run build` and preview with `npm run preview`.
