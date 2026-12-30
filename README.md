<div align="center">

# Samrawit Guangul Birhanu

**Software Engineer · Founder**

Software engineer and founder building web, mobile, and AI-powered digital solutions.

[![Live Site](https://img.shields.io/badge/Live_Site-Visit-5F6F52?style=for-the-badge)](https://samrawit-g-birhanu.github.io/portfolio/)
[![Email](https://img.shields.io/badge/Email-Contact-30372F?style=for-the-badge)](mailto:samrawitguangulb@gmail.com)

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-2-3FCF8E?logo=supabase&logoColor=white)

</div>

---

## ✨ Features

- **Portfolio sections:** projects, experience, education, research, skills and contact
- **Blog:** articles with cover images and in-post images
- **Admin page:** content management backed by Supabase
- **Responsive design:** works on mobile and desktop
- **Automated deployment:** published to GitHub Pages with GitHub Actions

## 🚀 Getting Started

You need [Node.js](https://nodejs.org/) (18 or later) and a [Supabase](https://supabase.com/) project.

```bash
git clone https://github.com/samrawit-g-birhanu/portfolio.git
cd portfolio
npm install
```

Create a `.env` file in the project root:

```env
VITE_SUPABASE_URL=your-project-url
VITE_SUPABASE_ANON_KEY=your-anon-key
```

Start the development server:

```bash
npm run dev
```

Then open the URL shown in the terminal, including the `/portfolio/` path.

## 📜 Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build for production and create `404.html` |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Check TypeScript types |

## 📁 Project Structure

```text
├── public/
│   └── assets/         # Images and resume
├── src/
│   ├── components/     # UI sections and pages
│   ├── data/           # Default portfolio content
│   ├── lib/            # Supabase, routing and helpers
│   ├── App.tsx
│   └── main.tsx
├── index.html
└── vite.config.ts
```

## 🌍 Deployment

Pushing to `main` runs the **Deploy Portfolio** workflow, which builds the site and publishes it to GitHub Pages.

## 📬 Contact

**Samrawit Guangul Birhanu**, Addis Ababa, Ethiopia
[samrawitguangulb@gmail.com](mailto:samrawitguangulb@gmail.com)
