# chakraspace.in

The company website: plain HTML and CSS, no build step.

| File | What it is |
| --- | --- |
| `index.html` | Home: intro, featured products, custom requirements, call to action |
| `products.html` | Products list (add a card here for each new product) |
| `air-bearing.html`, `helmholtz-cage.html` | Product pages: photos, overview, specifications, applications |
| `contact.html` | Enquiry / quote form (`contact.html?product=air-bearing` pre-selects the product) |
| `legal.html` | Company information, privacy policy, terms of use |
| `404.html` | Page-not-found page |
| `style.css` | All styling (dark theme; letterhead fonts and wordmark) |
| `site.js` | Starfield background, scroll animations, contact form |

The header and footer are repeated in every page, so change them in all files.

**Placeholders to replace before launch:** product photos (`Photo coming soon` boxes;
put images in `images/`), the specification values (marked with a
`PLACEHOLDER VALUES` comment).

## Editing

Edit `index.html` directly. To preview, open it in a browser, or run
`python3 -m http.server` in this folder and open http://localhost:8000.

## Contact form

The form posts to [Web3Forms](https://web3forms.com), which emails each
submission to contact@chakraspace.in. The access key goes in the hidden
`access_key` field in `index.html`. The key is meant to be public, so it is
fine to commit.

## Publishing

Hosted on GitHub Pages from the `main` branch of this repository. Every push to
`main` goes live within a minute or two. The `CNAME` file tells GitHub the
custom domain (chakraspace.in); don't delete it.
