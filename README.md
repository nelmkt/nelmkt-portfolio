# nelmkt.com

[![build](https://github.com/nelmkt/nelmkt-portfolio/actions/workflows/build.yml/badge.svg)](https://github.com/nelmkt/nelmkt-portfolio/actions/workflows/build.yml)
[![site](https://img.shields.io/website?url=https%3A%2F%2Fnelmkt.com&label=nelmkt.com&up_message=online&style=flat-square&labelColor=2a0a20&up_color=ff4f9a)](https://nelmkt.com)
![React](https://img.shields.io/badge/React-19-ff4f9a?style=flat-square&logo=react&logoColor=white&labelColor=2a0a20)
![Next.js](https://img.shields.io/badge/Next.js-15-ff4f9a?style=flat-square&logo=nextdotjs&logoColor=white&labelColor=2a0a20)
![TypeScript](https://img.shields.io/badge/TypeScript-ff4f9a?style=flat-square&logo=typescript&logoColor=white&labelColor=2a0a20)
![Cloudflare Workers](https://img.shields.io/badge/Cloudflare%20Workers-ff4f9a?style=flat-square&logo=cloudflare&logoColor=white&labelColor=2a0a20)

my portfolio site. it's live at [nelmkt.com](https://nelmkt.com)

you can look at it two ways: an arcade version (pink, pixel fonts, a little runner game) or a normal professional one. you pick on the start screen and can switch later from the top bar. there's english and arabic too.

the cv is at /cv and /cv/ar, and /card is the page the qr code on my business card opens.

made with react, next.js and typescript, static export, hosted on cloudflare. the css is all hand written.

## running it

```bash
npm install
npm run dev
```

to deploy:

```bash
npm run build
npx wrangler deploy
```

there are a couple of secrets hidden in there if you look :)
