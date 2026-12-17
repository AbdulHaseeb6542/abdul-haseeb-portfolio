# Abdul Haseeb — Portfolio

A responsive, dark editorial-style portfolio built with Next.js, TypeScript and CSS.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy to Vercel

1. Create a free account at https://vercel.com/signup.
2. Create a new GitHub repository named `abdul-haseeb-portfolio`.
3. Upload or push the contents of this folder to the repository root.
4. In Vercel, select **Add New → Project**, import `abdul-haseeb-portfolio`.
5. Keep the detected Next.js framework settings and click **Deploy**.
6. Vercel will provide a free `*.vercel.app` URL. Future pushes to the connected GitHub branch will trigger deployments.

## Personalisation before public launch

- Confirm that all project descriptions can be shared publicly, especially BHP Group and client/vendor names.
- Add a professional headshot if desired.
- Replace the GitHub profile placeholder link in `app/page.tsx` with your actual GitHub profile URL.
- Add a downloadable CV to `public/` and link it from the hero section if desired.
- Verify the wording of all certification names and the current status of the ISO Lead Auditor programme.
- Consider adding a custom domain later.

## Notes

The site uses a mailto contact link rather than a backend contact form, so no API keys or environment variables are required.
