# Project Structure

This document describes the modern, trending project structure for the Kitro Assignment.

## Frontend Structure (`frontend/src/`)

```
src/
├── components/          # Reusable UI components
│   └── ProtectedRoute.tsx
├── config/             # Configuration files
│   └── theme.ts        # MUI theme configuration
├── constants/           # Constants and enums
│   └── colors.ts       # Color constants
├── contexts/            # React Context providers
│   ├── AuthContext.tsx
│   └── LanguageContext.tsx
├── layouts/             # Layout components
│   └── Sidebar.tsx      # Main sidebar layout
├── pages/               # Page components
│   ├── SignIn.tsx
│   ├── Overview.tsx
│   └── Products.tsx
├── services/            # API service layer
│   ├── api.ts          # Axios client configuration
│   ├── authService.ts  # Authentication API calls
│   ├── productService.ts # Product API calls
│   └── overviewService.ts # Overview API calls
├── styles/              # Global styles
│   └── global.css
├── types/               # TypeScript type definitions
│   └── index.ts
├── App.tsx              # Main app component
└── index.tsx            # Entry point
```

## Backend Structure (`backend/`)

```
backend/
├── app/                 # Main application package
│   ├── __init__.py     # FastAPI app initialization
│   ├── api/            # API route handlers
│   │   ├── __init__.py
│   │   ├── auth.py     # Authentication routes
│   │   ├── products.py # Product routes
│   │   └── overview.py # Overview routes
│   ├── core/           # Core functionality
│   │   ├── __init__.py
│   │   ├── config.py   # Configuration (env vars)
│   │   ├── database.py # Database setup
│   │   └── auth.py     # Authentication utilities
│   ├── models/          # SQLAlchemy models
│   │   └── __init__.py
│   ├── schemas/         # Pydantic schemas
│   │   └── __init__.py
│   └── utils/           # Utility functions
│       ├── __init__.py
│       └── permissions.py # Permission helpers
├── scripts/              # Utility scripts
│   └── seed_database.py # Database seeding script
├── main.py              # Application entry point
└── requirements.txt      # Python dependencies
```

## Key Improvements

### Frontend
- **Service Layer**: All API calls are centralized in `services/` directory
- **Component Separation**: Reusable components in `components/`, layouts in `layouts/`
- **Configuration**: Theme and constants are separated into `config/` and `constants/`
- **Styles**: Global styles moved to `styles/` directory

### Backend
- **Modular API Routes**: Routes organized by feature (auth, products, overview)
- **Core Module**: Database, auth, and config in `core/` for better organization
- **Utils Module**: Shared utilities like permissions in `utils/`
- **Scripts**: Database seeding and other scripts in `scripts/` directory

## Benefits

1. **Scalability**: Easy to add new features without cluttering
2. **Maintainability**: Clear separation of concerns
3. **Testability**: Services and utilities can be easily tested
4. **Team Collaboration**: Clear structure helps multiple developers work together
5. **Industry Standard**: Follows modern React/TypeScript and FastAPI best practices
