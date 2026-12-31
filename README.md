# CorePrime website

The website is built with Vite and React and deployed to Cloudflare Workers as a static site.

## Deploy from GitHub

The workflow in `.github/workflows/deploy.yml` builds and deploys the site when changes are pushed to `main`. It can also be started manually from the repository's **Actions** tab.

Before the first deployment:

1. Create a Cloudflare API token with permission to edit Workers and read the account settings.
2. In the GitHub repository, open **Settings → Secrets and variables → Actions** and add:
   - `CLOUDFLARE_API_TOKEN` — the API token.
   - `CLOUDFLARE_ACCOUNT_ID` — the Cloudflare account ID.
3. Push a commit to `main` or run **Deploy site** from the Actions tab.

After deployment, the site is available at the Worker URL shown in the Cloudflare dashboard. A custom domain can be connected to the Worker there.

## Local development

```sh
npm ci
npm run dev
```

Build the production site with `npm run build`. The generated static files are written to `dist/` and deployed according to `wrangler.jsonc`.
