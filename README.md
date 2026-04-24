# Loan Application — Frontend Test Task

A single-page application with three sequential forms for collecting user data, field validation, and a final confirmation modal.

## Tech Stack

| Library | Reason |
|---|---|
| **React 18 + TypeScript** | required by the task |
| **React Router v6** | declarative client-side routing between form steps |
| **react-hook-form** | minimal re-renders, built-in validation, easy integration with native inputs |
| **Zustand** | lightweight global state — persists form data across routes without prop-drilling or Context boilerplate |
| **@tanstack/react-query** | automatic API result caching; the categories list is fetched at most once per session (`staleTime: Infinity`) |
| **Bootstrap 5** | responsive UI components and utilities |
| **Vitest + React Testing Library** | fast unit tests with native Vite integration |

## Getting Started

```bash
# Install dependencies
npm install

# Start the development server
npm run dev
# → http://localhost:5173
```

## Running Tests

```bash
# Run all tests once
npm test

# Run with coverage report
npm run test:coverage
```

## Project Structure

```
src/
├── __tests__/              # Unit tests (Vitest + RTL)
│   ├── setup.ts
│   ├── phone.test.ts
│   ├── Step1PersonalData.test.tsx
│   ├── Step2AddressWork.test.tsx
│   ├── Step3LoanParams.test.tsx
│   └── ConfirmationModal.test.tsx
├── components/
│   ├── ConfirmationModal.tsx
│   └── StepIndicator.tsx
├── hooks/
│   └── useCategories.ts    # React Query hook with caching
├── pages/
│   ├── Step1PersonalData.tsx
│   ├── Step2AddressWork.tsx
│   └── Step3LoanParams.tsx
├── services/
│   └── api.ts              # dummyjson.com API calls
├── store/
│   └── formStore.ts        # Zustand global state
├── types/
│   └── index.ts
├── utils/
│   └── phone.ts            # Phone mask: 0XXX XXX XXX
├── App.tsx
└── main.tsx
```

## Features

- **Step 1 — Personal Data**: phone with `0XXX XXX XXX` mask, name, surname, gender (all required)
- **Step 2 — Address & Workplace**: workplace populated from `dummyjson.com/products/category-list` (cached), address (all required)
- **Step 3 — Loan Parameters**: amount slider ($200–$1000, step $100), term slider (10–30 days), submits to `dummyjson.com/products/add`, shows confirmation modal
- Navigation "Back" preserves all entered data
- Validation errors shown inline before proceeding to the next step

## Time Spent

~3 hours
