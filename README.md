# Grocery Shop - React + Redux Toolkit + TypeScript

A checkout application that calculates a bill with special offers applied automatically.

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ installed

### Installation & Run

```bash
# Install dependencies
npm install

# Start development server
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📁 Project Structure

```
src/
├── components/
│   ├── ProductList.tsx     # Displays all available products with "Add" buttons
│   └── Basket.tsx          # Shows basket items, offers, and bill summary
├── data/
│   └── products.ts         # Product catalogue data
├── store/
│   ├── index.ts            # Redux store configuration
│   ├── basketSlice.ts      # Basket state: add, remove, clear actions
│   └── hooks.ts            # Typed useAppDispatch / useAppSelector hooks
├── types/
│   └── index.ts            # Shared TypeScript interfaces
├── utils/
│   └── offers.ts           # Special offer calculation logic (pure functions)
├── App.tsx                 # Root component
├── App.css                 # Styling
└── index.tsx               # Entry point with Redux Provider
```

---

## 🏷️ Special Offers

| Offer | Details |
|-------|---------|
| Cheese 2-for-1 | Buy 1 Cheese, get a 2nd Cheese free |
| Half-price Bread | Buy a Soup, get a Bread at half price |
| Third off Butter | Always get a third off Butter |

---

## 🏗️ Architecture Decisions

- **Redux Toolkit** (`basketSlice.ts`) handles all basket state with `addToBasket`, `removeFromBasket`, and `clearBasket` actions.
- **Pure utility functions** (`offers.ts`) calculate offers independently from React/Redux — easy to unit test.
- **TypeScript** throughout with strict mode enabled.
- **Prices stored in pence (integers)** to avoid floating-point rounding errors.
- **Typed hooks** (`useAppDispatch`, `useAppSelector`) ensure type safety throughout components.

---

## 🧪 Running Tests

```bash
npm test
```
