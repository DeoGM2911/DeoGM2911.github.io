# Academic personal website

A lightweight academic website for Dung Dinh Tran, an undergraduate researcher applying to PhD programs. Its simple, text-first layout is inspired by the al-folio example while keeping this repository dependency-free. It includes a home page and three dedicated project pages.

Edit `index.html` and the files in `projects/` to update biographical details and research results. The site draws on the resume, statement of purpose, and transcript in the ignored `documents/` directory, plus public GitHub repositories. Those source documents are not deployed. There is no publications section.

The portrait is `assets/bio.jpg`. Its on-page crop is controlled by `.profile-photo` in `styles.css`.

Open `index.html` in a browser to preview it locally. To build and check the deployable `dist/` directory, run `node scripts/build.mjs` followed by `node scripts/check.mjs`.
