# Motobond Industries – Inventory Management System

A web-based inventory management system developed for Motobond Industries to manage products, vendors, stock receipts, roll cutting, damaged stock, and inventory history.

## Project Overview

The system has three main sections:

1. **Company Website** – Introduces the company, products, industries, capabilities, and contact information.
2. **Employee Portal** – Allows employees to view inventory, receive stock, cut rolls, adjust stock, record damaged materials, and view stock history.
3. **Admin Portal** – Allows administrators to monitor inventory, manage products and vendors, view low-stock alerts, and track stock movements.

## Features

### Company Website
- Company introduction
- Product and industry sections
- Contact information
- Responsive navigation
- SEO metadata, sitemap, and robots.txt

### Employee Portal
- View available products and rolls
- Search products by name or SKU
- Receive new stock
- Record roll cutting
- Adjust stock quantities
- Mark stock as damaged
- View individual roll details
- View stock movement history

### Admin Portal
- Inventory dashboard
- Product management
- Vendor management
- Low-stock alerts
- Recent stock movements
- Complete stock history
- Transaction-type filtering

## Technology Stack

**Frontend**
- React
- Vite
- JavaScript
- HTML
- CSS
- React Router

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose

## Project Setup

### Prerequisites
- Node.js
- npm
- MongoDB database

### 1. Clone or download the project

Open the project folder in VS Code.

### 2. Start the backend

Open CMD:

```cmd
cd /d D:\MOTOBOND_INVENTORY\backend
npm install
npm run dev
```

Backend API:

`http://localhost:5000`

### 3. Start the frontend

Open another CMD window:

```cmd
cd /d D:\MOTOBOND_INVENTORY\frontend
npm install
npm run dev
```

Frontend:

`http://localhost:5173`

## Application Pages

| Page | URL |
|---|---|
| Company Website | http://localhost:5173/ |
| Employee Portal | http://localhost:5173/employee |
| Admin Portal | http://localhost:5173/admin |

## Inventory Management

The system tracks each roll using a unique roll ID and maintains its original and remaining lengths.

Stock movements are recorded for:
- Stock received
- Roll cutting
- Stock adjustments
- Damaged materials

The available inventory is updated when stock movements are recorded.

## Database

MongoDB is used to store product, vendor, roll, and transaction information.

Configure the database connection in the backend environment file. Do not commit database credentials or secret keys to GitHub.

## Project Status

Implementation and local testing are in progress. Deployment details will be added after deployment.

## Developer

Motobond Industries Inventory Management System – Placement Project.