# Hafiz Ahmad Shirzad | Software Engineer Portfolio

Personal portfolio website showcasing my software engineering interests, technical skills, selected projects, and professional experience.

**Live website:** https://hafiz-portfolio-website.vercel.app/

## Overview

This project is the source code for my personal portfolio. It presents my work as a Software Engineer and Computer Science student at Kandahar University.

The portfolio includes:

- Hero section with professional introduction and links
- About section
- Technical skills
- Selected projects
- Professional experience
- Contact form
- Responsive navigation and layout
- Animated background and interactive visual effects

## Technology Stack

| Area | Technologies |
|---|---|
| Frontend | React 19, JavaScript |
| Styling | Tailwind CSS 4 |
| Build tool | Vite 8 |
| Icons | Lucide React, React Icons |
| Animations | AOS, CSS animations |
| Notifications | React Hot Toast |
| Contact form | EmailJS |

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/Haifz-Ahmad-Shirzad/HafizPortfolioWebsite.git
cd HafizPortfolioWebsite
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL printed by Vite.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Contact Form Configuration

The contact form uses EmailJS. To enable it locally, create a `.env` file in the project root and provide your own EmailJS project credentials:

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

Do not commit your personal environment file. Keep `.env` out of version control and use your own EmailJS account configuration.

## Customization

To adapt this project for your own portfolio:

1. Update the personal introduction and profile details in the relevant components under `src/components/`.
2. Replace project information with your own projects and working links.
3. Update skills and experience to reflect your actual background.
4. Replace profile images and public assets with your own files.
5. Update the page title, description, favicon, and social preview metadata in `index.html`.
6. Configure EmailJS if you want the contact form to send messages.

Review all links and personal information before deploying.

## Deployment

This project is suitable for deployment on Vercel or another static hosting platform that supports Vite.

For Vercel:

1. Push the project to your GitHub account.
2. Import the repository into Vercel.
3. Keep the default Vite build settings:
   - Build command: `npm run build`
   - Output directory: `dist`
4. Add your EmailJS environment variables in the Vercel project settings if the contact form is enabled.
5. Deploy the project.

## Project Structure

```text
src/
├── assets/
├── components/
├── context/
├── App.jsx
├── index.css
└── main.jsx
public/
index.html
package.json
vite.config.js
```

## Author

**Hafiz Ahmad Shirzad**  
Software Engineer | Computer Science Student, Kandahar University

- Portfolio: https://hafiz-portfolio-website.vercel.app/
- GitHub: https://github.com/Haifz-Ahmad-Shirzad
- LinkedIn: https://www.linkedin.com/in/hafiz-ahmad-shirzad-297868335/

---

This repository contains the source code for my personal portfolio website.
