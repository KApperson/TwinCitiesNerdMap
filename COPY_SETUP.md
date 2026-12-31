# Creating Another Nerd Map

This project is a static, configuration-driven map that can be copied to create a new city map, such as Kansas City Nerd Map.

No build system or server-side application is required. The browser loads `config.js`, `information.js`, the store CSV, Leaflet, Papa Parse, and local assets.

## 1. Make a Copy

Copy the complete project folder, but rename it for the new city. Keep these files together:

- `index.html`
- `config.js`
- `information.js`
- `app.js`
- `styles.css`
- `stores.csv`
- `CNAME` if the copy will use a custom domain
- `ATTRIBUTIONS.md`
- `COPY_SETUP.md`
- `favicon.svg`
- `images/`

Do not remove `information.js`; it supplies the sidebar's Info panel content.

## 2. Replace the Store Data

Replace `stores.csv` with the new city's store records.

Required columns:

- `name`
- `lat`
- `lng`
- `website`

`address`, `summary`, and `logo` are optional. The `website` column is required because the app uses it as the boundary between store metadata and tag fields.

`lat` and `lng` must contain decimal latitude and longitude values. The app automatically rejects records that do not match its display conditions or have no valid coordinates.

Optional but supported columns:

- `summary`
- `logo`
- Primary category fields
- Food-option fields
- Game Store subcategory fields
- Other tag fields

Store flag columns should use `TRUE` or `FALSE`. The app may include blank values.

To add a new filter category:

1. Add a matching column to `stores.csv`.
2. Add the category to `config.js` under `filters.categories`.
3. Add the field and display label to `tags.labels` when a popup tag label is needed.
4. Optionally add an icon under `filterIcons.primaryCategories`.
5. Optionally add a pin color under `pins.categories`.

To add a new Game Store subcategory:

1. Add a matching column to `stores.csv`.
2. Add the field to `pins.subcategories`.
3. Add the icon under `filterIcons.subcategories`.
4. Add the display label under `tags.labels`.

If `filters.gameStores.subFilters.fields` remains `null`, subfilters are discovered from CSV columns automatically. Use an explicit array only when the CSV contains tag columns that should not appear as subfilters.

## 3. Set the City Identity

Edit `config.js`.

Update:

- `page.title`
- `page.favicon`
- `page.infoIcon`
- `map.center.latitude`
- `map.center.longitude`
- `map.zoom`

For a Kansas City copy, choose a longitude and latitude near the Kansas City metro and a zoom level that shows the intended service area. Test the result at desktop and mobile widths.

If the city name appears in `index.html`, update it there as well. Search the copied project for `Twin Cities` and replace remaining references in page text, comments, metadata, and information content.

## 4. Update the Info Panel

Edit `information.js`.

Update at least:

- The `What is this?` description
- `Who made this?`
- `Similar Maps`
- `Suggestions and Additions`
- Maintainer email address
- Map and source credits

This file is plain text, so URLs remain text rather than HTML. Add new sections as additional objects in `sections`.

## 5. Choose Branding Colors

Edit the reusable brand palette in `config.js`.

The `palette` object establishes reusable name-based colors:

- `primaryBlue` is the new map's reusable primary brand blue.
- `darkBlue`
- `orange`
- `black`
- `white`

Update `ui`, `pins`, and `map` values when the new map needs a different interface, selection, or pin behavior.

Orange does not need to indicate selection in every copy. To change it, update `pins.selectedColor` and `ui.selectedFilter` together.

Avoid defining the same category color in `styles.css`. Category and tag pin colors are intended to live in `config.js`.

## 6. Replace Branding Assets

Update or replace:

- `favicon.svg`
- Filter icons in `images/`
- The Info icon referenced by `page.infoIcon`
- Any logos referenced by store `logo` fields

Filter icons can remain custom external files or `null` values. A `null` icon uses the app's built-in SVG fallback.

For configured SVG or PNG icons:

- Use square assets when possible.
- Use transparent backgrounds.
- Keep an asset for the field name used in `filterIcons`.
- Set `filterIcons.forceWhite` to `true` for monochrome icons that need to be rendered white.

## 7. Review the Map Provider

The default provider is OpenStreetMap standard raster tiles.

Review and follow the current OpenStreetMap Tile Usage Policy before deployment:

- https://operations.osmfoundation.org/policies/tiles/
- https://www.openstreetmap.org/copyright

Keep visible attribution. Do not switch to a provider that requires a key or has different terms without updating the configuration and attribution document.

Map settings in `config.js` include:

- `tileUrl`
- `tileAttribution`
- `tileMaxZoom`

Do not add automated tile downloading or offline preloading. The standard OSM service is intended for normal interactive browser use.

## 8. Review Third-Party Dependencies

Before publishing a copy, review:

- Leaflet
- Papa Parse
- OpenStreetMap
- Google Maps directions
- Cloudflare Web Analytics
- SVG and icon asset licenses
- Any store logos or hosted websites linked from the CSV

Update `ATTRIBUTIONS.md` with the new copy's maintainers and third-party assets. Remove or replace Cloudflare analytics if the new deployment does not use it.

Do not assume that an icon downloaded from a stock or community asset site has a license permitting redistribution. Keep source and attribution information for each asset.

## 9. Test Locally

This project must be loaded from a local web server or hosted static site. Opening `index.html` through a restricted local file origin may prevent CSV loading.

Start a temporary local server from the project directory:

```sh
python -m http.server 8000
```

Then open:

```text
http://localhost:8000/
```

Test:

- Every primary category filter
- Every food option
- Game Stores and every subfilter
- Combined filter behavior
- Store list sorting
- Store popup logos and links
- Website and Google Directions links
- Sidebar collapse and expand behavior
- Info panel
- Mobile and desktop layouts
- Map loading, zoom limits, and attribution

## 10. Publish

The site can be published on GitHub Pages or another static host.

Before deployment:

1. Update `CNAME` if the host requires a custom domain, or remove it for a host that does not use it.
2. Remove analytics or secrets not intended for the new deployment.
3. Confirm CSV files are public and contain no private addresses or maintainer data.
4. Confirm every store website URL is safe and valid.
5. Check that linked logos and assets are accessible.
6. Update title and favicon references.
7. Search for old-city text and old-city coordinates.
8. Review attribution links in the map and Info panel.

## Suggested Packaging Checklist

- [ ] Copied the complete project directory
- [ ] Renamed the project and browser title
- [ ] Replaced `stores.csv`
- [ ] Verified every `lat` and `lng` value
- [ ] Kept or removed `CNAME` appropriately
- [ ] Updated the initial map center and zoom
- [ ] Updated primary categories and subfilters
- [ ] Updated icons and pin colors
- [ ] Updated branding and UI colors
- [ ] Replaced the favicon and Info icon
- [ ] Updated `information.js`
- [ ] Reviewed dependencies and licenses
- [ ] Updated `ATTRIBUTIONS.md`
- [ ] Updated or removed analytics
- [ ] Tested every filter and store interaction
- [ ] Tested desktop and mobile layouts
- [ ] Verified the OSM attribution remains visible
- [ ] Published and checked the live page
