<div align="center">

# Zeinab Oudaimah | Full Stack Developer

I build web applications from database to deployment with **React, Next.js, Node.js and NestJS**.

[![Live site](https://img.shields.io/badge/Live_site-ff8b4a?style=for-the-badge&logo=vercel&logoColor=white)](https://zeinab-portfolio-rho.vercel.app)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0e1430?style=for-the-badge)](https://www.linkedin.com/in/zeinab-oudaimah-0a37263b3)
[![GitHub](https://img.shields.io/badge/GitHub-0e1430?style=for-the-badge&logo=github&logoColor=white)](https://github.com/zeinaboud)

<a href="https://zeinab-portfolio-rho.vercel.app"><img src="public/images/og.jpg" alt="Home page of the portfolio" width="100%"></a>

</div>

## About

This repository holds the code of my portfolio, where you can see my projects, work experience and skills, and send me a message.

## Selected work

| Project | What it does | Built with | Links |
| --- | --- | --- | --- |
| **Azora Property** | Website of a Dubai real estate company, with project search and an admin dashboard | Next.js, React, NestJS, PostgreSQL | [Live](https://azora.property/) |
| **DXB-VIP** | Website of a Dubai business setup company in three languages, with a cost calculator | Next.js, React, Payload CMS | [Live](https://dxb-vip.com/) |
| **UAE Hotel Booking** | Hotel search, booking and online payment, with an AI booking assistant | Next.js, TypeScript, Prisma, Stripe, Three.js | [Live](https://hotel-booking-nextjs16.vercel.app/) · [Code](https://github.com/zeinaboud/hotel_booking_nextjs16) |
| **Perfume Store** | Online perfume shop with search, favourites and a cart | Vue, Pinia, Tailwind CSS | [Live](https://zeinaboud.github.io/perfumes-store/#/) · [Code](https://github.com/zeinaboud/perfumes-store) |
| **YC Directory** | Directory where entrepreneurs publish startup pitches | Next.js, TypeScript, Sanity, NextAuth | [Live](https://yz-directory.vercel.app/) · [Code](https://github.com/zeinaboud/YZ_Directory) |

## Screenshots

| Projects | Experience |
| --- | --- |
| ![Projects section](docs/work.webp) | ![Work experience timeline](docs/experience.webp) |

![The site on a phone](docs/mobile.webp)

## How it is built

- **Fast on phones.** The 3D library and models load only on large screens, when the skills section is close. Phones and tablets get light images instead.
- **Effects that stay light.** The hero background is a small WebGL shader and the starfield is a plain 2D canvas, so neither needs a 3D library.
- **Accessible.** Entrance, scroll and tilt animations are skipped for visitors who prefer reduced motion, and links and icons have labels for screen readers.
- **Responsive.** Every section shares the same margins, spacing and heading sizes, checked from 320px phones to 1920px screens.
- **Easy to update.** Projects, experience and skills are plain data in `src/constants`, so new content needs no layout changes.

## Tech stack

| Area | Tools |
| --- | --- |
| Interface | React 19, Tailwind CSS 4 |
| Animation | GSAP, ScrollTrigger |
| 3D and graphics | Three.js, React Three Fiber, Drei, WebGL |
| Contact form | EmailJS |
| Tooling and hosting | Vite, ESLint, Vercel |

## Run locally

```bash
git clone https://github.com/zeinaboud/zeinab-portfolio.git
cd zeinab-portfolio
npm install
npm run dev
```

The site opens at http://localhost:5173.

To make the contact form work, create a `.env.local` file with your EmailJS keys:

```env
VITE_APP_EMAILJS_SERVICE_ID=
VITE_APP_EMAILJS_TEMPLATE_ID=
VITE_APP_EMAILJS_PUBLIC_KEY=
```

## Contact

Have a role or a project in mind? Write to me through the [contact form](https://zeinab-portfolio-rho.vercel.app/#contact) or on [LinkedIn](https://www.linkedin.com/in/zeinab-oudaimah-0a37263b3).
