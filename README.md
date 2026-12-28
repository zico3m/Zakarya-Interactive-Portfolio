# Zakarya Interactive Portfolio

A bilingual, responsive personal portfolio built by **Zakarya Al-Sultan**, an Information Technology graduate. It presents his education, technical skills, projects, and certificates in a single-page experience, with an integrated AI assistant for visitor questions.

## Features

- **Arabic and English:** Bilingual interface.
- **Responsive design:** Layouts for desktop and mobile screens.
- **Light and dark themes:** Theme switching throughout the site.
- **Projects:** Project cards and detailed project views.
- **Certificates:** Certificate browsing and viewing.
- **Education and skills:** Organized academic background and technical skills.
- **AI chat widget:** Visitors can ask questions about Zakarya's background and projects.

## Tech Stack

| Area | Technologies |
| --- | --- |
| Frontend | React, TypeScript |
| Build tooling | Vite |
| Styling | Tailwind CSS |
| AI assistant backend | FastAPI, Python, Groq API |

The AI assistant is a **separate project** deployed as an API. Its backend uses a structured knowledge base and retrieval-assisted answers. See the [Zakarya AI Assistant repository](https://github.com/zico3m/zakarya-ai-assistant).

## Getting Started

### Prerequisites

- Node.js and npm

### Run locally

```bash
git clone https://github.com/zico3m/zakarya-interactive-portfolio.git
cd zakarya-interactive-portfolio
npm install
npm run dev
```

Open the local address printed by Vite in your terminal.

### Production build

```bash
npm run build
```

The generated static site is placed in `dist/` by default.

## AI Assistant Integration

The portfolio includes a chat interface designed to communicate with the separate assistant API:

`https://zakarya-ai-assistant.onrender.com/api/ask`

Requests contain a question and a visitor session ID. The API runs separately from the React frontend. Before deploying the website, verify the configured API URL and CORS settings for the final website domain.

> **Note:** The assistant's free hosting tier may sleep when inactive, so the first response after a period of inactivity can take longer.

## Project Status

- Portfolio frontend: developed; public website deployment is pending.
- AI assistant API: deployed separately and tested.

## Author

**Zakarya Al-Sultan**  
Information Technology graduate, University of Science and Technology, Yemen.

GitHub: [zico3m](https://github.com/zico3m)

---

This repository contains the personal portfolio frontend. The AI assistant backend is maintained in its own repository.
