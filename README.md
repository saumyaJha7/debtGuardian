<div align="center">

# 🛡️ Debt Guardian

### India's Trusted Legal Debt Consultants

Expert legal help for personal loan defaults, credit card debt, recovery harassment and debt settlement.

**Stop harassment. Settle smart. Start fresh.**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-debt--guardian.vercel.app-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://debt-guardian.vercel.app)
[![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

</div>

---

## 📖 About

**Debt Guardian** is a legal consultancy platform that helps individuals in India fight debt distress the right way — through the law. Whether it's relentless recovery-agent calls, credit card traps, loan defaults, or confusing legal notices, Debt Guardian connects clients with advocates who stop harassment and negotiate fair settlements.

The platform pairs a high-conversion marketing site with authenticated client and admin workflows, and integrates subscription payments via Razorpay.

## ✨ Features

### Marketing & Landing
- **Hero** with clear value proposition and WhatsApp / consultation CTAs
- **Pain points** — "Does this sound like you?" section
- **How it works** — 6-step transparent legal process
- **Services** — debt negotiation, one-time settlement, harassment protection, credit card relief, credit recovery
- **Why choose us** — confidential, lawyer-led, transparent fees, no hidden charges
- **Stats** & **Success stories** with real client testimonials
- **Pricing plans** — Harassment Shield (₹9/mo) and Full Litigation Representation (₹99/mo)
- **Contact form** with consultation request flow
- Floating WhatsApp / call action buttons

### Authenticated App
- **Auth** — login / signup flow
- **Client Dashboard** — track consultation requests, plan status and documents
- **Admin Panel** — manage leads, requests and users
- **Razorpay** subscription payments via secure order API

### UX & Engineering
- Fully responsive, mobile-first design
- Smooth scroll animations with `framer-motion` + `react-intersection-observer`
- Accessible, composable UI primitives built on `shadcn/ui` and Base UI
- Type-safe, App Router–based architecture

## 🧱 Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | [Next.js 16](https://nextjs.org) (App Router) |
| UI Library | [React 19](https://react.dev) |
| Language | [TypeScript 5](https://www.typescriptlang.org) |
| Styling | [Tailwind CSS v4](https://tailwindcss.com) |
| Components | [shadcn/ui](https://ui.shadcn.com) + [Base UI](https://base-ui.com) |
| Animation | [Framer Motion](https://www.framer.com/motion/) + [react-intersection-observer](https://github.com/thebuilder/react-intersection-observer) |
| Icons | [Lucide](https://lucide.dev) |
| Drawer | [Vaul](https://vaul.emilkowal.ski) |
| Payments | [Razorpay](https://razorpay.com) |
| Data (mock) | In-memory mock DB (`src/lib/mockDb.ts`) |
| Deployment | [Vercel](https://vercel.com) |

## 📁 Project Structure

```
debtGuardian/
├── public/                     # Static assets
├── src/
│   ├── app/
│   │   ├── page.tsx            # Landing page
│   │   ├── layout.tsx          # Root layout
│   │   ├── globals.css         # Tailwind + theme tokens
│   │   ├── auth/               # Login / Signup
│   │   ├── dashboard/          # Client dashboard
│   │   ├── admin/              # Admin panel
│   │   └── api/
│   │       └── razorpay/order/ # Razorpay order endpoint
│   ├── components/
│   │   ├── hero.tsx
│   │   ├── services.tsx
│   │   ├── pain-points.tsx
│   │   ├── process-timeline.tsx
│   │   ├── why-choose-us.tsx
│   │   ├── stats.tsx
│   │   ├── testimonials.tsx
│   │   ├── pricing.tsx
│   │   ├── contact.tsx
│   │   ├── navbar.tsx
│   │   ├── footer.tsx
│   │   ├── floating-actions.tsx
│   │   └── ui/                 # shadcn/ui primitives
│   └── lib/
│       ├── mockDb.ts           # Mock data layer
│       └── utils.ts            # Helpers (cn, etc.)
├── components.json             # shadcn/ui config
├── next.config.ts
├── postcss.config.mjs
└── tsconfig.json
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18.18 or later
- **npm** (or pnpm / yarn / bun)

### Installation

```bash
# Clone the repository
git clone https://github.com/saumyaJha7/debtGuardian.git
cd debtGuardian

# Install dependencies
npm install
```

### Environment Variables

Create a `.env.local` file in the project root:

```env
# Razorpay (server-side order creation)
RAZORPAY_KEY_ID=your_key_id
RAZORPAY_KEY_SECRET=your_key_secret

# Razorpay (client-side checkout)
NEXT_PUBLIC_RAZORPAY_KEY_ID=your_key_id
```

### Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Run the production server |
| `npm run lint` | Run ESLint |

## 💳 Payments

Subscription plans (₹9/mo Harassment Shield, ₹99/mo Full Litigation) are processed through Razorpay:

1. Client selects a plan on the pricing section.
2. A server-side order is created at `POST /api/razorpay/order`.
3. The Razorpay checkout completes the payment client-side.
4. Subscriptions can be cancelled anytime from the client billing tab.

> **Note:** This project currently uses a mock data layer (`src/lib/mockDb.ts`). Swap it for your database/persistence layer for production use.

## 🌐 Deployment

The app is deployed on **Vercel** → [debt-guardian.vercel.app](https://debt-guardian.vercel.app)

To deploy your own:

1. Push the repository to GitHub.
2. Import it on [Vercel](https://vercel.com/new).
3. Add the environment variables listed above.
4. Deploy. 🎉

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m "Add amazing feature"`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## ⚠️ Disclaimer

Debt Guardian is a legal consultancy firm. The information provided on this website does not constitute formal legal advice until an attorney–client relationship is explicitly established through a signed agreement. Results may vary depending on individual circumstances and creditor policies.

## 📬 Contact

- **Website:** [debt-guardian.vercel.app](https://debt-guardian.vercel.app)
- **Email:** help@debtguardian.in
- **Phone:** +91 99999 88888
- **WhatsApp:** Available 24/7

---

<div align="center">

Made with ❤️ for people taking back control of their financial lives.

**[⬆ Back to top](#️-debt-guardian)**

</div>
