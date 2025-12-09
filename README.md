# Retail Sales Analytics Engine

## Overview
This project is a full-stack Retail Sales Management System built to efficiently
search, filter, sort, and paginate structured sales transaction data. The
application demonstrates clean separation of concerns, predictable state
management, and scalable data querying patterns commonly used in production
systems.

## Tech Stack
- Frontend: React (Vite), JavaScript, CSS
- Backend: Node.js, Express.js
- Data Handling: JSON-based dataset loaded in memory
- Deployment: Vercel (Frontend), Render (Backend)

## Search Implementation Summary
Search is implemented on the backend as a case-insensitive full-text match across
Customer Name and Phone Number. The search logic is applied before filters and
sorting to ensure accurate and performant query results, and works seamlessly in
combination with all other query parameters.

## Filter Implementation Summary
Multi-select and range-based filters are handled centrally on the backend,
supporting Customer Region, Gender, Age Range, Product Category, Tags, Payment
Method, and Date Range. All filters work independently and in combination while
maintaining consistent query state.

## Sorting Implementation Summary
Sorting is applied after search and filtering, supporting Date (Newest First),
Quantity, and Customer Name (A–Z). Active search and filter states are preserved
during all sort operations to ensure predictable user experience.

## Pagination Implementation Summary
Pagination is implemented on the backend with a fixed page size of 10 records.
Next and Previous navigation is supported, and pagination state is preserved
across search, filter, and sorting operations.

## Setup Instructions
1. Clone the repository
2. Install backend dependencies:
   - `cd backend`
   - `npm install`
   - `node src/index.js`
3. Install frontend dependencies:
   - `cd frontend`
   - `npm install`
   - `npm run dev`
4. Access the application at `http://localhost:5173`
