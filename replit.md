# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)
- **Frontend**: React + Vite (Tailwind CSS, shadcn/ui, framer-motion, date-fns, react-hook-form)

## Application

**Amarnath Education Network** — School management web app with role-based access.

### Authentication
- Firebase Auth + Firestore for user roles
- Username → `username@amarnath.school` email conversion
- Roles: `admin`, `teacher`, `student` stored in Firestore `users` collection
- First-time admin setup at `/setup` (creates admin Firebase user + Firestore doc)

### Student Features (PostgreSQL backend via /api)
- Dashboard with student info and 3x3 icon grid (Gujarati labels)
- Time-Table (Daily/Test/Exam tabs, day-wise schedule)
- Attendance (Hajri Patrak) with monthly calendar view
- Homework list grouped by date
- Results (Test/Term-1/Term-2 tabs) with marks table
- Fees details and fees report
- Leave Application form + history
- Notifications (reads Firestore first, falls back to Express API)
- Student Profile page with working logout
- Live Class placeholder

### Admin Features (Firestore)
- AdminDashboard — overview cards
- ManageStudents — CRUD + creates Firebase Auth user
- ManageTeachers — teacher management
- AdminNotifications — post notifications to Firestore

### Teacher Features (Firestore)
- TeacherDashboard
- TeacherHomework — post homework
- TeacherResults — enter marks
- TeacherTimetable — manage timetable
- TeacherAttendance — mark attendance

### Firestore Collections
- `users` — uid, name, role, email
- `notifications` — title, message, date, createdAt
- `homework`, `timetable`, `results`, `attendance` (teacher-managed)

### School Info
Amarnath Education Network, Ramnagar Society, Nava Thorala, Rajkot - 360003

## Structure

```text
artifacts-monorepo/
├── artifacts/              # Deployable applications
│   ├── api-server/         # Express API server
│   └── school-app/         # React + Vite frontend (served at /)
├── lib/                    # Shared libraries
│   ├── api-spec/           # OpenAPI spec + Orval codegen config
│   ├── api-client-react/   # Generated React Query hooks
│   ├── api-zod/            # Generated Zod schemas from OpenAPI
│   └── db/                 # Drizzle ORM schema + DB connection
├── scripts/                # Utility scripts
├── pnpm-workspace.yaml     # pnpm workspace
├── tsconfig.base.json      # Shared TS options
├── tsconfig.json           # Root TS project references
└── package.json            # Root package with hoisted devDeps
```

## Database Schema

- `students` - Student profile info
- `timetable` - Schedule entries (daily/test/exam types)
- `attendance` - Daily attendance records per student
- `homework` - Homework entries by date
- `results` - Test/term results with marks
- `fees` - Fee payment records
- `leave_applications` - Leave application requests
- `notifications` - School notifications

## API Routes

All routes prefixed with `/api`:
- `GET /api/healthz`
- `GET /api/students/profile`
- `GET /api/timetable?type=daily|test|exam`
- `GET /api/attendance?month=&year=`
- `GET /api/homework`
- `GET /api/results?type=test|term1|term2`
- `GET /api/fees`
- `GET /api/leave`, `POST /api/leave`
- `GET /api/notifications`

## Root Scripts

- `pnpm run build` — runs `typecheck` first, then recursively runs `build` in all packages that define it
- `pnpm run typecheck` — runs `tsc --build --emitDeclarationOnly` using project references
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API client hooks and Zod schemas
- `pnpm --filter @workspace/db run push` — push DB schema changes
