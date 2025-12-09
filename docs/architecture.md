# Architecture Document  
Retail Sales Analytics Engine

## Overview
The system is a full-stack Retail Sales Management application designed to query
structured sales data with support for search, multi-dimensional filtering,
sorting, and pagination. The architecture emphasizes clean separation of
responsibilities, predictable data flow, and maintainable module design.

---

## Backend Architecture
The backend is built using Node.js with Express.js and follows a layered
architecture.

### Components
- **Routes**
  - Define HTTP endpoints and route incoming requests to controllers.
- **Controllers**
  - Handle request and response mapping.
  - Validate and parse query parameters.
  - Delegate business logic to service layers.
- **Services**
  - Contain all core business logic for search, filtering, sorting, and
    pagination.
  - Ensure single-source-of-truth logic for querying sales data.
- **Utils**
  - Utility modules for loading and accessing dataset files.
- **Data**
  - Sales dataset loaded in memory on server startup for fast access.

### Backend Flow
1. Client sends a `GET /api/sales` request with query parameters.
2. Controller parses request parameters and passes them to the service layer.
3. Service applies:
   - Search
   - Filters
   - Sorting
   - Pagination (in this fixed order)
4. Controller returns structured JSON response containing results and metadata.

---

## Frontend Architecture
The frontend is built using React (Vite) and follows a component-driven design.

### Structure
- **Components**
  - Reusable UI elements such as Search Bar, Filter Panel, Table, Sorting Dropdown,
    and Pagination Controls.
- **Hooks**
  - Custom hooks manage shared application state.
  - Centralized hook ensures consistent query state across UI components.
- **Services**
  - API abstraction layer for backend communication.
- **Utils**
  - Helper functions for formatting and parameter handling.
- **Styles**
  - Scoped styling for layout and visual consistency.

### Frontend Flow
1. User interacts with search, filters, sorting, or pagination controls.
2. Central hook updates query state and triggers data fetch.
3. API service sends request with query parameters to backend.
4. Backend processes request and returns results.
5. UI updates based on returned data and metadata.

---

## Data Flow
1. Dataset is loaded into backend memory on server startup.
2. Query parameters are passed from frontend to backend via HTTP.
3. Backend processes data deterministically in the correct sequence.
4. Filtered and paginated data is returned to frontend.
5. Frontend renders data and maintains state consistency.

---

## Folder Structure

```text
root/
├── backend/
│   └── src/
│       ├── controllers/
│       ├── services/
│       ├── utils/
│       ├── routes/
│       ├── models/
│       └── index.js
│
├── frontend/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── services/
│       ├── utils/
│       ├── hooks/
│       ├── styles/
│       └── App.jsx
│
├── docs/
│   └── architecture.md
│
└── README.md
