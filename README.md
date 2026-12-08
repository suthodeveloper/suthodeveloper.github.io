# Suwon Chinese International School — Website Starter

A responsive static website built with plain HTML, CSS and JavaScript.

## Run locally

Open `index.html` in a browser, or use the VS Code **Live Server** extension.

## Before publishing

1. **Verify all school information.** Confirm the official school name, founding/heritage wording, address, phone number, office hours, grades, curriculum, language of instruction, admissions criteria and policies with the school.
2. **Replace/approve photography.** The hero currently references the two Google Maps photo URLs supplied with the brief. The original image files could not be downloaded into this package in the build environment, so the browser loads them directly from Google Maps. For a production site, obtain permission and save approved, optimized images in `assets/`, then update the image `src` values in `index.html` to local paths such as `assets/campus-main.jpg`.
3. **Connect the inquiry form.** The form currently validates in the browser and displays a demo confirmation only. It does not send, store or transmit information. Connect it to the school's approved backend, email service or form provider, add spam protection, and publish an appropriate privacy notice before collecting personal information.
4. **Implement translations.** The EN / 中文 / 한국어 selector is an accessible UI placeholder. It changes the selected language label but does not translate page content. Add reviewed translations and language-specific content before advertising multilingual pages.
5. **Check branding and accessibility.** Replace the text/character logo with approved school branding, verify image permissions and alt text, and test on current mobile and desktop browsers.

## Files

- `index.html` — semantic page structure and content
- `styles.css` — responsive design and visual system
- `script.js` — mobile navigation, language selector placeholder and form demo state
- `assets/` — place approved local images here
