# Daylight as Form — the slide library

The catalogue website of the Design V studio "Let There Be Light"
(ARC 523F, UT Austin, Fall 2026): 245 case studies of light-shaping
strategies for the dense urban block, browsable as a slide-library light
table — filter by the two formal families (subtractive / additive) and the
four cultures of light (harvest / filter / fragment / buffer); click any
slide to project it.

## Structure

Static site, no build step. `index.html`, `style.css`, `app.js` are authored;
`data.js` and `images/` are **generated** from the studio repository's
`catalogue/` folder:

```
python <studio-repo>/toolkit/build_web.py E:\Claude\daylight-as-form
```

Rerun after any catalogue change, then commit here.

## Develop / deploy

- Local: `python -m http.server` in this folder.
- Vercel: import this repo (or `npx vercel` from this folder) — no build
  command, output directory `./`.

Plates generated with Nano Banana 2; each image's prompt is logged in the
studio repository. © Design V studio, UT Austin School of Architecture.
