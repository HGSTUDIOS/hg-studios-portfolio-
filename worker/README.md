# HG Studios Portfolio Admin — deployment

The admin UI is hosted at `/admin/`. The Cloudflare Worker handles GitHub OAuth, sessions and secure repository writes. The browser never receives the GitHub OAuth client secret or the OAuth access token.

## One-time setup

1. In GitHub, create an **OAuth App** under the account that owns the portfolio. Set:
   - Homepage URL: `https://hgstudios.github.io/hg-studios-portfolio-/admin/`
   - Authorization callback URL: the Worker URL followed by `/auth/callback`.
2. In Cloudflare, create a KV namespace named `HG_STUDIOS_ADMIN_SESSIONS` from the Worker directory:\n   ```sh\n   wrangler kv namespace create HG_STUDIOS_ADMIN_SESSIONS\n   ```\n   Copy the returned ID into `kv_namespaces[0].id` in `wrangler.toml`.
3. Install Wrangler and authenticate:
   ```sh
   npm install -g wrangler
   wrangler login
   ```
4. From this `worker` directory, set the OAuth secrets:
   ```sh
   wrangler secret put GITHUB_CLIENT_ID
   wrangler secret put GITHUB_CLIENT_SECRET
   ```
   Enter the values from the GitHub OAuth App when prompted. Do not commit these values.
5. Edit `wrangler.toml`:
   - `WORKER_ORIGIN`: your actual Worker URL.
   - `ADMIN_GITHUB_LOGIN`: the exact GitHub username that should be the only administrator.
   - KV namespace ID: the ID created in step 2.
6. Deploy:
   ```sh
   wrangler deploy
   ```
7. In `admin/admin.js`, replace `API_BASE` with the deployed Worker URL. Commit and push that change.
8. Open `https://hgstudios.github.io/hg-studios-portfolio-/admin/` and sign in with the authorised GitHub account.

## Permissions and security

- The OAuth app requests `public_repo`, because this portfolio repository is public. This grants write access to public repositories for the authorising account; approve it only on the intended GitHub account.
- The Worker checks the returned GitHub login against `ADMIN_GITHUB_LOGIN` before creating a session.
- Sessions are random opaque IDs in HttpOnly, Secure, SameSite=Lax cookies. OAuth tokens remain in Cloudflare KV.
- Uploads accept JPEG, PNG and WebP up to 8 MB.
- Each publish creates one Git commit containing both the image and the matching `projects.js` entry.
- The admin HTML is a static shell and may be reachable by URL, but all management API routes require the authorised server-side session. Do not treat an unlisted URL as a security control.

## Important

GitHub Pages cannot run the Worker itself. The Worker must be deployed separately to Cloudflare and the URL configured in the admin JavaScript. The admin is not operational until these one-time account settings are completed.