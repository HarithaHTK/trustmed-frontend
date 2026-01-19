# TrustMed Frontend

Next.js frontend application for TrustMed with user authentication, dashboard, and user management features.

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Backend API running (see backend [README.md](../backend/README.md))

## Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Setup environment variables**
   ```bash
   cp .env.example .env.local
   ```
   Configure your `.env.local` file with:
   - `NEXT_PUBLIC_API_URL` - Backend API URL (e.g., `http://localhost:4000`)

## Running the Application

### Development Mode
```bash
npm run dev
```
The application will start on [http://localhost:3000](http://localhost:3000)

### Production Build
```bash
npm run build
npm start
```

## Project Structure

```
app/
├── page.tsx                 # Home page
├── layout.tsx               # Root layout
├── globals.css              # Global styles
├── login/                   # Login page
├── register/                # Registration page
├── dashboard/               # Dashboard page
├── health/                  # Health check page
└── users/                   # User management pages
    ├── page.tsx             # Users list
    ├── add/                 # Add user page
    └── edit/[id]/           # Edit user page
lib/
└── auth.ts                  # Authentication utilities
```

## Features

- **Authentication** - User login and registration
- **Dashboard** - Main dashboard view
- **User Management** - View, create, and edit users
- **Health Check** - Monitor backend health
- **Responsive Design** - Mobile-friendly interface

## Code Quality

### Linting
```bash
npm run lint
```

## Environment Variables

Create a `.env.local` file with:

```env
# Backend API URL
NEXT_PUBLIC_API_URL=http://localhost:4000

# Add other environment variables as needed
```

## Important Notes

- The frontend communicates with the backend API. Ensure the backend is running before starting the frontend.
- Modify the `NEXT_PUBLIC_API_URL` to match your backend's actual URL.
- Authentication tokens are managed in `lib/auth.ts`.

## Learn More

To learn more about Next.js, check out:
- [Next.js Documentation](https://nextjs.org/docs)
- [Learn Next.js](https://nextjs.org/learn)

## Deployment

The application can be deployed on:
- [Vercel](https://vercel.com) - Official Next.js hosting
- Docker containers
- Traditional Node.js servers
