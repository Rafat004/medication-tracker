# 💊 Smart Medication Tracker

A cross-platform mobile application built with **React Native (Expo)** and **Supabase** that helps elderly users manage their medication schedules while enabling caregivers to remotely monitor adherence and health.

> _"Peace of mind for you and your loved ones."_

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Project Structure](#project-structure)
- [Database Schema](#database-schema)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Available Scripts](#available-scripts)
- [Screens & Navigation](#screens--navigation)
- [Row Level Security](#row-level-security)
- [License](#license)

---

## Overview

Smart Medication Tracker is a dual-role mobile app designed for two types of users:

- **Elders** — People who take medications daily. They can manage their prescriptions, receive reminders, track adherence, report side effects, and export health reports for their doctor.
- **Caregivers** — Family members or professionals who connect with elders to remotely monitor their medication schedules, adherence rates, and reported side effects.

The app uses **Supabase** for authentication, real-time database, and Row Level Security (RLS) to ensure data privacy between users.

---

## Features

### 🧓 Elder Features
| Feature | Description |
|---|---|
| **Today Dashboard** | View medications due now, upcoming, and completed for the day |
| **Medication Management** | Add, view, and manage active medications with dosage, frequency, and instructions |
| **Schedule Tracking** | Auto-generated 7-day schedules with status tracking (pending, taken, missed, snoozed) |
| **Push Notifications** | Local push notification reminders for each scheduled dose |
| **Adherence History** | 7-day bar chart showing daily adherence percentages |
| **Side Effect Reporting** | Log symptoms with severity (mild/moderate/severe) linked to specific medications |
| **PDF Export** | Generate and share a formatted doctor-ready PDF report with adherence scores, medication logs, and side effects |
| **Profile & Connection ID** | Unique ID that elders can share with caregivers to establish a monitoring connection |

### 👩‍⚕️ Caregiver Features
| Feature | Description |
|---|---|
| **Elder Dashboard** | View all connected elders with status overview |
| **Connect with Elders** | Link to an elder's account using their unique Connection ID |
| **Remote Monitoring** | View an elder's today schedule, medication list, adherence history, and side effects |
| **Alerts** | Receive notifications about missed doses or reported side effects |
| **Elder Detail Views** | Deep-dive into any connected elder's full medication data |

### 🔐 Authentication & Security
- Email/password authentication via Supabase Auth
- Role selection during onboarding (Elder or Caregiver)
- Row Level Security (RLS) policies ensuring users can only access their own data
- Caregivers can only read (not write) connected elder data

### 🌐 Additional
- Network status awareness (online/offline context)
- Accessibility context support
- Secure token storage via `expo-secure-store`
- Cross-platform support (iOS, Android, Web)

---

## Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | [Expo](https://expo.dev/) (SDK 57) with [Expo Router](https://docs.expo.dev/router/introduction/) |
| **Language** | TypeScript |
| **UI** | React Native with custom component library |
| **Navigation** | Expo Router (file-based routing with tab layouts) |
| **Backend** | [Supabase](https://supabase.com/) (Auth, PostgreSQL, RLS) |
| **State Management** | React Context API + custom hooks |
| **Notifications** | `expo-notifications` (local push notifications) |
| **Charts** | `react-native-chart-kit` + `react-native-svg` |
| **PDF Generation** | `expo-print` + `expo-sharing` |
| **Animations** | `react-native-reanimated` |
| **Forms** | `react-hook-form` |
| **Storage** | `@react-native-async-storage/async-storage` (session persistence) |

---

## Architecture

```
┌─────────────────────────────────────────────────┐
│                   Expo Router                    │
│           (File-based Navigation)                │
├────────────┬──────────────┬─────────────────────┤
│  (auth)    │   (elder)    │    (caregiver)       │
│  Welcome   │  Dashboard   │  Elder Dashboard     │
│  Login     │  Medications │  Connect Elder       │
│  Signup    │  History     │  Elder Detail View   │
│  Role Sel. │  Profile     │  Alerts              │
│            │  Side Effects│  Profile             │
│            │  Export      │                      │
├────────────┴──────────────┴─────────────────────┤
│              Custom Hooks Layer                  │
│  useAuth | useMedications | useCaregiver | ...   │
├─────────────────────────────────────────────────┤
│              Context Providers                   │
│  AuthContext | NetworkContext | Accessibility     │
├─────────────────────────────────────────────────┤
│              Supabase Client                     │
│         Auth  |  Database  |  RLS                │
└─────────────────────────────────────────────────┘
```

---

## Project Structure

```
smart-medication-tracker/
├── app/                          # Expo Router pages (file-based routing)
│   ├── _layout.tsx               # Root layout with auth guard & providers
│   ├── index.tsx                 # Loading/splash screen
│   ├── (auth)/                   # Auth flow (unauthenticated users)
│   │   ├── welcome.tsx           # Landing page
│   │   ├── login.tsx             # Email/password login
│   │   ├── signup.tsx            # Account creation
│   │   ├── role-select.tsx       # Profile setup (Elder vs Caregiver)
│   │   └── forgot-password.tsx   # Password reset
│   ├── (elder)/                  # Elder tab navigator
│   │   ├── _layout.tsx           # Tab bar config (Today, My Meds, History, Profile)
│   │   ├── index.tsx             # Today dashboard
│   │   ├── medications.tsx       # Medication list
│   │   ├── add-medication.tsx    # Add new medication form
│   │   ├── history.tsx           # Adherence chart + PDF export
│   │   ├── profile.tsx           # Profile & connection ID
│   │   ├── side-effects/         # Side effect screens
│   │   ├── export/               # Export report screens
│   │   ├── family/               # Family connection screens
│   │   ├── notifications/        # Notification settings
│   │   └── settings/             # App settings
│   ├── (caregiver)/              # Caregiver tab navigator
│   │   ├── _layout.tsx           # Tab bar config (My Elders, Alerts, Profile)
│   │   ├── index.tsx             # Connected elders dashboard
│   │   ├── connect.tsx           # Connect with new elder
│   │   ├── alerts.tsx            # Missed dose alerts
│   │   ├── profile.tsx           # Caregiver profile
│   │   ├── elder/[id]/           # Dynamic elder detail routes
│   │   ├── invites/              # Connection invite management
│   │   └── settings/             # App settings
│   └── onboarding/               # Onboarding flow
├── src/
│   ├── components/
│   │   ├── ui/                   # Reusable UI primitives
│   │   │   ├── Button.tsx        # Primary, outline, ghost, danger variants
│   │   │   ├── Input.tsx         # Text input with icons & password toggle
│   │   │   ├── Card.tsx          # Container card component
│   │   │   ├── Badge.tsx         # Status badges
│   │   │   ├── Select.tsx        # Dropdown-style selector
│   │   │   ├── EmptyState.tsx    # Empty list placeholder
│   │   │   ├── Skeleton.tsx      # Loading skeleton
│   │   │   ├── Divider.tsx       # Visual separator
│   │   │   ├── IconButton.tsx    # Icon-only button
│   │   │   ├── Toggle.tsx        # Boolean toggle switch
│   │   │   ├── Modal.tsx         # Modal dialog
│   │   │   ├── Toast.tsx         # Toast notification
│   │   │   ├── DatePicker.tsx    # Date picker
│   │   │   └── TimePicker.tsx    # Time picker
│   │   ├── medications/          # Medication-specific components
│   │   │   ├── ScheduleCard.tsx  # Schedule item with take/snooze actions
│   │   │   └── AdherenceChart.tsx# 7-day bar chart
│   │   ├── caregiver/            # Caregiver-specific components
│   │   ├── family/               # Family connection components
│   │   ├── emergency/            # Emergency contact components
│   │   ├── notifications/        # Notification UI components
│   │   ├── schedule/             # Schedule-related components
│   │   ├── side-effects/         # Side effect UI components
│   │   ├── adherence/            # Adherence tracking components
│   │   └── layout/               # Layout wrapper components
│   ├── context/
│   │   ├── AuthContext.tsx       # Authentication state provider
│   │   ├── NetworkContext.tsx    # Online/offline status
│   │   └── AccessibilityContext.tsx # Accessibility settings
│   ├── hooks/
│   │   ├── useAuth.ts            # Sign in, sign up, role assignment
│   │   ├── useMedications.ts     # CRUD medications, schedules, adherence
│   │   ├── useCaregiver.ts       # Elder connections, detail views
│   │   ├── useSideEffects.ts     # Report & fetch side effects
│   │   ├── useNotifications.ts   # Notification management
│   │   ├── useAdherence.ts       # Adherence calculations
│   │   ├── useFamily.ts          # Family connection hooks
│   │   ├── useDrugInteractions.ts # Drug interaction checks
│   │   ├── useNetworkStatus.ts   # Network connectivity
│   │   ├── useOfflineSync.ts     # Offline data synchronization
│   │   ├── useMedicationLogs.ts  # Medication logging
│   │   ├── useTodaySchedule.ts   # Today's schedule fetching
│   │   ├── useLocalNotifications.ts # Local notification scheduling
│   │   └── useAccessibility.ts   # Accessibility preferences
│   ├── services/
│   │   ├── notifications.ts      # Push notification service (schedule, cancel)
│   │   ├── adherence-service.ts   # Adherence calculation service
│   │   ├── export-service.ts     # Export/sharing service
│   │   ├── notification-service.ts # Extended notification service
│   │   └── sync-service.ts       # Data sync service
│   ├── lib/
│   │   ├── supabase.ts           # Supabase client initialization
│   │   ├── supabase-queries.ts   # Reusable Supabase queries
│   │   └── utils.ts              # General utility functions
│   ├── types/
│   │   ├── auth.ts               # User, Profile, AuthState types
│   │   ├── medication.ts         # Medication, Schedule, ScheduleStatus types
│   │   ├── family.ts             # ElderConnection, ElderStatus types
│   │   ├── notification.ts       # Notification types
│   │   ├── sync.ts               # Sync types
│   │   └── index.ts              # Re-exports
│   ├── utils/
│   │   └── exportReport.ts       # HTML→PDF report generation & sharing
│   ├── constants/
│   │   ├── colors.ts             # Light & dark theme color palettes
│   │   ├── typography.ts         # Font sizes & weights
│   │   ├── layout.ts             # Spacing & border radius tokens
│   │   ├── medications.ts        # Medication-related constants
│   │   └── notifications.ts      # Notification constants
│   ├── navigation/               # Navigator components (legacy/reference)
│   │   ├── RootNavigator.tsx
│   │   ├── AuthNavigator.tsx
│   │   ├── ElderNavigator.tsx
│   │   └── CaregiverNavigator.tsx
│   └── screens/                  # Screen components (legacy/reference)
│       ├── auth/
│       ├── elder/
│       ├── caregiver/
│       └── onboarding/
├── supabase/
│   ├── schema.sql                # Database table definitions
│   ├── rls.sql                   # Row Level Security policies
│   ├── seed-medications.sql      # Sample medication data
│   └── seed-interactions.sql     # Sample drug interaction data
├── tests/
│   ├── unit/                     # Unit tests
│   ├── integration/              # Integration tests
│   └── setup.ts                  # Test configuration
├── assets/                       # App icons, splash screens, favicons
├── app.json                      # Expo configuration
├── package.json                  # Dependencies & scripts
├── tsconfig.json                 # TypeScript configuration
├── babel.config.js               # Babel configuration
└── metro.config.js               # Metro bundler configuration
```

---

## Database Schema

The app uses **5 core tables** in Supabase (PostgreSQL):

```mermaid
erDiagram
    profiles ||--o{ medications : "has"
    profiles ||--o{ schedules : "has"
    profiles ||--o{ side_effects : "reports"
    profiles ||--o{ caregiver_connections : "participates in"
    medications ||--o{ schedules : "generates"
    medications ||--o{ side_effects : "may cause"

    profiles {
        uuid id PK "References auth.users"
        text role "elder | caregiver"
        text first_name
        text last_name
        text emergency_contact
        timestamptz created_at
    }

    medications {
        uuid id PK
        uuid user_id FK "Owner (elder)"
        text name
        text dosage
        text frequency
        text instructions
        text icon
        text color
        boolean is_active
        timestamptz created_at
        timestamptz updated_at
    }

    schedules {
        uuid id PK
        uuid medication_id FK
        uuid user_id FK
        timestamptz scheduled_time
        text status "pending | taken | missed | snoozed"
        timestamptz taken_at
        timestamptz created_at
    }

    caregiver_connections {
        uuid id PK
        uuid caregiver_id FK
        uuid elder_id FK
        text status "pending | active | rejected"
        text[] permissions
        timestamptz created_at
    }

    side_effects {
        uuid id PK
        uuid user_id FK
        uuid medication_id FK
        text symptom
        text severity "mild | moderate | severe"
        text notes
        timestamptz reported_at
    }
```

### Setup Instructions

Run the SQL files in order against your Supabase project:

1. **`supabase/schema.sql`** — Creates all tables
2. **`supabase/rls.sql`** — Enables Row Level Security and creates policies
3. **`supabase/seed-medications.sql`** *(optional)* — Inserts sample medication data
4. **`supabase/seed-interactions.sql`** *(optional)* — Inserts sample drug interaction data

---

## Getting Started

### Prerequisites

- **Node.js** ≥ 18
- **npm** or **yarn**
- **Expo CLI** — `npm install -g expo-cli` (or use `npx expo`)
- A **Supabase** project ([create one free](https://supabase.com/dashboard))
- **Expo Go** app on your phone (for testing on physical devices)

### Installation

```bash
# 1. Clone the repository
git clone <repository-url>
cd smart-medication-tracker

# 2. Install dependencies
npm install

# 3. Set up environment variables (see below)
cp .env.development.example .env.development

# 4. Run the database migrations on your Supabase project
#    (Copy/paste the SQL files into the Supabase SQL Editor)

# 5. Start the development server
npx expo start
```

---

## Environment Variables

Create a `.env.development` file in the project root:

```env
EXPO_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

| Variable | Description |
|---|---|
| `EXPO_PUBLIC_SUPABASE_URL` | Your Supabase project URL (found in Project Settings → API) |
| `EXPO_PUBLIC_SUPABASE_ANON_KEY` | Your Supabase anonymous/public key (found in Project Settings → API) |

> ⚠️ **Note:** The `.env*` files are excluded from version control via `.gitignore`. Never commit real keys.

---

## Available Scripts

| Command | Description |
|---|---|
| `npm start` | Start the Expo development server |
| `npm run android` | Start on Android emulator/device |
| `npm run ios` | Start on iOS simulator/device |
| `npm run web` | Start in web browser |

---

## Screens & Navigation

The app uses **Expo Router's file-based routing** with three route groups:

### Authentication Flow `(auth)/`
```
Welcome → Login / Signup → Role Select (Elder or Caregiver)
```

### Elder Tabs `(elder)/`
| Tab | Screen | Description |
|---|---|---|
| 📅 **Today** | `index.tsx` | Dashboard with due now, upcoming, and completed medications |
| 💊 **My Meds** | `medications.tsx` | List of active medications with add button |
| 📊 **History** | `history.tsx` | 7-day adherence chart with PDF export |
| 👤 **Profile** | `profile.tsx` | User info, connection ID, side effects, sign out |

### Caregiver Tabs `(caregiver)/`
| Tab | Screen | Description |
|---|---|---|
| 👥 **My Elders** | `index.tsx` | Dashboard of connected elders |
| 🔔 **Alerts** | `alerts.tsx` | Missed dose and health alerts |
| 👤 **Profile** | `profile.tsx` | Caregiver profile and settings |

### Route Guard
The root `_layout.tsx` implements an automatic route guard:
- **No session** → Redirects to `(auth)/welcome`
- **Session but no profile** → Redirects to `(auth)/role-select`
- **Elder profile** → Redirects to `(elder)/`
- **Caregiver profile** → Redirects to `(caregiver)/`

---

## Row Level Security

All tables have RLS enabled with these policies:

| Table | Policy | Rule |
|---|---|---|
| `profiles` | Users can CRUD their own profile | `auth.uid() = id` |
| `profiles` | Users can view connected profiles | Via `caregiver_connections` join |
| `medications` | Elders have full CRUD on own meds | `auth.uid() = user_id` |
| `medications` | Caregivers can READ connected elder meds | Via active connection check |
| `schedules` | Elders have full CRUD on own schedules | `auth.uid() = user_id` |
| `schedules` | Caregivers can READ connected elder schedules | Via active connection check |
| `side_effects` | Elders have full CRUD on own side effects | `auth.uid() = user_id` |
| `side_effects` | Caregivers can READ connected elder side effects | Via active connection check |
| `caregiver_connections` | Both parties can view their connections | `auth.uid() = caregiver_id OR elder_id` |
| `caregiver_connections` | Caregivers can create connections | `auth.uid() = caregiver_id` |
| `caregiver_connections` | Elders can accept/reject connections | `auth.uid() = elder_id` |

---

## License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.
