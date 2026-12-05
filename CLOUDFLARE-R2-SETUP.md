# Portfolio music storage — Cloudflare R2

## 1. Create the bucket
In Cloudflare Dashboard → R2 Object Storage, create a bucket named `era-portfolio-music`.

## 2. Create scoped credentials
Create an R2 S3 API token with **Object Read & Write** permission scoped to this bucket only. Copy the Account ID, Access Key ID and Secret Access Key once. Never put these values in client-side code or commit them to Git.

## 3. Enable public playback
Connect a custom domain to the bucket (recommended), such as `music.yourdomain.com`. Use that domain as `R2_PUBLIC_BASE_URL`. The bucket's public domain serves audio and artwork; uploads and deletes still go through the protected server API. Do not expose the S3 API endpoint as the public media URL.

## 4. Configure Vercel environment variables
Add the following to the portfolio Vercel project for **Preview** first:
- `R2_ACCOUNT_ID`
- `R2_BUCKET_NAME`
- `R2_ACCESS_KEY_ID`
- `R2_SECRET_ACCESS_KEY`
- `R2_PUBLIC_BASE_URL`
- `MUSIC_ADMIN_TOKEN` (generate a long random value)

Repeat for Production only after preview testing and approval. Keep all six values server-side; none should use the `NEXT_PUBLIC_` prefix.

## 5. Upload and manage music
Open `/music-admin`, enter the admin token, then upload MP3/audio and optional artwork. Track metadata is stored in `music/tracks.json`. Delete removes the media objects and the manifest entry.

## Notes
- The upload API currently caps audio at 30 MB and artwork at 5 MB.
- Public playback is intentionally public; admin writes/deletes require the secret token.
- For a single-owner portfolio admin page, this token gate is a minimal first version. If the page becomes a broader content-management tool, replace it with proper identity-based authentication and rate limiting.
- Keep the R2 bucket dedicated to portfolio music; do not reuse buckets containing private files.
