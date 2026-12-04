# Rakeezah Tech · ركيزة للحلول الرقمية

> **Enterprise Software Engineering, Multi-Tenant ERP/SaaS, Private Arabic AI Agents & PostGIS Location Intelligence — Built for Saudi Arabia & GCC.**
>
> منصة وموقع شركة **ركيزة للحلول الرقمية** المتخصصة في هندسة البرمجيات والأنظمة المؤسسية، وتطوير المنصات السحابية وتطبيقات الجوال، وأنظمة ERP/SaaS، ووكلاء الذكاء الاصطناعي، والأنظمة المكانية GIS.

![Next.js](https://img.shields.io/badge/Next.js-16.5-000000?style=flat-square&logo=next.js)
![React](https://img.shields.io/badge/React-19.3-61DAFB?style=flat-square&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3-06B6D4?style=flat-square&logo=tailwind-css&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-Auth_%26_Firestore-FFCA28?style=flat-square&logo=firebase&logoColor=black)

---

## ✨ Key Features

- **Bilingual RTL/LTR & Adaptive Theme**
  - Seamless switching between **Arabic (RTL)** and **English (LTR)** with `IBM Plex Sans Arabic`, `Plus Jakarta Sans`, and `JetBrains Mono`.
  - Full **Dark (Obsidian & Electric Emerald)** and **Light (Alabaster)** theme support with interactive ambient cursor spotlight and architectural glass surfaces.
- **Architectural Showcase & Interactive Services (`/`, `/services`)**
  - Auto-cycling Hero showcase, interactive architecture telemetry preview, client journey film with timestamped chapters, and Bento service grid.
  - **Interactive Architecture Scope Builder** (`ArchitectureScopeBuilder`) to configure system modules, estimate timelines, squad composition, and pre-fill project briefs.
- **Filterable Case Studies Portfolio (`/portfolio`)**
  - Four production-grade enterprise case studies (**Asateel ERP**, **Munjiz AI**, **Madar GIS**, **Miad Booking**) with animated category filtering and a detailed slide-over case study drawer.
- **Frictionless Ticketing & Realtime Live Chat (`/contact`, `/tickets`, `/tickets/[id]`)**
  - Submit project inquiries as a **Guest** (generates an instant tracking code like `TCK-84920`) or as a **Registered User**.
  - Automatic guest-to-account conversion modal (`GuestConversionModal`) that links guest tickets to newly created accounts by email or tracking ID.
  - Real-time chat room supporting inline file attachments (up to `1.5 MB`), unread counters, and live KSA business-hours status indicator (`Asia/Riyadh`).
- **Jira-Style Admin Desk with RBAC (`/admin`, `/auth`)**
  - Protected by Role-Based Access Control (`USER` vs `ADMIN`).
  - Dual **Kanban Board** (with drag-and-drop status transitions across `Open`, `In Progress`, `Waiting for Customer`, `Resolved`) and **List View**.
  - Slide-over ticket management drawer (`JiraTicketDrawer`) with bilingual quick replies, priority controls, private internal engineering notes, and live chat.
- **Zero-Config Dual Persistence Engine**
  - Connects automatically to **Firebase Auth & Cloud Firestore** (`onSnapshot`) when credentials are provided.
  - Falls back seamlessly to an offline-ready local realtime store (`localStorage` + `BroadcastChannel`) with seeded tickets and demo accounts so the entire experience works out of the box.

---

## 🛠 Tech Stack

| Layer | Technology |
| --- | --- |
| **Framework** | Next.js 16.5 (App Router, Turbopack, `cacheComponents`, `partialPrefetching`) |
| **UI & Styling** | React 19, TypeScript 5, Tailwind CSS v4 (`@tailwindcss/turbopack`), Radix Slot, CVA |
| **Motion & Icons** | Framer Motion 14, Lucide React |
| **Backend / Realtime** | Firebase v13 (Authentication & Firestore) + Local `BroadcastChannel` Fallback |
| **Fonts** | `IBM Plex Sans Arabic`, `Plus Jakarta Sans`, `JetBrains Mono` via `next/font/google` |

---

## 🗺 Routes Overview

| Route | Description |
| --- | --- |
| `/` | Main architectural landing page (Hero, Trusted Logos, Tech Stack, Services Bento, Methodology, Client Flow Video, Featured Portfolio, CTA) |
| `/services` | Specialized engineering practices, interactive service stage, Architecture Scope Builder, engagement models, KSA compliance & FAQ |
| `/portfolio` | Filterable case studies gallery with interactive detail drawer |
| `/contact` | Project inquiry & ticket creation form with live KSA working-hours badge |
| `/tickets` | Public ticket tracking lookup & authenticated client tickets hub |
| `/tickets/[id]` | Realtime client–engineer ticket chat room with attachment support |
| `/auth` | User login & registration with automatic guest ticket linking |
| `/admin` | RBAC-protected Admin Jira Board (Kanban drag-and-drop + ticket management drawer) |

---

## 📁 Project Structure

```text
rakeezah-tech/
├── public/
│   ├── images/              # Hero, service, and case-study visual assets
│   └── videos/              # Client journey walkthrough video
├── src/
│   ├── app/                 # Next.js App Router pages, layout & global styles
│   │   ├── admin/           # Admin Jira Desk page
│   │   ├── auth/            # Authentication page
│   │   ├── contact/         # Inquiry & ticket creation page
│   │   ├── portfolio/       # Case studies page
│   │   ├── services/        # Services & Scope Builder page
│   │   └── tickets/         # Tickets hub & dynamic [id] chat room
│   ├── components/
│   │   ├── admin/           # AdminDashboardClient, JiraTicketDrawer
│   │   ├── auth/            # AuthPageClient
│   │   ├── brand/           # RakeezahLogo
│   │   ├── contact/         # ContactClient
│   │   ├── home/            # HeroSection, HomeScrollToTop, Bento, Video, etc.
│   │   ├── layout/          # Navbar, Footer, AmbientBackground
│   │   ├── portfolio/       # PortfolioClient, CaseStudyDrawer, ProjectMockup
│   │   ├── providers/       # AuthProvider, LanguageProvider, ThemeProvider
│   │   ├── services/        # ServicesClient, InteractiveServiceStage, ArchitectureScopeBuilder
│   │   ├── tickets/         # TicketsHubClient, TicketChatRoom, GuestConversionModal
│   │   └── ui/              # Reusable UI primitives (Button, Input, Badge, BorderBeamSvg, etc.)
│   ├── data/                # Structured bilingual data for services & case studies
│   └── lib/
│       ├── auth/            # RBAC authentication store (Firebase + local fallback)
│       ├── firebase/        # Lazy Firebase App, Auth & Firestore initialization
│       ├── i18n/            # Full Arabic & English translation dictionaries
│       └── tickets/         # Realtime ticket store, types & file attachment helpers
├── firestore.rules          # Firestore security rules template
├── .env.local.example       # Environment variable template
└── next.config.ts           # Next.js 16.5 configuration
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** `20+`
- **npm** (or `pnpm` / `yarn`)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/futuresolvetech-ux/-Rakeezah.git
cd -Rakeezah

# 2. Install dependencies
npm install

# 3. (Optional) Configure Firebase credentials
cp .env.local.example .env.local
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

> **No Firebase setup required to preview:** When Firebase environment variables are empty, the app automatically runs in **Local Realtime Mode** with multi-tab synchronization via `BroadcastChannel`.

### Production Build & Linting

```bash
npm run lint
npm run build
npm run start
```

---

## 🔑 Environment Variables

Create a `.env.local` file from `.env.local.example` to connect your Firebase project:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.firebasestorage.app
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=your_measurement_id

# Optional admin passcode fallback
NEXT_PUBLIC_ADMIN_PIN=2030
```

Deploy `firestore.rules` to your Firebase project via the Firebase CLI or Console.

> **Production Security Note:** The included `firestore.rules` permits public ticket lookup (`read, update`) to demonstrate frictionless guest tracking. Before going live in production, tighten ticket read/update rules using server-verified `accessToken` validation, Firebase App Check, or Next.js Route Handlers / Server Actions.

---

## 🧪 Demo Credentials (Local Fallback Mode)

| Role | Email | Password |
| --- | --- | --- |
| **Admin** (`/admin`) | `admin@rakeezah.sa` | `Admin@2030` |
| **Client** (`/tickets`) | `sara@rawdah-care.sa` | `Client@2030` |

**Seeded Sample Tracking Codes:** `TCK-84920`, `TCK-73104`, `TCK-61842`

---

## 📄 License

This project is proprietary to **Rakeezah Tech (ركيزة للحلول الرقمية)**. All rights reserved.
