# Borneo Cultures Museum (BCM) – IMD318 Group Assignment

A premium, fully responsive seven-page museum website for **Borneo Cultures Museum, Kuching, Sarawak, Malaysia**, built with HTML5, CSS3 and vanilla JavaScript. No frameworks, no backend, ready for GitHub Pages.

> This website was developed as an academic project for IMD318. It is an unofficial student-developed website and is not affiliated with or operated by Borneo Cultures Museum.

## Assignment objectives
Introduce the museum, present its history, exhibitions and activities, give visitor information, demonstrate online ticket booking (individual, tourist and group), and provide contact details with an enquiry form, in a premium, accessible browsing experience inspired by the visual quality of Porsche Malaysia. No Porsche logo, text or assets are used.

## Organisation background
Borneo Cultures Museum opened to the public on 9 March 2022 in the centre of Kuching beside Padang Merdeka. It is administered by the Sarawak Museum Department and presents the cultural and natural heritage of Sarawak and Borneo across five levels. Official site: https://museum.sarawak.gov.my

## Technologies
HTML5, CSS3 (custom properties, grid, flexbox), vanilla JavaScript (ES6), Google Fonts (Cormorant Garamond and Manrope with system fallbacks).

## Features
- Seven linked pages with consistent navigation, footer and branding
- Transparent-to-solid minimalist navigation, active-page indicator, responsive full-screen mobile menu
- Cinematic hero with video/image fallback, full-bleed photographic sections, editorial layouts
- Exhibition filter, FAQ accordion, back-to-top button, smooth scrolling, gentle scroll reveals
- Six-step booking demonstration: category, date, quantities, contact, review, confirmation
- Automatic price calculation and live booking summary from one central config object
- Validation with clear error messages for booking and contact forms
- Reduced-motion support, visible focus states, semantic HTML, labelled forms

## File structure
```
BCM-Website/
  index.html  about.html  exhibitions.html  activities.html
  visit.html  booking.html  contact.html
  css/style.css
  js/main.js            (BCM_CONFIG at the top holds ticket prices and rules)
  images/               (placeholder JPGs – replace with your photographs)
  videos/               (add your MP4 files here)
  README.md
```

## Adding your own photographs and videos
Every image is a replaceable file. Save your photograph with the **same filename** in `images/` and it appears automatically (any size; it is cropped to fit). Each placeholder has an HTML comment explaining where it is used.

| File | Used for |
|---|---|
| hero-museum.jpg | Homepage hero (also poster for promo video) |
| museum-exterior.jpg, museum-interior.jpg | Home, About, booking banner |
| exhibition-01.jpg to exhibition-04.jpg | Love Our Rivers, In Harmony with Nature, Time Changes, Objects of Desire |
| cultural-heritage.jpg, artefacts.jpg | Heritage band, collections |
| museum-activities.jpg, activity-*.jpg | Activities page |
| visitor-info.jpg, contact-museum.jpg | Visit and Contact banners |

Videos (MP4, H.264, 16:9, keep under about 15 MB for GitHub Pages): `videos/museum-promo.mp4` (homepage hero loop), `videos/museum-introduction.mp4` (About), `videos/cultural-heritage-documentary.mp4` (Home), `videos/exhibition-highlights.mp4` (Exhibitions). The four MP4 files supplied are 3-second placeholder clips (a still image) so nothing is ever broken: replace each with your own video using the same filename. If a file is deleted, the page shows the poster image with a placeholder note instead of a broken player.

## Content accuracy and items to verify
Admission prices, opening hours, gallery names and levels, address and the 90-day ticket validity come from the Sarawak Government service catalogue and Sarawak Museum Department website. Items marked **Verify** on the site (telephone, email, last admission, photography policy, bag rules, mission and vision, architecture, group rates, accessibility) were not confirmed from an official source and must be checked before submission. Group discounts are deliberately **not** invented: group tickets use standard prices. Edit prices and rules in `BCM_CONFIG` at the top of `js/main.js`.

## Run locally
Open `index.html` in a browser, or run a local server from the project folder:
```
python3 -m http.server 8000
```
then visit http://localhost:8000.

## Upload to GitHub
1. Create a new public repository (for example `bcm-website`) on github.com.
2. Upload the **contents** of the `BCM-Website` folder so `index.html` sits at the repository root (drag and drop on the web page, or use `git add . && git commit -m "BCM website" && git push`).

## Activate GitHub Pages
1. Repository **Settings** > **Pages**.
2. Under *Build and deployment*, set Source to **Deploy from a branch**, Branch **main**, folder **/ (root)**, then Save.
3. After a minute your site is live at `https://YOUR-USERNAME.github.io/REPOSITORY-NAME/`. All paths are relative, so no changes are needed.

## Academic disclaimer
This website was developed as an academic project for IMD318. It is an unofficial student-developed website and is not affiliated with or operated by Borneo Cultures Museum. The booking and contact forms are front-end demonstrations: no tickets are reserved, no payment is taken, no card details are collected and no email is sent.
