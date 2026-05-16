# RestoFlow — Restaurant Management Platform

RestoFlow is a full-stack restaurant management dashboard for menu management, table reservations, live orders, kitchen display, billing, staff coordination, inventory tracking, customer loyalty, and restaurant analytics.

## Features

- Role-based demo login for Admin, Manager, Chef, and Cashier
- Executive dashboard with restaurant KPIs
- Menu and category management
- Table and reservation overview
- Live order tracking with kitchen status
- Kitchen display system demo
- Billing and payment summary
- Staff schedule and role overview
- Inventory tracking for ingredients and supplies
- Customer loyalty and feedback overview
- Real-time order notifications using Socket.IO
- Sales and revenue analytics using Recharts
- Professional restaurant dashboard UI

## Tech Stack

Frontend:
- React
- Vite
- TypeScript
- Tailwind CSS
- Recharts
- Lucide React
- Socket.IO Client

Backend:
- Node.js
- Express
- TypeScript
- Socket.IO
- JWT-style demo authentication
- In-memory demo data

## Demo Login

Admin:

```txt
Email: admin@restoflow.ai
Password: password123
```

Manager:

```txt
Email: manager@restoflow.ai
Password: password123
```

Chef:

```txt
Email: chef@restoflow.ai
Password: password123
```

Cashier:

```txt
Email: cashier@restoflow.ai
Password: password123
```

## Run Locally

```bash
npm run install:all
npm run dev
```

Frontend:

```txt
http://localhost:5173
```

Backend:

```txt
http://localhost:5000
```

## Future Improvements

- Database integration using MongoDB or PostgreSQL for persistent restaurant data
- Secure authentication with password hashing, JWT refresh tokens, and role-based permissions
- Separate dashboards for Admin, Manager, Chef, Cashier, Waiter, and Customer
- Real-time kitchen display system with order preparation timers
- QR-code table ordering for customers
- Online reservation and table booking system
- POS billing with tax, discounts, split payments, and receipt printing
- Payment gateway integration for online and in-store payments
- Inventory auto-deduction after order completion
- Supplier management and purchase order tracking
- Low-stock alerts for ingredients and restaurant supplies
- Customer loyalty points, coupons, and membership plans
- Delivery order tracking and rider assignment
- Staff attendance, shift scheduling, and payroll module
- Menu item image upload and promotional banners
- Advanced analytics for sales, peak hours, best-selling items, and customer retention
- Export reports to PDF, Excel, or CSV
- Email, SMS, and WhatsApp notifications
- Admin activity logs and audit trail
- Docker, Nginx, and cloud deployment support

## Security Notice

This project is for educational, portfolio, and demonstration purposes. It is not production-ready without database integration, password hashing, input validation, stronger role permissions, audit logs, and deployment security.

## Suggested GitHub Description

A full-stack restaurant management platform built with React, TypeScript, Express, Socket.IO, and Recharts for menu management, reservations, live orders, kitchen display, billing, inventory, staff coordination, and restaurant analytics.
