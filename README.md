# Sergio Castellano

Next.js portfolio with a 3D gallery and a project index. Requires Node.js 22 or newer.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Edit project details in [portfolio.ts](src/lib/portfolio.ts) and gallery positions in [page.tsx](src/app/page.tsx).

Run `npm run build` to export the site to `out/`. The build includes a [Windows route fix](https://github.com/vercel/next.js/issues/85374) for static hosting.
