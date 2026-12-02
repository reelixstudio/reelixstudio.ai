# Source for /danneytee

`danneytee/` is the built page; this folder is what builds it. Jekyll skips folders starting with `_`, so none of this is served.

- `app/` — the page (React + three.js via react-three-fiber, Vite). A fork of the MIT web app in
  [dayinji/sen-3d-resume](https://github.com/dayinji/sen-3d-resume); its licence is kept in `app/LICENSE-sen-3d-resume`.
  Only the code is reused. The model, words, pictures and links are Danney's.
- `blend/danney-figure.blend` — the 3D figure: bust, eyes that follow the cursor, the six stickers, focus points and the camera path.
- `rebuild.sh` — rebuild `danneytee/` after a change.
