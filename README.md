# Mohamed Shaaban Elarief — Portfolio Website

A lightweight, zero-framework single-page portfolio inspired by a retro pixel-art + terminal/DevOps aesthetic. Supports **Dark / Light mode**, **English / Arabic (RTL)** switching, responsive mobile navigation, animated DevSecOps pipeline visuals, and reduced-motion accessibility.

## Quick Customization

Open `script.js` and edit `PROFILE_CONFIG` at the top of the file:

```js
const PROFILE_CONFIG = {
  email: 'Mohamed.elarief28@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/your-handle/', // paste your exact LinkedIn URL
  githubUrl: 'https://github.com/your-username',            // optional
  photoUrl: 'Photo.jpg'                                    // optional headshot placed in this folder
};
```

Leaving `linkedinUrl`, `githubUrl`, or `photoUrl` empty gracefully hides the unused link or displays the pixel-art `ME` avatar.

## Preview Locally

Double-click `index.html` or run a local static server:

```powershell
python -m http.server 8080
```

Then open `http://localhost:8080`.

## Deploy to GitHub Pages

1. Create a public repo named `<your-username>.github.io` (or any repo name).
2. Push `index.html`, `styles.css`, `script.js`, and `Photo.jpg` to `main`.
3. In GitHub: **Settings → Pages → Build and deployment → Deploy from branch (`main`, `/ (root)`)**.
4. Your portfolio goes live in ~1 minute at `https://<your-username>.github.io/`.
