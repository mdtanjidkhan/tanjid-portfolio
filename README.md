# Md. Tanjid Khan | Full-Stack Developer Portfolio

A fast, responsive developer portfolio showcasing three full-stack projects I designed, built and deployed on my own.

**[Live Site](https://tanjid-portfolio-hazel.vercel.app/)** · **[Resume](https://tanjid-portfolio-hazel.vercel.app/Tanjid_MERN_Developer_Resume.pdf)** · **[LinkedIn](https://www.linkedin.com/in/md-tanjid-khan)**

![Portfolio preview](public/og-image.png)

## About

I'm a Full-Stack JavaScript developer working with React, Next.js, Node.js, Express and MongoDB. This portfolio presents my projects, tech stack and the real problems I solved while building them. I'm open to full-stack roles and freelance work.

## Featured Projects

| Project | What it does | Key tech | Links |
| --- | --- | --- | --- |
| **DevPilot AI** | AI-powered planner that turns a project idea into a full development blueprint (features, database schema, REST APIs, folder structure, roadmap and README). | Next.js, React, Tailwind CSS, HeroUI, Node.js, Express, MongoDB, Better Auth, JWT, Gemini AI, Stripe | [Live](https://devpilot-ai-eta.vercel.app/) · [Client](https://github.com/mdtanjidkhan/devpilot-ai) · [Server](https://github.com/mdtanjidkhan/devpilot-ai-server) |
| **StartupForge** | Collaboration platform where founders publish opportunities and developers apply and track their applications. Role-based dashboards and Stripe premium. | Next.js, Tailwind CSS, Node.js, Express, MongoDB, Better Auth, JWT, Stripe | [Live](https://startupforge-client-omega.vercel.app) · [Client](https://github.com/mdtanjidkhan/startupforge) · [Server](https://github.com/mdtanjidkhan/startupforge_server) |
| **EduManage** | School management system with dashboards for admins, teachers and students: attendance, results, fees, notices and online admissions. | Next.js, React, Tailwind CSS, DaisyUI, Node.js, Express, MongoDB, Better Auth, JWT | [Live](https://edu-manage-bay.vercel.app/) · [Client](https://github.com/mdtanjidkhan/edu-manage) · [Server](https://github.com/mdtanjidkhan/edu-manage-server) |

Each project has a details page on the portfolio with key features, engineering challenges and solutions, and a future roadmap.

## Portfolio Features

- **Dark by default, light on demand.** The first visit always opens in dark mode; the visitor's choice is saved for next time.
- **Responsive layout.** Designed for mobile, tablet and desktop, with a mobile drawer menu.
- **Smooth navigation.** Smooth scrolling and an active-section highlight in the navbar.
- **Project details pages.** Overview, features, tech stack, challenges and solutions for every project.
- **Interactive tech stack.** Select a skill to see which projects used it.
- **SEO ready.** Open Graph and Twitter card metadata for clean link previews on LinkedIn and WhatsApp.
- **Accessible motion.** Animations respect the visitor's reduced-motion setting.
- **Contact section.** Contact form, email and WhatsApp links.

## Tech Stack

| Area | Tools |
| --- | --- |
| Framework | Next.js (App Router), React |
| Styling | Tailwind CSS v4, daisyUI |
| Animation | Framer Motion |
| Theming | next-themes |
| Icons and UI | React Icons, React Hot Toast |
| Fonts | Inter, Plus Jakarta Sans (via `next/font`) |
| Hosting | Vercel |

## Getting Started

**Requirements:** Node.js 18 or newer and npm.

```bash
# 1. Clone the repository
git clone https://github.com/mdtanjidkhan/tanjid-portfolio.git
cd https://github.com/mdtanjidkhan/tanjid-portfolio

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Other scripts

```bash
npm run build   # create a production build
npm run start   # run the production build
npm run lint    # check code quality
```

## Project Structure

```text
app/            Pages, root layout, global styles
components/     Navbar, About, Skills, Projects, Contact, Footer
data/           Project and skill data (projects.js, skills.js)
public/         Images, resume PDF, Open Graph image
```

Adding a new project only needs a new entry in `data/projects.js`; its card and details page are generated from that data.

## Contact

**Md. Tanjid Khan**
- Email: [tanjidkhan.dev@gmail.com](mailto:tanjidkhan.dev@gmail.com)
- LinkedIn: [md-tanjid-khan](https://www.linkedin.com/in/md-tanjid-khan)
- GitHub: [mdtanjidkhan](https://github.com/mdtanjidkhan)

I'm currently open to full-stack developer roles and freelance projects. Feel free to reach out.
