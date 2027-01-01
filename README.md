# Claire Ciao

Claire 的旅遊部落格，用 Next.js 產生靜態網站，推上 `main` 就會部署到 GitHub Pages。

## 寫新文章

在 `content/<國家>/` 新增一個 `.mdx` 檔，檔名就是網址，例如 `content/greece/ciao-hydra.mdx` 是 `/greece/ciao-hydra/`。首頁列表會自動更新。

```mdx
---
title: 文章標題
description: 列表、搜尋結果和分享預覽上的簡介
cover: v1745754011/IMG_6211-scaled_vkga1g.jpg
date: 2026-05-31
type: travel-diary
---

![](v1745754011/IMG_6211-scaled_vkga1g.jpg)

照片下面的文字。直接換行就是換行，空一行是新段落。

---

## 小標

### June 15 2018

> 引言

<ImageGallery>
![照片說明](v1745754011/IMG_6211-scaled_vkga1g.jpg)
![](v1745753992/IMG_6080-1024x768_ngarxn.jpg)
</ImageGallery>

<Video src="v1746360275/SNOW-4_uoweol.mp4" />
```

- `type` 是 `travel-diary`（旅遊流水帳）或 `deep-observation`（深度觀察）。
- 加上 `draft: true` 就不會列在首頁，但知道網址的人還是打得開。
- 照片和影片只寫 Cloudinary 網址裡 `upload/` 後面的部分。
- 內文的 `---` 代表大段落的分隔，前後要各空一行。
- `title` 或 `description` 裡有 `:`、`#` 或引號時，整段要用引號包起來。
- 還可以用 `<ImageCarousel>`、`<VideoGrid>`、`<ImageTextRow>` 和 `<VideoTextRow>`，寫法可以參考現有文章。
- 新的國家要先加到 `src/assets/country-meta.ts`。

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `pages/index.tsx`. The page auto-updates as you edit the file.

[API routes](https://nextjs.org/docs/pages/building-your-application/routing/api-routes) can be accessed on [http://localhost:3000/api/hello](http://localhost:3000/api/hello). This endpoint can be edited in `pages/api/hello.ts`.

The `pages/api` directory is mapped to `/api/*`. Files in this directory are treated as [API routes](https://nextjs.org/docs/pages/building-your-application/routing/api-routes) instead of React pages.

This project uses [`next/font`](https://nextjs.org/docs/pages/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn-pages-router) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/pages/building-your-application/deploying) for more details.
