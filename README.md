# Career Hub — Next.js edition

A full Next.js App Router rebuild of the uploaded Streamlit Career Hub, using TypeScript, React 19 and Tailwind CSS 4. The source content and bilingual German/English wording are carried over from `translations.py`; the original portfolio sections and access model are preserved.

## Included functionality

- Password-protected entry with separate user and administrator passwords.
- Signed, HTTP-only, seven-day session cookie; administrator-only document and certificate management.
- German / English language switch available on the login screen and throughout the app.
- Responsive portfolio navigation and sections: Profile, Skills, CV / Resume, Certifications, Projects and Contact.
- Profile KPIs, executive summary, career/education/skills tabs and technology stack.
- Four skill categories with proficiency bars and the original explanatory copy.
- Project portfolio with expandable descriptions, tech stacks, dates and external links.
- PDF CV viewer, download and administrator upload/replace for both language versions.
- Certificate catalogue, PDF preview, and administrator add/edit/delete/upload/replace actions.
- Contact links for LinkedIn, GitHub, email and phone.
- Local document storage by default, with optional S3-compatible storage (including Backblaze B2).

## Quick start

Requirements: Node.js 20.9+ and npm.

```bash
cp .env.example .env
```

Set all three required values in `.env`:

```env
PASSWORD=a-strong-user-password
ADMIN_PASSWORD=a-different-strong-admin-password
SESSION_SECRET=at-least-32-random-characters-long
```

Install and run:

```bash
npm install
npm run dev
```

Open http://localhost:3000.

On PowerShell, copy the example file with:

```powershell
Copy-Item .env.example .env
```

## Document storage — Backblaze B2

The application is configured for your existing Backblaze B2 bucket. Add the B2 credentials to `.env` (the key values are intentionally blank in `.env.example`):

```env
B2_ENDPOINT=https://s3.us-east-005.backblazeb2.com
B2_REGION=us-east-005
B2_KEY_ID=your-key-id
B2_APPLICATION_KEY=your-application-key
B2_BUCKET=bgt-careerhub-bucket
```

`B2_KEY_ID` and `B2_APPLICATION_KEY` must be filled with the application key credentials from Backblaze. Do not share them in chat or commit them to Git. The app accepts the original `B2_*` variable names and keeps the older `S3_*` aliases as a fallback.

The application currently looks for these object keys:

- `cv/de/lebenslauf90.pdf`
- `cv/en/cv.pdf`
- `certifications/de/<filename>.pdf`
- `certifications/en/<filename>.pdf`

The original ZIP contains the certificate catalogue but not the PDF documents themselves. They remain in your existing bucket. If the B2 credentials are not configured, uploaded PDFs are stored in `./storage` locally.

**Deployment note:** local document storage and the JSON certificate catalogue require persistent writable storage. For multi-instance/serverless deployment, use persistent volumes or move certificate metadata to a database/object store. Keep the B2 application key private and restrict it to this bucket where possible.

## Administrator functions

Log in using `ADMIN_PASSWORD` to reveal the administrator controls:

- Upload/replace the German or English CV.
- Add a certificate with title, emoji, category, filename and optional PDF.
- Edit certificate metadata and optionally replace its PDF.
- Delete a certificate and its stored PDF.

A regular `PASSWORD` login has read-only access.

## Production

```bash
npm run build
npm run start
```

Set `NODE_ENV=production`, use HTTPS, use unique strong passwords and a random `SESSION_SECRET` (32+ characters). Keep the S3 application key private and limit it to the required bucket.

## Project structure

```text
app/
  api/                 Auth, CV and certificate endpoints
  globals.css          Tailwind and global theme
  layout.tsx
  page.tsx
components/
  CareerHub.tsx        Responsive app shell and all portfolio views
data/
  translations.json    Original DE/EN source content
  certifications.json  Original certificate catalogue
lib/
  auth.ts              Signed cookie sessions
  certificates.ts      Certificate metadata persistence
  storage.ts           Local / S3-compatible PDF storage
public/images/         Original supplied logo and background assets
```

## Notes on source parity

The conversion preserves the source app's content, navigation, two-language mode, separate user/admin passwords, CV paths, certificate list and CRUD workflow. The original source has no working contact form submission; its Contact page consists of external contact links, which are retained. The source ZIP does not include CV or certificate PDFs (they were loaded from its configured B2 bucket), so those files must be available in the configured bucket or uploaded through the administrator UI.

The source `.env`, `.streamlit/secrets.toml`, IDE workspace files and Python bytecode were deliberately excluded. No credentials from the uploaded archive are included.
