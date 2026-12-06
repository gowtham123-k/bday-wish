# BIRTHDAY.exe

A cinematic birthday adventure built with React, Vite, Three.js, React Three Fiber, and GSAP.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. Create a production build with `npm run build`.

## Run on Streamlit

The original React birthday experience runs inside a Streamlit page. In Streamlit Community Cloud, select this repository and set **Main file path** to `streamlit_app.py`. Its JavaScript, CSS, photos, and music are embedded into the Streamlit page.

The generated `static/` folder contains the frontend bundle used to build the embedded page, so keep it in the repository. Rebuild it after changing the React app or assets:

```bash
npm install
npm run build:streamlit
```

Run the app locally with:

```bash
python -m pip install -r requirements.txt
streamlit run streamlit_app.py
```

## Personalize

Edit `birthday-content.json` for the name, nickname, birthday, puzzle, captions, love letter, final message, and optional video path. Both the React and Streamlit versions use this file.

- Replace `public/assets/photos/memory-01.jpeg` through `memory-06.jpeg`, or add photos and update the `photos` list in the config. Rebuild the Streamlit static files after replacing them.
- Add your own song at `public/assets/music/favourite-song.mp3`. It only starts after the visitor presses **OUR SONG**.
- To include a video, put it in `public/assets/videos/` and set `videoPath` in the config.
