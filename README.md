# The Garage Restaurant Website

Static restaurant website built with HTML5, CSS3, and vanilla JavaScript.

## Folder Structure

```text
garage/
|-- index.html
|-- styles.css
|-- script.js
|-- README.md
\-- assets/
    \-- images/
        |-- hero-courtyard.svg
        |-- gallery-courtyard.svg
        |-- gallery-sandwich.svg
        |-- gallery-bar.svg
        \-- gallery-brunch.svg
```

## Customization Notes

- Update restaurant copy in `index.html`.
- Replace the local SVG illustrations in `assets/images/` with real photography when available.
- Adjust colors, spacing, and theme tokens in `styles.css`.
- Connect the reservation and newsletter forms in `script.js` to a backend or form service when ready.
- The current hero and gallery use a public Facebook-hosted image URL pulled from the restaurant page metadata.

## Assumptions Used

- Email was not provided, so `hello@thegaragebham.com` is used as a placeholder.
- Full weekly hours were not provided, so the current hours block is an editable sample.
- The menu section is a curated showcase based on the details and reviews you shared.
- Facebook exposed one clean public image URL via page metadata; the gallery currently reuses that image with different crops.
