import base64
import json
import mimetypes
import re
from pathlib import Path
from urllib.parse import urlsplit

import streamlit as st


ROOT = Path(__file__).resolve().parent
STATIC_ROOT = ROOT / "static"
APP_HTML = STATIC_ROOT / "index.html"
with (ROOT / "birthday-content.json").open(encoding="utf-8") as content_file:
    CONFIG = json.load(content_file)


def _static_file(url):
    relative_path = urlsplit(url).path.removeprefix("/app/static/").lstrip("/")
    return STATIC_ROOT / relative_path


def _build_embedded_app():
    html = APP_HTML.read_text(encoding="utf-8")
    script_link = re.search(
        r'<script\b[^>]*\bsrc="([^"]+\.js)"[^>]*></script>', html
    )
    style_link = re.search(
        r'<link\b[^>]*\brel="stylesheet"[^>]*\bhref="([^"]+\.css)"[^>]*>',
        html,
    )
    if script_link is None or style_link is None:
        raise RuntimeError("The Streamlit frontend build is missing its JS or CSS bundle.")

    script = _static_file(script_link.group(1)).read_text(encoding="utf-8")
    styles = _static_file(style_link.group(1)).read_text(encoding="utf-8")
    asset_urls = [
        CONFIG["musicPath"],
        *(photo["src"] for photo in CONFIG["photos"]),
    ]
    if CONFIG["videoPath"]:
        asset_urls.append(CONFIG["videoPath"])

    for asset_url in dict.fromkeys(asset_urls):
        if not asset_url.startswith("/assets/"):
            continue
        asset_file = ROOT / "public" / asset_url.lstrip("/")
        if not asset_file.is_file():
            if asset_url == CONFIG["videoPath"]:
                continue
            raise FileNotFoundError(f"Birthday asset not found: {asset_file}")

        mime_type = mimetypes.guess_type(asset_file.name)[0] or "application/octet-stream"
        data = base64.b64encode(asset_file.read_bytes()).decode("ascii")
        data_url = f"data:{mime_type};base64,{data}"
        asset_literal = json.dumps(asset_url)
        if asset_literal not in script:
            raise RuntimeError(f"Birthday asset was not found in the JS bundle: {asset_url}")
        script = script.replace(asset_literal, json.dumps(data_url))

    safe_script = script.replace("</script", "<\\/script")
    safe_styles = styles.replace("</style", "<\\/style")
    html = html.replace(
        script_link.group(0),
        f'<script type="module">{safe_script}</script>',
        1,
    )
    html = html.replace(
        style_link.group(0),
        f"<style>{safe_styles}</style>",
        1,
    )
    return re.sub(r'<link\b[^>]*\brel="modulepreload"[^>]*>', "", html)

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
    _build_embedded_app(),
    height=900,
    tab_index=0,
    alt="Interactive birthday experience with photos, music, and seven missions.",
)
