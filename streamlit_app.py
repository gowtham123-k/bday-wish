from pathlib import Path

import streamlit as st


ROOT = Path(__file__).resolve().parent
APP_HTML = ROOT / "static" / "index.html"

st.set_page_config(
    page_title="BIRTHDAY.exe",
    page_icon="💗",
    layout="wide",
    initial_sidebar_state="collapsed",
)

if not APP_HTML.is_file():
    st.error(
        "The birthday app files are missing. Rebuild the app with "
        "`npm run build:streamlit` and include the generated `static/` folder."
    )
    st.stop()

st.iframe(
    APP_HTML,
    height=900,
    tab_index=0,
    alt="Interactive birthday experience with photos, music, and seven missions.",
)
