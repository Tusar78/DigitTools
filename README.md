# DigiTools — Digital Products & SaaS Storefront

A responsive digital tools marketplace and SaaS landing page built with React and Tailwind CSS. Designed to combine clean product storytelling with an interactive e-commerce cart experience—allowing users to browse curated digital assets, watch product walkthroughs, manage quantities in real time, authenticate via modal, and apply promo discounts with instant toast notifications.

🔗 **Live Demo:** https://tusr-digitools.netlify.app/
📂 **Repository:** https://github.com/Tusar78/DigitTools

---

## Why I Built This (And What Makes It Different)

Most portfolio landing pages stop at static UI cards with dead navigation links. With **DigiTools**, the goal was to build a storefront that feels like a complete, shippable SaaS product from top to bottom:

- **Zero Dead Ends:** Every navigation item, CTA button, and cart badge is wired up—featuring smooth anchor scrolling, a state-controlled mobile drawer, an interactive login/sign-up modal with active user state, and a theater-mode demo video player that cleanly stops playback on close.
- **Token-Driven Design System:** Instead of relying on default utility colors, I built a custom design system in `index.css` (`@theme` variables for brand colors, gradients, fluid mobile-to-desktop typography scales `h1`–`h6`, and reusable layout wrappers).
- **Real Cart & Feedback Loop:** Rather than duplicating items on repeated clicks, the cart aggregates quantities by product ID, derives navbar badge totals dynamically via `.reduce()`, triggers contextual `react-toastify` alerts across cart and auth actions, supports promo code validation (`SAVE20`), and handles empty and post-checkout states cleanly.

---

## Key Features

- **Responsive Sticky Navigation & Mobile Drawer:** Transitions into a blurred sticky header on scroll, paired with a smooth slide-down mobile drawer, `Escape`-key modal handling, and a demo authentication flow.
- **Interactive Hero & Cinema Video Walkthrough:** Features a 3D hover preview card and a custom modal video player with proper lifecycle cleanup so audio never bleeds into the background.
- **Tab-Driven Storefront & Two-Column Cart:** Seamless switching between the product catalog and an executive order summary with `+ / -` quantity steppers, dynamic Lucide icon mapping from JSON data, and promo code discounts (`SAVE20`).
- **Real-Time Toast Feedback:** Contextual notifications powered by `react-toastify` whenever users add items, update quantities, remove products, apply or remove promo codes, log in/out, or complete checkout.
- **Conversion & Social Proof Sections:** Includes a 3-step onboarding flow, tiered pricing cards, a customer testimonials grid, and an animated single-open FAQ accordion.

---

## Tech Stack

- **Core:** React (Hooks: `useState`, `useEffect`)
- **Styling:** Tailwind CSS v4 (`@theme`, `@utility`, `@variant`), DaisyUI
- **Feedback & Icons:** React Toastify, Lucide React, Google Fonts (`Manrope`)
- **Data & Deployment:** Local JSON data layer (`products.json`), Netlify

---

## Engineering Challenges & How I Solved Them

### 1. Keeping Cart State Synchronized Across Sibling Components
- **The Challenge:** The `Navbar` needed to display the live total item count, while the `Products` and `Cart` components handled adding, incrementing, decrementing, and removing items—without lifting the entire product fetch and handler logic into `App.jsx`.
- **The Solution:** Lifted only the minimal `carts` state array to `App.jsx` and derived `cartValue` directly using `carts.reduce((total, item) => total + item.quantity, 0)`. This eliminated duplicate counter states that could drift out of sync when items were removed or decremented to zero.

### 2. Preventing Duplicate Cart Entries on Repeated "Buy Now" Clicks
- **The Challenge:** Appending a clicked product directly to the cart array created duplicate cards instead of incrementing item counts.
- **The Solution:** Implemented an immutable lookup-and-map pattern in `handleCarts`: if the product `id` already exists in `carts`, `.map()` returns a new object with `quantity + 1`; otherwise, it initializes the item with `quantity: 1`. Decrementing to `0` automatically filters the item out of state and triggers a removal notification.

### 3. Rendering Dynamic Icons from Static JSON Data
- **The Challenge:** Storing icon names as plain strings inside `products.json` doesn't automatically render React components.
- **The Solution:** Built a dedicated `ICON_MAP` lookup dictionary mapping JSON icon keys to imported `lucide-react` components (with a safe fallback icon and image URL support), keeping `products.json` clean and decoupled from JSX.

### 4. Smooth Anchor Navigation Under a Fixed Header
- **The Challenge:** Clicking section links (`#products`, `#pricing`, `#testimonials`, `#faq`) caused headings to hide underneath the sticky navbar, and opening modals left background pages scrollable.
- **The Solution:** Combined CSS `scroll-behavior: smooth` and `scroll-padding-top: 96px` with a layout spacer on sticky transition, plus `useEffect` body scroll-locking and `Escape`-key listeners for both the video and authentication modals.

---

## Project Structure

```text
src/
├── assets/           # Brand logos, hero visuals, and promo video exports
├── components/
│   ├── Button/       # Reusable gradient & outline button component
│   ├── Navbar/       # Sticky header, mobile drawer, and login/sign-up modal
│   ├── Hero/         # 3D visual showcase and cinema video demo modal
│   ├── Products/     # Data fetching, tab switcher, and cart state handlers
│   ├── Product/      # Individual tool card with dynamic icon & feature list
│   ├── Cart/         # Two-column cart, quantity stepper, and promo calculator
│   ├── Testimonials/ # Customer review cards
│   └── Faq/          # Accessible single-open accordion
├── index.css         # Custom @theme tokens, responsive typography, and utilities
└── App.jsx           # Root layout, lifted cart state, and ToastContainer
```

---

## Getting Started Locally

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/digitools.git
   cd digitools
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

---

## Future Improvements

- Persist cart items and demo user session state in `localStorage` across page reloads.
- Add category filtering (`One-time`, `Monthly`, `Yearly`) and live search to the product catalog.