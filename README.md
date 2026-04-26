## Birthday Website (Countdown + Celebration)

This project is a birthday countdown website that automatically switches to a celebration page when the countdown ends.

### Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:5173`

### Customize (names, message, date)

Edit:
- `src/birthdayConfig.js`

Important field:
- `targetDateISO`: use format `"YYYY-MM-DDTHH:MM:SS"` (example: `"2026-01-15T00:00:00"`)

### Add photos (VERY IMPORTANT)

Put exactly **6** images here:
- `public/images/pic1.jpg`
- `public/images/pic2.jpg`
- `public/images/pic3.jpg`
- `public/images/pic4.jpg`
- `public/images/pic5.jpg`
- `public/images/pic6.jpg`

Notes:
- Use `.jpg` names exactly as above (lowercase).
- Recommended size: square or portrait, at least 800px wide.

### Add music (optional)

Put your song here:
- `public/music.mp3`

Then click **Play music** on the celebration page (browsers require a user click).

### OR play music from YouTube (optional)

1. Find the YouTube video you want.
2. Copy the **video id** from the URL:
   - Example URL: `https://www.youtube.com/watch?v=dQw4w9WgXcQ`
   - Video ID is: `dQw4w9WgXcQ`
3. Paste that ID into:
   - `src/birthdayConfig.js` → `youtubeVideoId`
4. On the celebration page click **Play YouTube song**.

### Test celebration (preview)

On the countdown page there is a **Test Celebration** button.

Before sharing the website, remove the test button:
- file: `src/pages/CountdownPage.jsx`
- delete the lines between:
  - `/* ⚠️ TEST BUTTON - delete it from here⚠️ */`
  - `/* ⚠️ END TEST BUTTON - DELETE UP TO HERE ⚠️ */`

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
