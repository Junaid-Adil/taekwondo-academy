# Taekwondo Academy — Static Website

A responsive, single-page academy website built with **HTML, CSS and vanilla JavaScript**.

## No backend, database or paid service

- No database, server-side code, login, form processing or API.
- WhatsApp uses the official `wa.me` click-to-chat link.
- Content is stored in `index.html` and `config.js`.
- Hosting can be completely free with GitHub Pages or Netlify's free plan.
- Google Fonts and Unsplash images are loaded from their public URLs. An internet connection is required for those external assets.

## Project files

- `index.html` — all page sections and content.
- `styles.css` — layout, colours, responsive design and animations.
- `script.js` — mobile navigation, scroll effects and WhatsApp link.
- `config.js` — academy name, contact details, WhatsApp number, schedule labels and social links.
- `assets/` — place your own local images here if you prefer not to load photos from external URLs.

## 1. Personalise the website

Open `config.js` in a text editor and replace the placeholders:

1. `academyName` — your academy's real name.
2. `whatsappNumber` — country code + number, digits only. For example, use the format `91` followed by your 10-digit Indian mobile number. Do not include `+`, spaces or hyphens.
3. `contactNumber` — public contact number.
4. `address` — complete academy address.
5. `googleMapsUrl` — paste your academy's Google Maps share link.
6. `instagramUrl` and `facebookUrl` — public profile links.
7. `aboutDescription` — your verified academy history and mission.
8. Age group and level values for each batch.

The default WhatsApp message is in `script.js`. Edit `defaultMessage` if you want different wording.

**Important:** Do not publish private contact details. Add only information you want website visitors to see.

## 2. Replace instructor details and achievements

In `index.html`, search for:
- `[Instructor Name]`
- `[Verified qualification / Dan rank]`
- `[X] YEARS EXPERIENCE`
- `[Verified championship / participation]`
- `[Verified student achievement]`
- `[Verified medal or trophy result]`

Replace each placeholder with confirmed information. Do not claim ranks, awards or experience that have not been verified.

## 3. Replace photographs

The current photos are sample images loaded from Unsplash URLs. To use your own academy photographs:

1. Copy optimised `.jpg`, `.webp` or `.avif` images into the `assets/` folder.
2. In `index.html`, replace an image URL with a local path, for example:
   `assets/academy-training.webp`
3. For the hero background, open `styles.css` and replace the URL in `.hero`'s `background` property with:
   `url('assets/academy-hero.webp')`
4. Keep descriptive `alt` text for meaningful photos.
5. Resize large photos before uploading (roughly 150–400 KB per image is a useful target for many website photos).

You may use your own images only if you have permission to publish them, especially photos of children. Get parent/guardian consent before publishing identifiable images of minors.

## 4. Preview locally

Double-click `index.html` to open it in a modern browser. No build step or package installation is needed. For local development, you can also use the VS Code Live Server extension, but it is not required for hosting.

## 5. Publish free with GitHub Pages

1. Create or sign in to a GitHub account.
2. Create a new **public** repository, for example `taekwondo-academy`.
3. Upload `index.html`, `styles.css`, `script.js`, `config.js`, and the `assets` folder to the repository root.
4. Open the repository's **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select branch **main** and folder **/(root)**, then save.
7. Wait for GitHub Pages to publish. Your free address will look like:
   `https://YOUR-USERNAME.github.io/taekwondo-academy/`

When you update a file and push/upload the change to `main`, GitHub Pages republishes the website automatically.

## 6. Publish free with Netlify

1. Create or sign in to a Netlify account.
2. Choose **Add new site → Import an existing project**.
3. Connect GitHub and select your website repository.
4. For a plain static site, leave the build command empty and set the publish directory to `.` (repository root).
5. Deploy. Netlify will provide a free `https://YOUR-SITE-NAME.netlify.app` address.
6. Future commits to the connected repository are deployed automatically.

You can also use Netlify's manual deploy by dragging the project folder (or a ZIP containing the site files) into its deploy area. No build command is needed.

## 7. Before launch checklist

- [ ] Replace academy name and all contact placeholders.
- [ ] Set a valid WhatsApp number in international format.
- [ ] Test the WhatsApp link on a phone with WhatsApp installed.
- [ ] Confirm the class schedule and age groups with the academy.
- [ ] Replace instructor details and achievement placeholders with verified facts.
- [ ] Replace sample images with academy photos where possible.
- [ ] Test the site on a phone and desktop.
- [ ] Check all social and Google Maps links.
- [ ] Review image permissions and consent, particularly for children.

## Notes

- The site does not collect or store visitor information.
- WhatsApp opens an external app/site; visitors send the message themselves.
- The class timetable is displayed as supplied: Monday–Friday, morning batch 5:00 AM–8:00 AM and evening batch 5:00 PM–7:00 PM. Confirm actual age-group and level allocations before publishing.
- No custom domain is required. GitHub Pages and Netlify provide free subdomains.
