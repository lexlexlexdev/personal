# Deploy

## GitHub Pages

Repository:

```txt
https://github.com/lexlexlexdev/personal
```

1. Push this repository to GitHub.
2. In the repository, open **Settings → Pages**.
3. Set **Source** to **GitHub Actions**.
4. Push to `main` or run the `Deploy to GitHub Pages` workflow manually.

The workflow builds with `pnpm build` and deploys `dist/`.

## Custom domain

This repo includes:

```txt
public/CNAME
```

with:

```txt
lexlexlex.is-a.dev
```

Vite copies this into `dist/` during build, so GitHub Pages keeps the custom domain after deploy.

## is-a.dev domain

Submit a PR to `is-a-dev/register` with this file:

```txt
domains/lexlexlex.json
```

Content is already prepared in this repository at:

```txt
is-a-dev/domains/lexlexlex.json
```

After the PR is merged, add the custom domain in your website repository:

```txt
Settings → Pages → Custom domain → lexlexlex.is-a.dev
```

Then enable **Enforce HTTPS**.
