# Kitro Assignment - Product Management System

A full-stack application built with React + TypeScript, Material-UI, Python (FastAPI), and PostgreSQL.

## Features Implemented

### Required Features
1. ✅ Persistent sidebar with Overview and Products navigation
2. ✅ Kitro branding across the application
3. ✅ Global language switch (English/German)
4. ✅ Sign-in screen with authentication
5. ✅ Role-based authorization (products filtered by user role)

### Additional Features
6. ✅ Overview metrics: Total products sold, Total available, Total gains after taxes, Avg gain per product
7. ✅ Pie chart showing products in stock per category
8. ✅ Top 5 Sold Products with stock status labels (Out of Stock, Low Stock, In Stock)
9. ✅ Searchable product table with pagination (10 per page)
10. ✅ Sort products by Name and Price
11. ✅ Edit product (name, description, category, price, stock_quantity)
12. ✅ Delete product with confirmation dialog
13. ✅ Product summary section
14. ✅ Line chart showing sales over time
15. ✅ Filter sales data by time periods

## Tech Stack
- **Frontend**: React 18 + TypeScript + Material-UI
- **Backend**: Python 3.11+ + FastAPI
- **Database**: PostgreSQL (default)
- **Data Seeding**: Faker

## Setup Instructions

### Prerequisites
- Node.js 18+
- Python 3.11+
- PostgreSQL 14+

### Database Setup (PostgreSQL)
1. Install and start PostgreSQL.
2. Create a database:
   ```bash
   createdb kitro_db
   ```
   Or in psql: `CREATE DATABASE kitro_db;`
3. Create a `backend/.env` with your credentials (or use the default if it matches):
   ```
   DATABASE_URL=postgresql://postgres:postgres@localhost:5432/kitro_db
   ```
   Adjust `postgres:postgres` if your PostgreSQL user/password differ.

### Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Create a virtual environment:
   ```bash
   python -m venv venv
   ```

3. Activate the virtual environment:
   - On Windows: `venv\Scripts\activate`
   - On macOS/Linux: `source venv/bin/activate`

4. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

5. (Optional) Override `DATABASE_URL` in `.env` if your PostgreSQL user, password, host, or database name differ from the default.

6. Seed the database:
   ```bash
   python seed_database.py
   ```

7. Start the server:
   ```bash
   uvicorn main:app --reload
   ```

   The API will be available at `http://localhost:8000`
   API documentation: `http://localhost:8000/docs`

### Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   yarn install
   ```
   or simply:
   ```bash
   yarn
   ```

3. (Optional) Configure API URL:
   - Create `.env` file with:
     ```
     VITE_API_URL=http://localhost:8000
     ```
   - Note: Vite uses `VITE_` prefix for environment variables (not `REACT_APP_`)

4. Start the development server:
   ```bash
   yarn dev
   ```
   or
   ```bash
   yarn start
   ```

   The application will be available at `http://localhost:3000`

## Default Users
- **Admin**: admin@kitro.com / password123 (can see all products)
- **Manager**: manager@kitro.com / password123 (can see products with category "Electronics" and "Clothing")
- **User**: user@kitro.com / password123 (can see products with category "Electronics" only)

## Project Structure
```
kitro_assignment/
├── backend/
│   ├── main.py              # FastAPI application
│   ├── models.py            # SQLAlchemy models
│   ├── schemas.py           # Pydantic schemas
│   ├── auth.py              # Authentication utilities
│   ├── database.py          # Database configuration
│   ├── seed_database.py     # Database seeding script
│   └── requirements.txt     # Python dependencies
├── frontend/
│   ├── src/
│   │   ├── pages/           # Page components
│   │   ├── contexts/        # React contexts (Auth, Language)
│   │   ├── types/           # TypeScript types
│   │   └── App.tsx          # Main app component
│   └── package.json         # Node dependencies
└── README.md
```

## Features Details

### Authentication & Authorization
- JWT-based authentication
- Role-based access control (Admin, Manager, User)
- Products filtered based on user role

### Overview Page
- Real-time metrics dashboard
- Interactive pie chart for category distribution
- Top 5 products with stock status indicators
- Sales analytics with time period filters (Week, Month, Year)

### Products Page
- Searchable product table
- Pagination (10 items per page)
- Sortable columns (Name, Price)
- Full CRUD operations
- Product summary modal
- Favorite products
- Stock reminder system

### Internationalization
- English and German language support
- Persistent language preference
- Global language switcher in sidebar

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current user

### Products
- `GET /api/products` - List products (with pagination, search, sorting)
- `GET /api/products/{id}` - Get product details
- `PUT /api/products/{id}` - Update product
- `DELETE /api/products/{id}` - Delete product
- `POST /api/products/{id}/favorite` - Add to favorites
- `POST /api/products/{id}/reminder` - Create stock reminder

### Overview
- `GET /api/overview/metrics` - Get overview metrics
- `GET /api/overview/category-stock` - Get category stock distribution
- `GET /api/overview/top-products` - Get top 5 products
- `GET /api/sales/over-time` - Get sales data over time

## Development Notes
- The application uses Material-UI for a modern, responsive design
- All API calls are authenticated using JWT tokens
- The database is seeded with realistic data using Faker
- Role-based filtering ensures users only see products they have access to
