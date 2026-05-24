# Product Explorer

A modern and responsive React + TypeScript application that fetches products from Fake Store API and allows users to search, filter, sort, and view product details.

---

# Live Features

- Product Listing
- Search Products
- Category Filter
- Price Sorting
- Product Details Modal
- Loading State
- Error Handling
- Empty State Handling
- Dark / Light Mode
- Fully Responsive UI

---

# Tech Stack

- React
- TypeScript
- Vite
- Axios
- CSS3
- Responsive Design (CSS Grid + Flexbox)

---

# API Used

Fake Store API:

```bash
https://fakestoreapi.com/products
```

---

# Project Structure

```bash
src/
│
├── components/
│   ├── ProductCard.tsx
│   ├── ProductModal.tsx
│   ├── SearchBar.tsx
│   ├── FilterBar.tsx
│   ├── Loader.tsx
│   ├── ErrorState.tsx
│   └── EmptyState.tsx
│
├── services/
│   └── productService.ts
│
├── types/
│   └── Product.ts
│
├── App.tsx
├── main.tsx
└── index.css
```

---

# Installation & Setup

Clone the repository:

```bash
git clone <your-github-repo-link>
```

Navigate to project folder:

```bash
cd product-explorer
```

Install dependencies:

```bash
npm install
```

Run development server:

```bash
npm run dev
```

---

# Responsive Design

The application is fully responsive:

| Device | Layout |
|--------|--------|
| Desktop | 4 cards per row |
| Tablet | 2 cards per row |
| Mobile | 1 card per row |

---

# Application Features

## Product Listing

- Fetches products dynamically from API
- Displays products using reusable card components

## Search Functionality

- Real-time search by product title
- Case-insensitive filtering

## Category Filter

- Dynamic categories generated from API data
- Includes “All Categories” option

## Price Sorting

Supports:

- Default
- Price: Low to High
- Price: High to Low

## Product Details View

- Opens detailed modal popup
- Displays:
  - Product Image
  - Description
  - Category
  - Price
  - Rating

## Loading State

Displays loading message while fetching data.

## Error Handling

Shows user-friendly error message if API request fails.

## Empty State

Displays proper message when no products match search/filter.

## Dark / Light Mode

Allows users to switch between dark and light themes.

---

# React Concepts Used

- Functional Components
- Props
- useState
- useEffect
- useMemo
- Conditional Rendering
- Component Reusability
- TypeScript Interfaces

---

# Why This Project?

This project demonstrates:

- API integration
- State management
- Clean UI design
- Responsive layouts
- Reusable components
- TypeScript fundamentals
- Real-world React application structure

---

# Future Improvements

- Pagination
- Wishlist functionality
- Add to Cart
- Backend integration
- Authentication
- Better animations
- Skeleton loaders

---

# Screenshots

## Desktop View

(Add desktop screenshot here)

## Mobile View

(Add mobile screenshot here)

---

# AI Tool Usage

AI tools were used for:

- Project structuring guidance
- UI improvement suggestions
- Code optimization ideas

All implementation and understanding of code were verified manually.

---

# Author

Vishal Gupta