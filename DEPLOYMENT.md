# Deploying DipeshWorks to Firebase Hosting

This repository (`dipeshkhola80-create/dipeshworks`) is preconfigured for Firebase Hosting on project **`new-year-ee9f6`** with zero hardcoded credentials.

## Required GitHub Actions Secret

1. In the **Firebase Console** for project `new-year-ee9f6`, go to **Project Settings → Service accounts**.
2. Click **Generate new private key** (or reuse the existing GitHub deploy service account JSON).
3. In GitHub, open **`dipeshkhola80-create/dipeshworks` → Settings → Secrets and variables → Actions**.
4. Create a new repository secret named:
   - **`FIREBASE_SERVICE_ACCOUNT_NEW_YEAR_EE9F6`**
5. Paste the full service account JSON as the secret value.

## Keeping Your Old New Year Repo Untouched

- Your old New Year GitHub repository does **not** need to be deleted or modified.
- **Important about the live site:** Deploying to the default Hosting site in `new-year-ee9f6` serves **this portfolio** on `new-year-ee9f6.web.app` (and `dipeshworks.in`, if attached to the default site). If you want the old New Year site to remain live simultaneously on its own URL, create a **second Hosting site** inside `new-year-ee9f6`:
  1. In Firebase Console → **Hosting → Add another site** (e.g., `dipeshworks-portfolio`).
  2. In `firebase.json`, add `"site": "dipeshworks-portfolio"` inside `"hosting"`.
  3. Move the custom domain `dipeshworks.in` to that new site inside Firebase Hosting.
- Note: If the old New Year repository still has an active GitHub Actions workflow deploying to the **same** default site on push, disable that workflow only if you choose to replace the default site.

## Local Build & Verification

```bash
npm install
npm run build
```

Production output is generated inside `dist/` (including static assets copied from `src/assets/`).

## Before Launch Checklist

Update placeholder details inside `src/data/siteConfig.ts`:
- `contact.email`
- `contact.whatsappNumber` & `contact.whatsappDisplay`
- `socials` URLs (LinkedIn, Instagram, X)
- `FEATURED_PROJECT.externalLiveUrl` (optional — leave empty to use the built-in interactive concept preview modal)
