# Chetan Ilve — Developer Portfolio

A responsive React + Vite portfolio with a red, black, and white visual identity, a system-aware Light/Dark theme switcher, interactive technology logo showcase, projects, certificates, journey timeline, and an EmailJS contact form.

## Theme behavior

- On first visit, the site follows the operating system's Light/Dark appearance setting.
- The Light/Dark button in the navigation switches the theme.
- A manually selected theme is remembered on the same browser for future visits.
- If no manual choice has been made, the site continues following the operating system theme.

## Run locally

```bash
npm install
npm run dev
```

## Build for production

```bash
npm run build
npm run preview
```

## EmailJS setup

The existing contact form and its EmailJS integration are retained. Keep the following variables configured in the project `.env` file and in your hosting provider:

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

Do not publish private credentials. The EmailJS public key is designed for client-side use; keep service/template settings and provider-side restrictions configured.

## Add a new project

1. Put the project's preview image in `src/assets/`.
2. Open `src/data/projects.js` and import the image at the top.
3. Copy an existing object inside the `projects` array and update its details.
4. Save the file. The project card appears automatically.

## Add a certificate

1. Put the certificate image or PDF in `public/certificates/`.
2. Open `src/components/Certificates.jsx`.
3. Add the certificate details to the `certificates` array.

## CV and portrait

Replace `public/cv.pdf` with your latest CV, keeping the same filename. The hero portrait is `public/profile-portrait.png`.
