# GrimReign website

The public website of GrimReign: Shadows of Valroth, served by GitHub Pages at https://grimreign.download.

Plain HTML, CSS and JavaScript, nothing to build. `index.html` holds the text, `style.css` the look, `site.js` the gallery and class cards.

| Folder | What it holds |
|---|---|
| `img/`, `video/`, `fonts/` | Pictures, the trailer and the two fonts (both SIL Open Font License) |
| `download/` | The signed Android app |
| `android/` | Source of the Android app, a full-screen window around the online game |

## Android app

Every push that changes `android/` builds an unsigned app and puts it on the `build` branch. It is then signed with the private GrimReign key, which must never be put in this repository. An update only installs over the old app if it is signed with the same key and has a higher `versionCode`.

## Credits

Game art and sound seen here come in large part from the [Flare](https://flarerpg.org) project, changed and used under CC BY-SA 3.0.
