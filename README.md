# BIRTHDAY.exe

A cinematic birthday adventure built with React, Vite, Three.js, React Three Fiber, and GSAP.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. Create a production build with `npm run build`.

## Personalize

Edit `src/config/config.js` for the name, nickname, birthday, puzzle, captions, love letter, final message, and optional video path.

- Replace `public/assets/photos/memory-01.jpeg` through `memory-06.jpeg`, or add photos and update the `photos` list in the config.
- Add your own song at `public/assets/music/favourite-song.mp3`. It only starts after the visitor presses **OUR SONG**.
- To include a video, put it in `public/assets/videos/` and set `videoPath` in the config.
