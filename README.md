# Marble — Personal Website

A modern personal website with a marble aesthetic. Pure HTML, CSS, and vanilla JavaScript — no build step, no framework, no dependencies.

## Files

- `index.html` — page structure and content
- `style.css`  — design system, marble backgrounds, layout, responsive rules
- `script.js`  — mobile nav, reveal-on-scroll, smooth anchors, hero parallax

## Customize

Search-and-replace to make it yours:

| Placeholder            | Where to change                        |
| ---------------------- | -------------------------------------- |
| `Your Name`            | `index.html` (nav, hero, footer)       |
| `hello@yourname.com`   | `index.html` (contact + footer)        |
| Social links (`#`)     | `index.html` (contact + footer)        |
| Work items             | `index.html` under `.work__list`       |
| Writing entries        | `index.html` under `.writing__list`    |
| Portrait               | Replace `.about__portrait-inner` with `<img>` |
| Colors                 | `style.css` → `:root` tokens           |
| Fonts                  | `<link>` in `index.html` + `--serif` / `--sans` |

## Deploy to GitHub Pages

1. Create a new GitHub repo (e.g. `your-name-site`).
2. Upload all three files (`index.html`, `style.css`, `script.js`) plus this README to the repo root.
3. Go to **Settings → Pages**.
4. Under **Source**, pick `main` branch and `/ (root)` folder. Save.
5. Your site publishes at `https://<username>.github.io/<repo>/` within a minute.

For a custom domain, add a `CNAME` file at the repo root containing your domain, then point DNS to GitHub Pages.

## Local preview

Just open `index.html` in your browser. No server required.

For live reload during editing:

```bash
npx serve .
# or
python3 -m http.server 8000
```

## License

Do whatever you like with it. Attribution appreciated but not required.
