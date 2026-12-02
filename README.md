# Lingua AI

A responsive Next.js translation web app starter. It includes a translation interface, a server-side API route, primary-provider configuration, a fallback provider, local browser history, copy-to-clipboard, and speech playback.

## Important status
This project is built and packaged, but it is **not yet published to a public URL**. A translation provider must be configured for the primary API. The backup MyMemory service is called when the primary service fails, but its language coverage, limits and availability can vary. Some language options shown in the interface may not be supported by a particular provider.

## Run locally
Requirements: Node.js 18.17+ and npm.

1. Extract the ZIP.
2. Open a terminal in the `lingua-ai` folder.
3. Run `npm install`.
4. Optionally copy `.env.example` to `.env.local` and set a LibreTranslate-compatible endpoint:
   - `LIBRETRANSLATE_URL=https://your-provider.example/translate`
   - `LIBRETRANSLATE_API_KEY=your-secret-key` (only if your provider requires it)
5. Run `npm run dev`.
6. Open `http://localhost:3000`.

Do not expose API keys in frontend code or variables beginning with `NEXT_PUBLIC_`.

## Deploy free on Vercel
1. Create a GitHub account and a Vercel account.
2. Create a new GitHub repository and upload the extracted project files.
3. In Vercel, choose **Add New → Project**, then import the GitHub repository.
4. Keep the detected Next.js settings and select Deploy.
5. In Vercel Project Settings → Environment Variables, add `LIBRETRANSLATE_URL` and (if needed) `LIBRETRANSLATE_API_KEY`.
6. Redeploy after adding environment variables.
7. Vercel will provide a public `*.vercel.app` URL.

## What is included
- `app/page.tsx`: translator user interface.
- `app/api/translate/route.ts`: server-side translation endpoint and provider fallback.
- `app/globals.css`: responsive styling.
- `.env.example`: example server environment variables.

## Current limitations
- No accounts or cloud sync; history is saved in local browser storage.
- No speech-to-text input yet; speech playback uses the browser's Speech Synthesis API.
- A public translation endpoint may impose rate limits, change access rules or stop responding. For a real public launch, configure a provider with terms and capacity appropriate for your expected traffic and add abuse protection/rate limiting.
- Translation accuracy and availability vary by language and provider.
