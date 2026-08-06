# آکادمی نوین | Navin Academy

A bilingual (Persian/English) educational platform built with **Vue.js 3** and **Node.js**.

## Features

- **Bilingual**: Full Persian (RTL) and English (LTR) support with one-click language switching
- **12 Courses**: Complete course data with chapters, instructors, and pricing
- **7 Categories**: Programming, Web, Mobile, Data Science, Design, Database, DevOps
- **Responsive**: Mobile, tablet, and desktop friendly
- **Search & Filter**: Real-time search, category filtering, and sorting
- **Pagination**: Server-side paginated course listing

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Vue.js 3 (Composition API) + Vite |
| Styling | Tailwind CSS v4 |
| Routing | Vue Router 4 |
| i18n | vue-i18n v9 |
| Backend | Node.js + Express |
| Font | Vazirmatn (Persian) + System sans-serif |

## Quick Start

### 1. Install dependencies

```bash
# Backend
cd backend
npm install

# Frontend
cd frontend
npm install
```

### 2. Start the servers

```bash
# Terminal 1 - Start backend (port 3000)
cd backend
node index.js

# Terminal 2 - Start frontend (port 5173)
cd frontend
npm run dev
```

Or use the start script:

```bash
bash start.sh
```

### 3. Open in browser

```
http://localhost:5173
```

## Project Structure

```
edu-platform/
├── backend/
│   ├── index.js           # Express server & API routes
│   ├── data/
│   │   └── courses.js     # Bilingual course & category data
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── locales/
│   │   │   ├── i18n.js    # i18n configuration
│   │   │   ├── fa.json    # Persian translations
│   │   │   └── en.json    # English translations
│   │   ├── components/    # Reusable Vue components
│   │   │   ├── AppHeader.vue
│   │   │   ├── AppFooter.vue
│   │   │   ├── HeroSection.vue
│   │   │   ├── CategoryGrid.vue
│   │   │   ├── CourseCard.vue
│   │   │   └── CourseSection.vue
│   │   ├── views/         # Page views
│   │   │   ├── Home.vue
│   │   │   ├── Courses.vue
│   │   │   └── CourseDetail.vue
│   │   ├── composables/
│   │   │   └── useApi.js  # API composable
│   │   ├── router/
│   │   │   └── index.js   # Vue Router config
│   │   ├── App.vue
│   │   ├── main.js
│   │   └── style.css      # Tailwind + custom styles
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── start.sh               # Startup script
└── README.md
```

## API Endpoints

| Endpoint | Description |
|----------|-------------|
| `GET /api/courses?lang=fa&category=web&sort=popular&page=1` | List courses (filtered) |
| `GET /api/courses/featured?lang=en` | Featured courses |
| `GET /api/courses/newest?lang=fa` | Newest courses |
| `GET /api/courses/popular?lang=fa` | Popular courses |
| `GET /api/courses/:slug?lang=fa` | Single course detail |
| `GET /api/courses/:slug/related?lang=en` | Related courses |
| `GET /api/categories?lang=fa` | All categories |
| `GET /api/stats` | Platform statistics |

## Language Switching

- Click the **EN/FA** button in the header to switch languages
- The selected language is saved in `localStorage`
- Page direction (RTL/LTR) changes automatically
- All UI text AND course data switch language
