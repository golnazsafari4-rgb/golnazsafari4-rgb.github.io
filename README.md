# Golnaz Safari

This editable snapshot of [golnazsafari.com](https://golnazsafari.com) includes the 17 pages in the public sitemap and a custom 404 page. It uses plain HTML, CSS, JavaScript and 186 local assets. The older pages need no build step.

## Preview and edit

Open the folder in VS Code and open `index.html` in a browser. Internal links include the filename so they work from disk. To preview over HTTP with an existing Python 3 installation, run the following in the project folder and visit [the local homepage](http://127.0.0.1:8173/). Stop the preview with Control-C.

```sh
python3 -m http.server 8173 --bind 127.0.0.1
```

- Edit the homepage in `index.html` and the Work listing in `project/index.html`. Each project has its own `index.html`. Four additional public entries live under `project/`.
- Look for repeated text when editing a case study. Some sections have separate desktop, tablet and phone markup. Navigation and footers also repeat across pages.
- Use `styles/site.css` for shared styles, layout adjustments and menu behavior. The page layouts are in `styles/pages/`, with local font definitions in `styles/fonts.css`.
- Edit interactions in `scripts/site.js`. Images, fonts, video previews and MP4 demos are under `assets/`.
- The site is designed for a domain root such as `username.github.io`. The root `404.html` handles missing URLs on GitHub Pages. The simple Python server uses its own error page, so open `404.html` directly to preview it.

## Review before publishing

These details match the published site at the time of capture.

- Embodied Shopping and the page under `golnaz-safari/` use a Zaya subtitle. Some older case studies and phone layouts repeat other projects’ descriptions, dates or team details.
- Home lists six projects. Work lists five, omitting Yara, and its Embodied Shopping card goes to Zaya. The homepage card opens Embodied Shopping.
- Some social and booking links go to Babarogic. In particular, the mobile Resume link on interior pages opens a calendar. The desktop and homepage Resume links open Google Drive. Contact, Experience and FAQ links can lead to the homepage.

## Scope and checks

Public page text, media references and link targets were compared with the source, including mobile menus. Local paths and fragment targets were checked. Browser checks covered responsive layouts, direct file and HTTP navigation, the 447 px menu, project cards, research interactions and local MP4 playback.

External destinations and six YouTube videos need internet access. Direct file previews open YouTube separately. HTTP previews load the embedded player on request. One unavailable Task Rabbit preview was replaced with another thumbnail from the same video. Automated checks could not confirm LinkedIn or Behance profile availability.

The site recreates the visible interactions with local code. Timing, effects and some narrow layouts can differ. Four unpublished drafts, unused design components, analytics and tag manager snippets are excluded. There is no live CMS connection.

## Project pages, CV and homepage (January 2027)

The homepage, the CV and the eight project pages were replaced in January 2027. The website before this change is kept under the tag `backup-before-2027`.

- Project pages: `when-families-ask/`, `yara/`, `pillendar/`, `embodied-shopping/`, `kinderlink/`, `taskrabbite/`, `zaya/` and `vibra-vision/`. Texts are in each `index.html`; some interactive texts are in `features.js` or `details.js` beside it. `bundle.js` is generated and should not be edited by hand.
- `shared/` holds the header, footer, type sizes and the film player that all project pages use.
- CV: `cv/index.html`. The PDF beside it is printed from the same page.
- `the-whole-world-is-a-cage/` only leads back to the homepage.

## 3D homepage

`index.html` is the 3D homepage. The previous homepage is kept in `home-classic.html`, and `home-3d.html` only redirects to `index.html`. Text and links are edited in `index.html`, layout and colors in `styles/home-3d.css` and `styles/home-additions.css`. The 3D scene is in `src/home-3d.js`: after changing it, run `npm install` once and then `npm run build`, which writes `scripts/home-3d.js`. The project images in the scene come from `assets/home-3d/`.
