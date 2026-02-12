# Blog Template

A minimalist, lightning-fast, and fully responsive blog template built with [Astro](https://astro.build), [Tailwind CSS](https://tailwindcss.com), and TypeScript. Designed for developers who want a beautiful, accessible, and SEO-friendly site with zero bloat.

---

## ✨ Features

- ⚡️ **Blazing fast**: 100/100 Lighthouse scores
- 🎨 **Minimal & modern**: Clean, elegant design with beautiful animations
- 🌗 **Light & dark mode**: Seamless theme toggle
- 🏷️ **Category tags**: Colorful, customizable post categories
- 🧑‍💻 **MDX & Markdown**: Write posts with components or plain markdown
- 🗺️ **Auto-generated sitemap & RSS**
- 🪶 **No frameworks**: Pure Astro, no React/Vue/Svelte
- 🛡️ **Accessible**: Keyboard and screen reader friendly
- 🧩 **Type-safe**: Built with TypeScript
- 🧹 **ESLint & Prettier**: Code quality out of the box

---

## 🚀 Quick Start

### Local development

```bash
npm install # or pnpm, yarn, bun
npm run dev
```
Visit [localhost:4321](http://localhost:4321) to view your site.

---

## 🛠️ Configuration

- Edit `src/consts.ts` for site name, email, and social links
- Add posts in `src/content/blog/` (see examples for categories)
- Customize styles in `src/styles/global.css`
- Update avatar in `public/` or `src/pages/index.astro`

---

## 📦 Scripts

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Install dependencies                            |
| `npm run dev`             | Start local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`         |
| `npm run preview`         | Preview your build locally                      |
| `npm run lint`            | Run ESLint                                      |
| `npm run lint:fix`        | Auto-fix ESLint issues                          |

---

## 📖 Documentation

- The demo blog posts double as documentation and configuration guides.
- For advanced usage, see the [Astro Docs](https://docs.astro.build/).

---

## 📝 License

MIT