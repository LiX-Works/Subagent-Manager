# README diagrams

## Delegation workflow

`build-workflow.mjs` draws both language versions of the current workflow. Each README uses a wide diagram by default and a compact layout on screens up to 640 pixels wide. The compact layout moves optional tools below the core workflow.

Run the script from an empty build directory. It writes four self-contained SVG files there. Node.js alone is enough to inspect or edit the layout.

```bash
mkdir workflow-build
cd workflow-build
node ../docs/assets/source/build-workflow.mjs
```

To render the four PNGs at double resolution, run the following commands in the same build directory. Only the renderer needs an npm dependency. The skill itself does not use it.

```bash
npm install --no-save --no-package-lock --ignore-scripts @resvg/resvg-js@2.6.2
node ../docs/assets/source/build-workflow.mjs --png
```

The published PNGs use Segoe UI for English and Microsoft YaHei for Simplified Chinese. Different fonts can change the spacing. Check both layouts at README width, then copy only the four `workflow*.png` files into `docs/assets/`. Keep the build directory out of commits.

Both diagrams share the palette, arrows and [logo artwork](ASSET_SOURCES.md) in `diagram.mjs`. The role icons in the current workflow are original SVG paths in `build-workflow.mjs`.

## Earlier multi-model setup

`build-overview.mjs` generates the historical diagram in the collapsed section of each README. Logo artwork is read from `logos/` and embedded, so no network access is needed.

```bash
node docs/assets/source/build-overview.mjs
```

This writes `subagent-manager-overview.svg` (the editable source copy) and a local `subagent-manager-overview.html` wrapper. To reproduce `docs/assets/subagent-manager-overview.png` at 3200 x 2000, open the HTML file in headless Chrome or Edge at a 1600 x 1000 window with a device scale factor of 2 and take a screenshot. For example, on Windows:

```bash
msedge --headless=new --hide-scrollbars --force-device-scale-factor=2 --window-size=1600,1000 --screenshot=subagent-manager-overview.png docs/assets/source/subagent-manager-overview.html
```

Pass `joinA` as the first argument to build the alternative with a white Sol card and two-tone arrows. A second argument sets the middle row: `centered` (default, used in the README) centres the Lead card on the canvas; `balanced` centres the whole row, optional cards included. Colours and icons are defined at the top of the script.

See [asset sources](ASSET_SOURCES.md) for third-party artwork provenance.
