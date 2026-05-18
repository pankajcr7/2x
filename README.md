# LawSimple AI

**Vernacular Legal Document & Notice Handler for Small Business and Individuals.**

> *“WhatsApp for legal problems.”*

Upload any legal notice (GST, rental, employment, police, municipal, etc.) or
describe your situation in **Hindi, Tamil, Bengali, Telugu, Marathi, Gujarati,
Kannada, Malayalam, Punjabi, Urdu, or English** — get an instant plain-language
explanation, a ready-to-use reply letter, suggested next steps, and an
optional booking with a verified local lawyer.

See [`PLAN.md`](./PLAN.md) for the full product and engineering plan.

---

## Monorepo Layout

```
2x/
├── PLAN.md          Full product + engineering plan
├── README.md        This file
├── web/             Next.js 14 + TypeScript + Tailwind  (landing + app)
└── api/             Node.js + Express + Mongoose + TypeScript  (REST API)
```

## Tech Stack

| Layer | Stack |
| --- | --- |
| Frontend | Next.js 14 (App Router) · TypeScript · Tailwind CSS · Radix · lucide-react |
| Backend | Node.js · Express · TypeScript · Mongoose |
| Database | MongoDB (Atlas, Mumbai region) |
| Auth | Phone OTP (MSG91) + JWT (HTTP-only cookies) |
| Payments | Razorpay (cards, UPI, UPI Autopay) |
| AI | OpenAI (gpt-4o-mini) + Sarvam AI (Indic) + Tesseract / Google Vision OCR |
| Storage | S3-compatible (AWS Mumbai / Cloudflare R2) |
| Queue | BullMQ (Redis) for OCR + AI jobs |

## Quick start

### Frontend (`web/`)

```bash
cd web
npm install
npm run dev          # http://localhost:3000
```

### Backend (`api/`)

```bash
cd api
cp .env.example .env
npm install
npm run dev          # http://localhost:4000
```

You need a MongoDB instance reachable from `MONGODB_URI`. For local dev,
the easiest options are MongoDB Atlas (free tier) or a local
`docker run -d -p 27017:27017 mongo:7`.

## Roadmap

We ship in numbered steps — see `PLAN.md §10`. This first PR delivers **Step 1
(landing page) + backend skeleton + plan doc**. Subsequent PRs add auth,
upload + OCR, AI explainer, reply generator, vault, lawyer marketplace,
payments, and the WhatsApp channel.

## License

Proprietary — © LawSimple AI. All rights reserved.
