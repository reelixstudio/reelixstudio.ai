#!/bin/zsh
# Rebuild reelixstudio.ai/danneytee from this folder. Run from the repo root: ./_about-src/rebuild.sh
# Optional first step after editing the figure in Blender: export blend/danney-figure.blend to blend/me-raw.glb
# (glTF, "force sampling" on), then this script shrinks it and renames the camera clip to CameraAction.
set -e
R=$(cd "$(dirname "$0")/.." && pwd)
if [ -f "$R/_about-src/blend/me-raw.glb" ]; then
  cd "$R/_about-src/blend"
  npx -y @gltf-transform/cli@4.1.1 optimize me-raw.glb me.glb --texture-compress webp --texture-size 1024 --compress quantize --simplify false --prune false --join false --flatten false --instance false >/dev/null
  python3 - me.glb "$R/_about-src/app/public/models/me.glb" <<'PY'
import sys,json,struct
d=open(sys.argv[1],'rb').read();n=struct.unpack('<I',d[12:16])[0];j=json.loads(d[20:20+n])
for a in j['animations']: a['name']='CameraAction'
js=json.dumps(j,separators=(',',':')).encode();js+=b' '*((4-len(js)%4)%4);rest=d[20+n:]
open(sys.argv[2],'wb').write(struct.pack('<III',0x46546C67,2,20+len(js)+len(rest))+struct.pack('<II',len(js),0x4E4F534A)+js+rest)
PY
fi
cd "$R/_about-src/app" && npm install --silent && npx vite build --outDir dist >/dev/null
rm -rf "$R/danneytee" && cp -R "$R/_about-src/app/dist" "$R/danneytee" && du -sh "$R/danneytee"
