# Restaurant Management System — CLAUDE.md

## Project Overview

A modular SaaS restaurant management system currently implemented as a static frontend prototype (HTML + Tailwind CSS). The goal is to build a **React Native mobile version** of this system.

## Current System Architecture

### Directory Structure

```
g:/resturant POS/Resturant managemet system/
├── web-admin/          # Admin dashboard for restaurant managers
├── customer-app/       # Customer-facing mobile UI
├── employee-app/       # Kitchen/staff interface
├── assets/             # Shared images and media
└── netlify.toml        # Static site deployment config
```

### Three Applications

| App | Users | Primary Color | Purpose |
|-----|-------|---------------|---------|
| `web-admin/` | Restaurant managers/admins | `#e11d48` (rose/red) | Full management dashboard |
| `customer-app/` | Customers | `#ee5b2b` (orange) | Browse menu, order, reserve tables |
| `employee-app/` | Kitchen staff, servers | `#ec3713` (red-orange) | View/manage active orders, inventory |

### Current Tech Stack

- **Frontend:** Static HTML5, Tailwind CSS (CDN), Vanilla JavaScript
- **Icons:** Google Material Symbols
- **Fonts:** Inter (admin), Plus Jakarta Sans (customer/employee)
- **Storage:** localStorage only (theme persistence)
- **Deployment:** Netlify
- **Backend:** None — all data is hardcoded/demo

## Active Development Goal

**We are building a React Native version of this system.**

The existing HTML prototype serves as the UI/UX reference. The React Native app should replicate the design language, features, and user flows from the existing static prototype.

## Data Models (Derived from UI)

### Orders
```
id, customer_name, table_number, status (Pending|Preparing|Delivered|Completed),
total_amount, timestamp, items[]
```

### Menu Items
```
id, name, description, price, category, image_url, is_available, stock_level
```

### Inventory
```
id, product_name, current_stock, threshold, reorder_level, unit
```

### Reservations
```
id, customer_name, party_size, date_time, table_id, status
```

### Staff/Employees
```
id, name, role (Chef|Server|Manager|Delivery), shift, status (Active|Inactive)
```

### Customers
```
id, name, email, phone, orders_count, total_spent, membership_tier
```

## All Pages & Routes (Reference for React Native Screens)

### Web Admin Pages
- `login.html` — Admin login
- `signup.html` — Admin registration
- `dashboard.html` — Main KPIs, recent orders, charts
- `orders.html` — Order management table
- `menu.html` — Menu item management
- `inventory.html` — Stock tracking with alerts
- `reservations.html` — Table reservation management
- `customers.html` — Customer list & details
- `staff.html` — Employee management
- `reports.html` — Analytics & charts
- `deals.html` — Promotions & discounts
- `forgot-password.html` — Password recovery

### Customer App Pages
- `index.html` — Landing/splash
- `login.html` / `signup.html` / `forgotpassword.html` / `verifyaccount.html`
- `home.html` — Home feed
- `menu.html` — Browse categories + items
- `item-detail.html` — Single item detail
- `cart.html` — Shopping cart
- `deals.html` — Active promotions
- `reservation.html` — Book a table
- `takeaway.html` — Takeaway order flow
- `delivery.html` — Delivery order flow
- `tracking.html` — Live order tracking
- `profile.html` — User profile & settings

### Employee App Pages
- `login.html` / `signup.html` / `forgotpassword.html`
- `dashboard.html` — Overview metrics
- `order.html` — Active orders with status filters
- `inventory.html` — Stock check
- `profile.html` — Employee profile

## UI/UX Conventions (Replicate in React Native)

### Design Language
- **Light/Dark mode** toggle, persisted in storage
- **Card-based** layouts for all data entities
- **Color-coded status badges:** green=success/active, red=critical/error, yellow=warning, blue=info
- **Bottom tab navigation** in mobile apps (customer + employee)
- **Sidebar navigation** in admin (translate to drawer in React Native)
- **Toast notifications** for user feedback
- **Modal/overlay** for quick actions and confirmations
- **Progress bars** for order/delivery tracking
- **Empty state** designs for lists with no data

### Typography
- Headings: Bold (`font-bold` or `font-extrabold`)
- Body: Regular/Medium weight
- Use `Plus Jakarta Sans` or `Inter` (load via expo-google-fonts or similar)

### Component Patterns
- KPI metric cards (icon + value + label + trend indicator)
- Data tables with row hover/press states
- Tab/filter bars for list views
- Search bars at top of list screens
- FAB (Floating Action Button) for primary create actions

## React Native Build Context

### Recommended Stack
- **React Native** with **Expo** (managed workflow preferred for ease)
- **Navigation:** React Navigation v7 (Stack + Bottom Tabs + Drawer)
- **Styling:** NativeWind (Tailwind for React Native) to match existing design tokens
- **State Management:** Zustand or Redux Toolkit
- **API Client:** Axios or React Query (TanStack Query)
- **Forms:** React Hook Form + Zod
- **Icons:** react-native-vector-icons (MaterialIcons to match existing)
- **Charts:** Victory Native or react-native-gifted-charts
- **Storage:** AsyncStorage (replacing localStorage)

### Three Apps to Build
1. **Customer App** — Primary mobile app for end customers
2. **Employee App** — Staff/kitchen interface (possibly same codebase, role-gated)
3. **Admin App** — Manager dashboard (could be a tab/section within employee app or separate)

### Backend Needed (Not Yet Built)
The React Native apps will require a real backend. Plan for:
- REST or GraphQL API
- JWT authentication with role-based access (Admin, Manager, Staff, Customer)
- WebSocket for real-time order updates
- Database: PostgreSQL (recommended) or MongoDB
- Payment processing integration
- Push notifications (FCM/APNs)

## Color Tokens

```javascript
// Customer App
primary: '#ee5b2b'

// Employee App
primary: '#ec3713'

// Admin App
primary: '#e11d48'

// Shared
background_light: '#f9fafb'   // gray-50
background_dark: '#0f172a'    // slate-900
card_light: '#ffffff'
card_dark: '#1e293b'          // slate-800
text_primary_light: '#111827' // gray-900
text_primary_dark: '#f1f5f9'  // slate-100
text_muted: '#6b7280'         // gray-500
```

## Important Notes

- The existing HTML prototype is **design reference only** — no production code to reuse
- All three apps share the same visual design language with different brand colors
- Dark mode is a core feature, not optional
- The system targets Pakistani/South Asian restaurant market (note spelling "Resturant" in original)
- Assets (menu images, profile photos) are in `web-admin/assets/`
