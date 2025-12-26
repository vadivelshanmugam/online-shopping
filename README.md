# Stationary Shop Billing App

A modern, mobile-friendly React app for managing stationary shop billing, item catalog, instant billing with static QR code payment, and generating sales reports (daily, weekly, monthly) with CSV export.

## Features
- Item catalog (add items, including image upload)
- Clean cart/billing UI with quantity adjustment
- Static QR code payment on "Pay Now"
- Sales transactions saved to browser local storage
- Daily, weekly, monthly sales report pages
- Export any report as CSV
- Responsive, easy-to-use interface for mobile and desktop

## Getting Started

1. **Install dependencies:**
    ```bash
    cd stationary-billing-app
    npm install
    ```
2. **Run the app locally:**
    ```bash
    npm start
    ```
    This opens the app at [http://localhost:3000](http://localhost:3000).

## Folder Structure
- `src/components/` — React components (billing cart, item list, reports, etc)
- `src/pages/` — App pages (home, reports)
- `src/data/` — Item catalog data, demo assets
- `src/utils/` — Utility functions (date, sales record handling)
- `src/assets/` — Images for demo QR and items

## How to Use
- **Add Items:** Use the "Add Item" form above the catalog (supports image upload).
- **Create a Bill:** Click items to add to cart. Adjust quantities as needed.
- **Payment:** Click "Pay Now" to show QR code for payment.
- **Sales:** Each bill paid is recorded.
- **Reports:** Switch to the "Sales Report" tab to view/export daily, weekly, or monthly sales data.

## Deployment
You can deploy this app easily to Netlify, Vercel, or GitHub Pages:
- Build with:
  ```bash
  npm run build
  ```
- Deploy the `build` directory with your preferred static host.

---
For any customizations, enhancements, or integration with online databases/payment APIs, see the code in `/src`. All parts are modular and extensible.

---
_Developed using React + styled-components for modern, reliable, and maintainable UIs._


