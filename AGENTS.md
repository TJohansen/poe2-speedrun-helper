# Working on Exile’s Path

Exile’s Path helps new and returning Path of Exile 2 players decide where to
rush, where to explore, and which permanent upgrades they still need. Keep
those decisions easy to make at a glance. Competitive timing is outside the scope.

## Where to make changes

- The app uses static HTML, CSS and JavaScript modules. Keep asset paths
  relative so the site works under a GitHub Pages project path.
- `app.js` renders Overview, Focus mode and Rewards. Keep their progress in sync.
- `early.js`, `middle.js` and `late.js` each cover two acts. Track Expedition
  boons separately in `expedition.js`.
- `timeline.js` and `timeline.css` draw the route. Preserve transit areas,
  nested side trips and return visits. A side trip can be required.
- Check route changes against sources for the relevant game patch. Record
  evidence and uncertainties in the corresponding `*-sources.md` file.
  Route tests check consistency. They cannot confirm in-game accuracy.

## Layout and interaction

- Preserve the dark fantasy art, typography and act-specific accents. Keep
  objectives legible over the brightest backgrounds and the Overview list
  comfortably narrow on wide monitors.
- In Focus mode, keep the timeline axis and action buttons at the same height
  across areas and acts. Long names, expanded hints and reward choices should
  fit or scroll within the area panel without pushing the controls down.
- Keep the character anchored across act changes. See `scene.js`, `wind.js`
  and `atmosphere.js` for scenery, cloak motion and weather. Respect reduced
  motion and keep the fallback for browsers without WebGL.
- Preserve keyboard navigation, touch controls and visible focus. Browsing
  or skipping an area must leave its completion state unchanged.

## Profiles and privacy

- Keep saves in the browser and JSON import and export local. Serve assets
  locally. Avoid analytics, third-party scripts and external font requests.
  Keep `PRIVACY.md` and the in-app privacy notice accurate.
- Read `profiles.js` before editing campaign data. Saves reference area IDs,
  task indexes and reward values. Reordering tasks can silently move a check
  to the wrong objective even when the save still loads.
- Preserve existing saves and exported profiles. If a change affects those
  references or the storage format, migrate older data and test the upgrade.
  Preserve recovery copies, cross-tab conflict checks and save warnings.
- Use synthetic profiles for tests and screenshots. Review staged files and
  commit identity for private information. Exclude personal saves, credentials,
  private preview links and machine-specific details from the repository.

## Verification

Run checks relevant to the change. Before a site release, run the full suite.

- Run `node tests/route.mjs` for route structure and reward totals.
- The browser tests use Python, Playwright and Chromium. The character test
  also needs Pillow. Serve the app over HTTP and pass its base URL, including
  the trailing slash, as the first argument to each test.

```sh
python tests/smoke.py "$BASE_URL"
python tests/regressions.py "$BASE_URL"
python tests/scenery.py "$BASE_URL"
python tests/character.py "$BASE_URL"
```

Check desktop and phone layouts with long labels and nested branches.
For save changes, create progress with the previous release, switch builds
at the same origin and reload. Verify existing progress and a new edit.

## Publishing

- Push or deploy only when explicitly authorized. A request to push to
  `main` alone does not authorize a separate deployment.
- Check the Pages source and `.github/workflows/pages.yml` before releasing.
  In branch mode, `main` holds source and `gh-pages` holds the published site.
  A successful check on `main` can still be checking the previous release.
- Build into a fresh directory with `bash scripts/build-pages.sh "$OUTPUT_DIR"`.
  Add new runtime files to the script’s allowlist. For branch publishing,
  include `.nojekyll` alongside the build output and preserve branch history.
- Verify the deployment finished and the live files match the intended release.

## Maintaining these instructions

- Treat `AGENTS.md` as a living document. After significant changes, consider
  whether future contributors would benefit from updated guidance.
- When an improvement is identified, explain what should change, why it
  matters, and propose the exact wording to the user.
- **Never add, modify or remove instructions without explicit user approval.**
  Approval of an unrelated development task does not grant permission to
  change these instructions.
- This rule also applies to other instruction files and to changes to this
  rule itself.
- Keep approved instructions concise, relevant and free of private information.
- Mention any approved instruction changes in the completion summary.
