# SMSL Lab website

Plain HTML/CSS/JS. No build step. Open `index.html` in a browser, or run `python3 -m http.server 8000` in this folder.

## Pages

| File | What it is |
|---|---|
| `index.html` | Home: spotlight hero, about, featured research, gallery, news, supporters |
| `people.html`, `research.html`, `publications.html` | Content pages |
| `DWTB.html` | Decommissioned Wind Turbine Blades project page (replaces the old "Join Us" page) |
| `style.css` | All styling. Colors and fonts are the variables at the top |
| `script.js` | Mobile menu, spotlight slider, "show older news" |

## Editing the spotlight hero (home page)

- Each highlight is one `<section class="spotlight-slide ...">` block in `index.html`. Copy a block to add one; delete one to remove it.
- With 2 or more slides, arrows and the progress bar appear and it auto-rotates every 8 seconds. With 1 slide the controls hide themselves.
- **Photo:** save a landscape image (about 1920x900, under 400 KB) as `images/dwtb-hero.jpg`. It automatically replaces the built-in turbine artwork on the home hero and the DWTB page banner. A dark overlay keeps the text readable.
- **Photo credit chip:** uncomment the `<span class="credit">` line in the slide.
- The second slide ("Welcome to the lab!") uses a plain color gradient. Edit the names or delete it.

## Images the pages expect (add these to `images/`)

`featured1-3.jpg`, `gallery1-4.jpg`, `research1-3.jpg`, `dwtb1-3.jpg`, `people/*.jpg`, optional `dwtb-hero.jpg`.
Compress each to under about 300 KB. Filenames are case-sensitive on GitHub Pages.

Logos already included: `lablogo.svg`, `UHlogo.png` (trimmed), `UHlogo-white.png` (for the dark footer), `oesi.png`.

## Navigation and shared parts

The header and footer are copied into every page. If you add a page or change a link, edit all five `.html` files (search for `<nav` and `<footer`).

## Publish (GitHub Pages, then Cloudflare)

1. Create a public repo (ideally under a lab or organization account), e.g. `smsl-lab.github.io`.
2. Upload the contents of this folder, then Settings -> Pages -> Deploy from branch `main`, folder `/ (root)`.
3. Site appears at `https://<account>.github.io/` within a couple of minutes. Every push updates it.
4. When ready for a domain: buy it in Cloudflare (ask UH IT first whether a `uh.edu` address is required or available), add CNAME records for `@` and `www` pointing to `<account>.github.io` (DNS only at first), then enter the domain in Settings -> Pages -> Custom domain and tick Enforce HTTPS.

## Things to fill in before going public

Search the files for `[` (bracketed text) and "Replace with" to find placeholders: about text, focus areas, featured papers, DWTB goals and projects, funding, people, publications.
