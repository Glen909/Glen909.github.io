# Gaoxuan Li · 李高轩

Personal academic homepage for Gaoxuan Li, a PhD candidate at the University of Reading and a Marie Skłodowska-Curie doctoral researcher in the ANT network. Built with Jekyll, Liquid, Markdown, SCSS, and jQuery, based on [AcadHomepage](https://github.com/RayeRen/acad-homepage.github.io).

## Local preview

Install Ruby and Bundler, then run:

```sh
bundle install
bash run_server.sh
```

Open http://127.0.0.1:4000. Restart the server after changing `_config.yml`.

To build the static site:

```sh
bundle exec jekyll build
```

Generated files in `_site/`, local caches, and the original photo upload archive are not committed.

## Editing content

| Content | File |
| --- | --- |
| Name, contact details, and site settings | `_config.yml` |
| Biography, research interests, education, awards, and work experience | `_pages/about.md` |
| Reviewed publications, author order, DOI links, and figures | `_data/publications.yml` |
| Research visits and funding links | `_data/visits.yml` |
| Photo journal groups and captions | `_data/gallery.yml` |
| Navigation | `_data/navigation.yml` |
| Profile, publication, and mobile styles | `_sass/_profile.scss` |
| Pronunciation, navigation, and image interactions | `assets/js/profile.js` |

Photo journal images and thumbnails are in `images/gallery/`; publication figures are in `images/publications/`. The Mandarin pronunciation audio is `assets/audio/gaoxuan.wav`.

The CV, former running gallery, and earlier demo page are excluded from the generated website.

## GitHub Pages

For an account homepage, use a repository named **`<username>.github.io`** on that account. After pushing `main`, open **Settings → Pages**, choose **Deploy from a branch**, and select **main / (root)**. GitHub builds the Jekyll source; there is no need to commit `_site/`.

Set `repository` in `_config.yml` to the destination's `<username>/<repository>`. For an account homepage, set `url` to `https://<username>.github.io` and `baseurl` to an empty string.

See [GitHub's Pages quickstart](https://docs.github.com/en/pages/quickstart) and [publishing-source instructions](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## Optional citation crawler

Google Scholar statistics are disabled by default. The crawler workflow is also skipped unless the repository variable `ENABLE_GOOGLE_SCHOLAR_CRAWLER` is set to `true`. Before enabling it, configure the `GOOGLE_SCHOLAR_ID` repository secret and enable `google_scholar_stats_enabled` in `_config.yml` as appropriate for the page's citation elements.

## License and credits

The original template is MIT licensed; see `LICENSE`. AcadHomepage builds on Minimal Mistakes and AcademicPages. Font Awesome and Academicons retain their respective licenses. Publication figures are credited through the corresponding paper's authors and links.
