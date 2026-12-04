# InBoxta Landing Page

A Vite + React + TypeScript project containing the supplied InBoxta landing page.

## Requirements
- Node.js (LTS recommended)
- VS Code

## Run on Windows PowerShell

1. Extract this folder.
2. Open the `inboxta-landing-page` folder in VS Code.
3. Open Terminal → New Terminal.
4. Install packages:

   ```powershell
   npm install
   ```

5. Start the development server:

   ```powershell
   npm run dev
   ```

6. Open the local URL printed by Vite (usually http://localhost:5173).

## Production build

```powershell
npm run build
npm run preview
```

## Notes
- Tailwind CSS is configured because the supplied component uses Tailwind utility classes.
- `lucide-react` provides the icons used by the page.
- The page's light/dark theme toggle is implemented in the supplied component.
- Login, signup, Gmail OAuth, and contact interactions are front-end demo UI only; they are not connected to a backend.
