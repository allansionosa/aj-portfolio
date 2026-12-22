# Allan Sionosa's portfolio

Built with Next.js, React, TypeScript, and Tailwind CSS 3.

## Local development

Use Node.js 22.24.0 and npm 10.9.9. On Windows with nvm:

```powershell
nvm install 22.24.0
nvm use 22.24.0
npm ci
npm run dev
```

Open http://localhost:3000. Commit `package-lock.json` when dependencies change; npm is the project's package manager.

## Checks and production preview

```powershell
npm run lint
npm run typecheck
npm run build
npm run start -- --port 3101
```

Next.js 16 separates development output in `.next/dev` from production output in `.next`. Use different ports when running both previews.

Vercel should use the Next.js framework preset and Node.js 22, with `npm ci` for installation and `npm run build` for the build. Keep the default output directory.

Tailwind CSS remains on version 3 to preserve the existing styling. A scoped override updates the typography plugin's pinned selector parser within version 6 to receive security fixes.

Some plugins bundled by `eslint-config-next` still declare peer ranges ending at ESLint 9, so npm may print peer warnings for ESLint 10. Next.js 16.5 supports this lint stack; installation and linting are verified without `--force` or `--legacy-peer-deps`. See the [Next.js ESLint guide](https://nextjs.org/docs/app/api-reference/config/eslint).
