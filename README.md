# Todo Application

A modern, feature-rich Todo application built with React and TypeScript. Manage your tasks with drag-and-drop functionality, real-time updates, and a beautiful responsive UI.

## ✨ Features

- ✅ **Task Management** - Create, update, and delete todos
- 🎨 **Color Coding** - Assign colors to tasks for better organization
- 🔄 **Drag & Drop** - Reorder tasks by dragging them between columns
- 📱 **Responsive Design** - Works seamlessly on mobile and desktop
- 🔍 **Search & Filter** - Find tasks quickly
- 💾 **State Management** - Redux Toolkit for local state + React Query for server state
- ⚡ **Optimistic Updates** - Instant UI feedback with server sync
- 🎯 **Form Validation** - Zod schema validation for data integrity

## 🛠️ Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Redux Toolkit** - State management
- **React Query (TanStack Query)** - Server state management and caching
- **React Router** - Client-side routing
- **Zod** - Schema validation
- **React Beautiful DnD** - Drag and drop functionality
- **Axios** - HTTP client

## 📁 Project Structure

```
Todo/
├── src/
│   ├── assets/              # Static assets (icons, images)
│   │   └── icons/          # SVG icon components
│   │
│   ├── components/          # Reusable UI components
│   │   ├── layout/         # Layout components (Sidebar, MobileMenu)
│   │   │   ├── Layout.tsx
│   │   │   ├── Sidebar/
│   │   │   └── MobileMenu/
│   │   └── ui/             # UI primitives (Button, Input, Modal, etc.)
│   │       ├── Button/
│   │       ├── Input/
│   │       ├── Modal/
│   │       ├── ColorPicker/
│   │       └── ColumnHeader/
│   │
│   ├── features/            # Feature-based modules
│   │   └── tasks/          # Task feature
│   │       ├── TaskCard/   # Individual task card component
│   │       └── TaskColumn/ # Column container component
│   │
│   ├── pages/              # Page components (routes)
│   │   ├── Home.tsx
│   │   ├── Tasks.tsx       # Main tasks page
│   │   ├── Calendar.tsx
│   │   ├── Settings.tsx
│   │   └── Logout.tsx
│   │
│   ├── services/           # API services and hooks
│   │   ├── api.ts         # Axios instance configuration
│   │   ├── queryClient.ts # React Query setup
│   │   └── todos/         # Todo-specific API
│   │       ├── api.ts     # API functions
│   │       ├── hooks.ts   # React Query hooks
│   │       ├── types.ts   # Todo types
│   │       └── queryKeys.ts # Query key factory
│   │
│   ├── store/              # Redux store
│   │   ├── index.ts       # Store configuration
│   │   ├── storeHooks.ts  # Typed hooks
│   │   └── todos/         # Todo slice
│   │       ├── todosSlice.ts    # Redux slice
│   │       └── todosSelectors.ts # Selectors
│   │
│   ├── providers/          # Context providers
│   │   └── Providers.tsx  # App-level providers wrapper
│   │
│   ├── hooks/              # Custom React hooks
│   ├── constants/          # App constants
│   ├── types/              # Shared TypeScript types
│   ├── utils/              # Utility functions
│   ├── styles/             # Global styles
│   │   └── index.css
│   │
│   ├── App.tsx             # Main app component with routes
│   └── main.tsx            # Application entry point
│
├── public/                 # Static public assets
├── index.html             # HTML template
├── vite.config.ts         # Vite configuration
├── tailwind.config.js     # Tailwind CSS configuration
├── tsconfig.json          # TypeScript configuration
└── package.json           # Dependencies and scripts
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd Todo
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The production build will be created in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🔌 API Configuration

The app uses [DummyJSON API](https://dummyjson.com) for backend services. The API base URL is configured in `src/constants/index.ts`.

**API Endpoints:**
- `GET /todos` - Fetch all todos
- `POST /todos/add` - Create a new todo
- `PUT /todos/{id}` - Update a todo
- `DELETE /todos/{id}` - Delete a todo

> **Note:** To use your own API, update the `API_BASE_URL` constant or use environment variables.

## 🎨 Key Features Explained

### State Management
- **Redux Toolkit**: Manages local UI state and provides instant updates
- **React Query**: Handles server state, caching, and synchronization
- Both work together for optimal performance and user experience

### Drag & Drop
Tasks can be dragged between "Todo" and "Done" columns. A delete zone appears between columns during drag operations.

### Responsive Design
- Mobile: Columns stack vertically, each taking ~40% of viewport height
- Desktop: Columns display side-by-side with full height
