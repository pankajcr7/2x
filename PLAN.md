# LawSimple AI — Product & Engineering Plan

> **Vernacular Legal Document & Notice Handler for Small Business and Individuals**
> Tagline: *“WhatsApp for legal problems.”*

---

## 1. Problem Recap

Normal Indians and small shop owners get GST notices, rental agreements, employee
contracts, police complaints, or municipal demands in dense, unfamiliar English.
Hiring a lawyer for a one-off notice costs ₹5,000–20,000. Most people either
ignore the notice (and get into bigger trouble) or pay through the nose.

## 2. Solution Recap

A vernacular-first, mobile-first SaaS that lets any user:

1. **Upload** a notice (photo / PDF) **or** describe the situation in **Hindi,
   Tamil, Bengali, Telugu, Marathi, Gujarati, Kannada, Malayalam, Punjabi,
   Urdu, English** (10+ Indian languages at launch).
2. Get an **AI-generated plain-language explanation** in their mother tongue,
   plus a clear urgency / risk rating.
3. Get a **ready-to-use reply letter / agreement** drafted in the right tone,
   formatted as a PDF that they can print, sign, and post.
4. Get **suggested next steps** (deadlines, documents to collect, fees, etc.).
5. Optionally **book a verified local lawyer** (by city + specialisation) for
   ₹499–999 short consultations.
6. Store everything in a **secure family/business legal vault**.

## 3. Target Users & ICPs

| Persona | Pain | Willingness to pay |
| --- | --- | --- |
| **Small shop owner** (kirana, salon, restaurant) | GST notices, FSSAI, shops & establishments, labour | ₹299–999/mo |
| **Freelancer / consultant** | Client contracts, tax notices, payment recovery | ₹299/mo |
| **Tenant / landlord** | Rental agreements, eviction notices, deposit disputes | ₹99–299 per notice |
| **Middle-class family** | Police complaints, municipal demands, family law | Pay-as-you-go |
| **MSME / D2C brand** | Vendor contracts, employment letters, IP, compliance | ₹1,499/mo |

Total addressable: 50M+ households + 60M+ MSMEs in India.

## 4. Monetization

| Plan | Price | What you get |
| --- | --- | --- |
| **Free** | ₹0 | 1 document/month, explain only, watermarked PDF |
| **Pro** | ₹299/mo | 20 docs/mo, explain + reply generation, all languages, family vault |
| **Business** | ₹1,499/mo | Unlimited docs, multi-user, GST/employee/vendor packs, priority support |
| **Add-on** | ₹99 | Per extra complex notice over plan limit |
| **Lawyer booking** | 15–20% commission | Verified, fixed-fee consults starting ₹499 |

Razorpay for one-time + subscriptions, UPI Autopay, and wallet credits.

## 5. Why This Wins in India 2026–27

- Legal confusion is a **daily** Indian household / SMB problem.
- **No vernacular-first** competitor exists in the "explain + generate" space —
  Vakilsearch / LegalKart focus on lawyer marketplaces, not document AI.
- **Retention is sticky**: every new notice or contract pulls the user back.
- **Fastest path to first revenue** — users pay the *same day* they get a scary
  notice. CAC payback can be <30 days.
- LLMs (Sarvam, OpenAI, Gemini, IndicBART) finally make high-quality
  vernacular legal explanation cheap enough to be profitable at ₹299/mo.

---

## 6. Tech Stack

| Layer | Choice | Why |
| --- | --- | --- |
| **Frontend** | Next.js 14 (App Router) + TypeScript + Tailwind CSS | SSR, fast, easy SEO, mobile-first |
| **UI primitives** | Custom shadcn-style components + Radix + lucide-react | Headless, fully customisable, no licensing risk |
| **Fonts** | Inter + Noto Sans Devanagari + Noto Sans Tamil + Noto Sans Bengali | Full multi-script support |
| **State / data** | TanStack Query + Zustand (lean) | Battle-tested |
| **Backend** | Node.js + Express + TypeScript | Easy to hire for in India, scalable horizontally |
| **DB** | MongoDB Atlas (multi-region, Mumbai cluster) | Flexible schema for varied document types |
| **Auth** | JWT access + refresh (HTTP-only cookies), phone OTP via MSG91 | India-first auth, no Google dependency |
| **File storage** | S3-compatible (AWS Mumbai / Cloudflare R2) | Cheap, encrypted at rest |
| **AI** | OpenAI (gpt-4o-mini), Sarvam AI (Indic translation), Tesseract / Google Vision OCR | Hybrid for cost + quality |
| **Payments** | Razorpay (cards, UPI, UPI Autopay, netbanking) | Standard for India |
| **Queue** | BullMQ (Redis) for OCR + AI jobs | Async processing |
| **Email / SMS / WhatsApp** | MSG91 + WhatsApp Business API | High deliverability in India |
| **Observability** | Pino logs + Sentry + Plausible analytics | Privacy-respecting |
| **Deploy** | Vercel (web) + Railway/Render/Fly (api) + MongoDB Atlas + Cloudflare R2 | Zero ops to start |

## 7. Repo Layout

```
2x/
├── README.md
├── PLAN.md                 ← this file
├── .gitignore
├── web/                    Next.js 14 + TS + Tailwind (landing + app)
│   ├── app/
│   │   ├── page.tsx        ← landing page
│   │   ├── layout.tsx
│   │   ├── globals.css
│   │   └── components/     ← Hero, Features, Pricing, FAQ, ...
│   ├── public/
│   └── package.json
└── api/                    Node.js + Express + Mongoose + TS
    ├── src/
    │   ├── index.ts        ← entrypoint
    │   ├── config/         ← env, constants
    │   ├── db/             ← mongo connection
    │   ├── middleware/     ← auth, error, rate-limit
    │   ├── routes/         ← /auth, /documents, /lawyers, /payments
    │   ├── controllers/
    │   ├── services/       ← ai, ocr, payments, sms
    │   ├── models/         ← User, Document, Reply, Lawyer, Booking, Subscription
    │   └── utils/
    └── package.json
```

## 8. MongoDB Schemas (initial)

### `users`
```
_id, phone (E.164, unique), name, email?, locale (hi/ta/bn/...),
plan (free|pro|business), planExpiry, walletBalance,
familyMembers[ {userId, role} ], businessId?,
createdAt, lastLoginAt
```

### `documents`
```
_id, userId, type (gst_notice|rental|employment|police|municipal|other),
sourceLanguage, targetLanguage, originalFileUrl, ocrText,
explanation { summary, urgency (low|medium|high), deadline, nextSteps[] },
generatedReply? { fileUrl, text },
status (uploaded|ocr_done|explained|replied|archived),
tags[], createdAt, updatedAt
```

### `lawyers`
```
_id, name, phone, email, city, state, languages[], specialisations[],
barCouncilNumber, kycVerified (bool), rating, reviewCount,
hourlyRate, perCallRate, availability[]
```

### `bookings`
```
_id, userId, lawyerId, documentId?, scheduledAt, duration,
amount, platformFee, status (pending|confirmed|completed|cancelled),
meetingUrl, notes, createdAt
```

### `subscriptions`
```
_id, userId, razorpaySubscriptionId, plan, status, startsAt,
currentPeriodEnd, cancelAtPeriodEnd, createdAt
```

### `aiUsage`
```
_id, userId, documentId, model, inputTokens, outputTokens,
cost, durationMs, createdAt   (for cost analytics)
```

## 9. Core API (v1)

| Method | Path | Purpose |
| --- | --- | --- |
| POST | `/v1/auth/otp/request` | Send phone OTP |
| POST | `/v1/auth/otp/verify` | Verify OTP, issue JWT + refresh cookie |
| POST | `/v1/auth/refresh` | Rotate access token |
| POST | `/v1/auth/logout` | Revoke session |
| GET | `/v1/me` | Current user + plan |
| PATCH | `/v1/me` | Update profile / locale |
| POST | `/v1/documents` | Upload doc (multipart) — kicks off OCR + AI |
| GET | `/v1/documents` | List user documents (paged, filterable) |
| GET | `/v1/documents/:id` | Doc detail + explanation + reply |
| POST | `/v1/documents/:id/explain` | Re-run / change target language |
| POST | `/v1/documents/:id/reply` | Generate reply letter |
| DELETE | `/v1/documents/:id` | Archive |
| GET | `/v1/lawyers` | Search lawyers (city, language, specialisation) |
| POST | `/v1/bookings` | Book lawyer consult |
| GET | `/v1/bookings` | List user bookings |
| POST | `/v1/payments/order` | Create Razorpay order |
| POST | `/v1/payments/webhook` | Razorpay webhook (signed) |
| POST | `/v1/subscriptions` | Create / upgrade subscription |
| POST | `/v1/contact` | Landing-page contact form |

All endpoints versioned, rate-limited (per IP + per user), and audited.

## 10. Roadmap (build order — what we ship step by step)

1. ✅ **Step 1 — Landing page** (this PR): Hero, problem, how-it-works, features, languages, pricing, testimonials, FAQ, CTA, footer. Vernacular-first copy. Lead capture (waitlist) hooks to a stub backend endpoint.
2. **Step 2 — Auth**: Phone OTP via MSG91, JWT + refresh cookies, `/me`.
3. **Step 3 — Document upload + OCR**: S3-compatible upload, Tesseract for English/Hindi, Google Vision fallback.
4. **Step 4 — AI explainer**: LLM prompt chain → summary + urgency + deadline + next steps in user's locale.
5. **Step 5 — Reply generator**: Template + LLM rewrite, PDF rendering (PDFKit).
6. **Step 6 — Family vault & dashboard**: List, search, filter, tags.
7. **Step 7 — Lawyer marketplace**: Lawyer onboarding, KYC, search, ratings.
8. **Step 8 — Bookings + payments**: Razorpay, scheduling, video links.
9. **Step 9 — Subscriptions + paywall**: Plan enforcement, usage metering, ₹99 add-on.
10. **Step 10 — WhatsApp channel**: Submit a notice via WhatsApp → bot replies with explanation.
11. **Step 11 — Admin + ops**: Internal dashboard, content moderation, KYC reviews.
12. **Step 12 — Mobile app**: React Native shell wrapping the web app once PMF is proven.

## 11. Security, Privacy & Compliance

- **End-to-end-ish**: Documents encrypted at rest (S3 SSE-KMS), TLS in transit.
- **Data residency**: All PII + documents stored in **AWS Mumbai (ap-south-1)** / R2 IN.
- **DPDP Act 2023** compliant — consent screens, deletion API, audit trail.
- **Not legal advice** disclaimers everywhere; "AI-generated, please review with a lawyer for high-risk actions."
- **No training on user data** by default — opt-in only for anonymised samples.
- **Bar Council compliance** — we facilitate, we don't represent. Lawyers contract directly with users.
- **Rate limits + abuse**: per-IP + per-user, captcha on signup, file-size caps.

## 12. Success Metrics (first 6 months)

- 50k waitlist signups (organic + paid)
- 10k MAU, 1k paying subscribers (10% paid conversion)
- ARPU ≈ ₹400, MRR ≈ ₹4L (~$5k)
- <30 day CAC payback on Pro plan
- NPS ≥ 50 among Hindi/Tamil/Bengali cohorts
- ≥ 75% of explanations rated "clear" by users

---

## 13. What This PR Delivers

This first PR (Step 1) delivers:

- A **production-quality landing page** at `web/` — Next.js 14 + TS + Tailwind.
- A **scalable backend skeleton** at `api/` — Express + TS + Mongoose, modular
  layout, ready for the auth/upload work in PR #2.
- This **plan doc** (`PLAN.md`) so the whole roadmap is visible from day one.
- A working **waitlist signup endpoint** (`POST /v1/waitlist`) wired between the
  landing page and the API.
- **No real secrets** in the repo; `.env.example` files document what's needed.

Subsequent PRs will implement Steps 2 → 12 above.
