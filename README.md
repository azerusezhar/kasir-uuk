# Kasir UUK

A full-stack point-of-sale (POS) and inventory management application built for an SMK Industrial Class Exam (Ujian Kelas Industri) using Express, MongoDB, React, and Vite.

## Preview

### Admin Dashboard

![Admin Dashboard Preview](./docs/admin-preview.png)

### Customer Catalog & Checkout

![Customer Dashboard Preview](./docs/customer-preview.png)

## Features

- **Role-Based Authentication**: Separate login flows for staff (`admin`, `officer`) and `customer` accounts using JWT and `bcryptjs`.
- **Admin Dashboard**: Revenue and expense summary, product count, daily sales, weekly/monthly Recharts sales chart, best-selling products, and recent transactions.
- **Product & Category Management**: CRUD operations for categories and products, stock tracking, and image uploads via `express-fileupload`.
- **POS & Transaction History**: Cart checkout, transaction status management, PDF invoice/report generation (`jsPDF` and `jspdf-autotable`), and customer order history.

## Architecture

![Architecture](./docs/architecture.svg)

## Tech Stack

| Layer        | Technologies                                                                           |
| :----------- | :------------------------------------------------------------------------------------- |
| **Frontend** | React 19, Vite, Tailwind CSS v4, React Router v7, Axios, Recharts, jsPDF               |
| **Backend**  | Node.js, Express 5, Mongoose 8, JSON Web Token (JWT), `bcryptjs`, `express-fileupload` |
| **Database** | MongoDB                                                                                |

## API Endpoints

### Auth (`/api/auth`)

| Method | Path                       | Access    | Description                    |
| :----- | :------------------------- | :-------- | :----------------------------- |
| `POST` | `/api/auth/login`          | Public    | Staff login (admin / officer)  |
| `GET`  | `/api/auth/me`             | Protected | Get current authenticated user |
| `GET`  | `/api/auth/logout`         | Protected | Logout current user            |
| `PUT`  | `/api/auth/updatedetails`  | Protected | Update profile details         |
| `PUT`  | `/api/auth/updatepassword` | Protected | Update password                |
| `POST` | `/api/auth/create-staff`   | Admin     | Create staff account           |
| `GET`  | `/api/auth/users`          | Admin     | List all staff accounts        |

### Customers (`/api/customers`)

| Method   | Path                      | Access          | Description             |
| :------- | :------------------------ | :-------------- | :---------------------- |
| `POST`   | `/api/customers/register` | Public          | Register a new customer |
| `POST`   | `/api/customers/login`    | Public          | Customer login          |
| `GET`    | `/api/customers`          | Admin / Officer | List all customers      |
| `GET`    | `/api/customers/:id`      | Protected       | Get customer details    |
| `PUT`    | `/api/customers/:id`      | Protected       | Update customer details |
| `DELETE` | `/api/customers/:id`      | Admin / Officer | Delete a customer       |

### Products & Categories (`/api/products`, `/api/categories`)

| Method   | Path                         | Access          | Description                |
| :------- | :--------------------------- | :-------------- | :------------------------- |
| `GET`    | `/api/products`              | Public          | List products              |
| `GET`    | `/api/products/best-sellers` | Public          | Get best-selling products  |
| `GET`    | `/api/products/stock`        | Admin / Officer | Get product stock overview |
| `GET`    | `/api/products/:id`          | Public          | Get single product         |
| `POST`   | `/api/products`              | Admin / Officer | Create product             |
| `PUT`    | `/api/products/:id`          | Admin / Officer | Update product             |
| `PUT`    | `/api/products/:id/image`    | Admin / Officer | Upload product image       |
| `DELETE` | `/api/products/:id`          | Admin / Officer | Delete product             |
| `GET`    | `/api/categories`            | Public          | List categories            |
| `POST`   | `/api/categories`            | Admin / Officer | Create category            |
| `PUT`    | `/api/categories/:id`        | Admin / Officer | Update category            |
| `DELETE` | `/api/categories/:id`        | Admin / Officer | Delete category            |

### Transactions & Dashboard (`/api/transactions`, `/api/dashboard`)

| Method | Path                         | Access          | Description                   |
| :----- | :--------------------------- | :-------------- | :---------------------------- |
| `GET`  | `/api/transactions`          | Protected       | List transactions             |
| `GET`  | `/api/transactions/report`   | Admin / Officer | Get transaction report        |
| `GET`  | `/api/transactions/:id`      | Protected       | Get transaction detail        |
| `POST` | `/api/transactions`          | Protected       | Create new transaction        |
| `PUT`  | `/api/transactions/:id`      | Admin / Officer | Update transaction status     |
| `GET`  | `/api/dashboard/stats`       | Admin           | Get dashboard summary metrics |
| `GET`  | `/api/dashboard/sales-chart` | Admin           | Get sales chart series        |

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Running MongoDB instance (local or MongoDB Atlas)

### Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your MONGO_URI and JWT_SECRET
npm run dev
```

To create an admin user:

```bash
ADMIN_EMAIL=admin@example.com ADMIN_PASSWORD=your_password npm run create-admin
```

### Frontend Setup

```bash
cd frontend
npm install
cp env.sample .env
npm run dev
```

### Build & Lint (Frontend)

```bash
cd frontend
npm run build
npm run lint
```
