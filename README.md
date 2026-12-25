# TideWrought devlog

The public devlog for TideWrought, built with Jekyll and served by GitHub Pages.
GitHub rebuilds the site after every push to `main`.

## Update the site

| To change | Edit |
| --- | --- |
| Journal | Add `_posts/YYYY-MM-DD-title.md` (copy the last one) |
| Gallery | Add a line at the top of `_data/gallery.yml` |
| Archive | Add `archive: true` to an old gallery line. It moves over by itself |
| Before and after | Add a line at the top of `_data/compare.yml` |
| Shipyard | `_data/shipyard.yml`, pictures in `assets/media/yard` |
| Codex | `_data/codex.yml` |
| Roadmap and to-do list | `_data/roadmap.yml` |
| Build on the home page | `_data/build.yml`. Set `available: true` and the link |

The home page fills itself from these files: newest post, six newest pictures,
current roadmap stage, first comparison.

## Add a picture or a clip

    python tools/add_media.py capture.gif clips/kraken-fight

It makes a small web version in `assets/media`. In the data files, use the name
without its ending (`clips/kraken-fight`) and add `clip: true` for clips.
In a post:

    {% include figure.html file="clips/kraken-fight" clip=true text="The new kraken." %}

The look uses the game's own paintings, in `assets/art`: `spells` (same name as the spell picture), `stages` for the roadmap
(`art:` in `_data/roadmap.yml`) and one wide picture per page (`art:` at the top
of the page). Colors and fonts are set in the first lines of `assets/css/site.css`.

Keep build zips out of this repository. Attach them to a GitHub release and link that.

## See it on your PC

    bundle install
    bundle exec jekyll serve
