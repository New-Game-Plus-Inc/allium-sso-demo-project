# SSO Demo

A demo of how an app signs users in with the Allium SSO SDK and delivers content (MetaHuman heads) through it.

Every backend call goes through the SDK instance in `src/config/sso.config.ts`; lint rejects `fetch`, `axios` and `XMLHttpRequest`.

## Run

```bash
npm install
npm run dev      # http://localhost:5173/avatar-sso/
npm run build
npm run lint
```

`.env` needs `VITE_SSO_SDK_KEY`. For magic-link sign-in, `<origin>/avatar-sso/auth` must be an allowed redirect for that key.

## Pages

The app is served under `/avatar-sso` (`base` in `vite.config.ts`); the routes below are relative to it. The host must serve `index.html` for any `/avatar-sso/*` path that is not a file.

| Route | Access | What it shows |
| --- | --- | --- |
| `/auth` | signed out | Sign in / sign up with a one-time code or a magic link |
| `/` | signed in | Entry to both MetaHuman flows |
| `/profile` | signed in | Name and profile photo |
| `/metahuman/sdk` | signed in | Asset library; with `?tab=metahuman`, photos → MetaHuman built on `sso.metahuman` (create, resume, preview, save, editor) |
| `/metahuman/iframe` | signed in | The hosted studio mounted with `sso.mountAvatarPicker` |

## Structure

```
src/
  config/       SDK instance
  context/      auth (user + session) and full-page loader, each with its hook
  routes/       router, paths, AuthGuard / NoAuthGuard
  pages/        one file per route
  components/   ui (shadcn), layout, shared, auth, profile, metahuman
  hooks/        countdown, MetaHuman session / library, avatar picker
  lib/          cn(), error messages, user display helpers
```
