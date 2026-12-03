# Homepage v2

The reelixstudio.ai homepage since 2026-11-30, built from the approved mock in the Room repo
(`reelixstudio/reelix-studio`, `room/docs/mocks/2026-11-29-homepage/final.html`, "Panels").

| File | What it is |
|---|---|
| `../../index.html` | the page |
| `home.css` | the mock's `clean.css`, unchanged |
| `lib.js` | the mock's `lib.js`, paths pointed here, no film files |
| `home.js` | the mock's `new.js`, with the real links and the real waitlist |
| `data.js` | only the demo fields the page reads (no client names, emails or street address) |
| `img/`, `media/` | the pictures the page shows |
| `phone.css`, `phone.js` | the phone layout (≤ 640 px only): one-row header with a menu, flat sections, swipe rows, three notes then "See all", the five parts as a list, email-first waitlist, a bottom dock. Wider screens never load a rule from `phone.css`, and everything `phone.js` adds stays `hidden` there |

- **The film** plays from YouTube (`HOSTED.land` in `home.js`) through youtube-nocookie, only after a click.
  Before the click the frame is a still (`media/land-hero.jpg`), and nothing loads from YouTube.
- **The waitlist** posts `{ email, answers: {}, consent: true, via: "typed" }` to
  `https://room.reelixstudio.ai/api/waitlist`, the same endpoint the old page used. For a local test,
  serve the repo and open `http://localhost:PORT/?wlapi=http://localhost:PORT/api/waitlist` against a stand-in.
- **Open the Room** goes to `https://room.reelixstudio.ai/`; the "What are you making?" box goes to `/new`.

## Putting the old homepage back

The old page and everything it used (`assets/waitlist.js`, `assets/site.css`, `assets/home/`, `assets/recipe/`)
were left in place. Only `index.html` changed. To restore it:

```bash
git checkout 66a55d4 -- index.html
```

then commit and push to `main`. Or revert the merge commit of the pull request that added this folder.
