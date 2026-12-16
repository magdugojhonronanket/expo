
# BoundaryLog Mobile App

A mobile application for managing tricycle drivers' and operators' boundary (rental payments).

## Project Structure

| Folder | Purpose |
|---|---|
| `boundarylog-mobile-app` | Mobile application (React Native + Expo) |
| `boundarylog-mobile-api` | PHP API + MySQL database |

The mobile app communicates with the API using the `API_URL` configured in `src/config.ts`.

## App Startup and Login

**File:** `src/app/index.tsx`

1. When the app opens, it checks if a `token` and `user` are saved in the phone's storage.
2. If both exist and the user has a valid `role`, the app redirects to `/profile`.
3. If either is missing, the session is cleared and the login screen is displayed.
4. When logging in, the app sends a POST request to `mobile_login.php`.
5. If the login is successful, the `token` and `user` are saved.

### Login Redirection

- `operator` → `tab-one`
- `driver` → `tab-two`

## Navigation Tabs

**File:** `src/app/(tabs)/_layout.tsx`

The app checks the user's role. If no role is found, the user is redirected to the login screen.

| Role | Available Tabs |
|---|---|
| Operator | Dashboard, Remittances, Drivers, Units, Profile |
| Driver | Dashboard, Remittances, Profile |

## Application Screens

| File | Description |
|---|---|
| `profile.tsx` | Displays user information, assigned unit, and logout functionality. |
| `tab-one.tsx` | Operator dashboard showing total drivers, units, remittances, and total shortage. |
| `tab-two.tsx` | Driver dashboard showing total paid, outstanding shortage, and weekly history. |
| `drivers.tsx` | Lists, searches, adds, edits, and deletes drivers. |
| `units.tsx` | Lists, searches, adds, edits, and deletes tricycle units. |
| `remittances.tsx` | Lists, searches, adds, edits, and deletes remittances. |

## PHP API

**Directory:** `boundarylog-mobile-api/api`

| File | Description |
|---|---|
| `_mobile_auth.php` | Validates Bearer tokens and checks user roles. |
| `mobile_login.php` | Validates username and password and creates a 30-day login token. |
| `me.php` | Returns the currently logged-in user's information. |
| `drivers.php` | Handles driver records and CRUD operations. |
| `units.php` | Handles tricycle unit records and CRUD operations. |
| `remittances.php` | Handles remittance records and CRUD operations. |
| `_mobile_rules.php` | Handles boundary calculations. |
| `db.php` | Connects to the MySQL database. |
| `logout.php` | Deletes the user's login token from the database. |

### Authentication and Security

- Uses Bearer token authentication.
- Tokens are hashed using SHA-256.
- Tokens are checked against the `user_tokens` table.
- Expired or missing tokens return HTTP `401`.
- Only operators can add, edit, and delete records.
- Drivers can only view their own records.

## Boundary Calculation

**File:** `_mobile_rules.php`

The boundary calculation follows these rules:

- The week starts on **Monday** and ends on **Sunday**.
- `expected` = Number of days × `daily_boundary`
- `shortage` = Previous shortage + Expected − Payment
- Unpaid shortages are carried over to the following week.

## Database Tables

| Table | Description |
|---|---|
| `users` | Stores user accounts and roles. |
| `drivers` | Stores driver information and assigned units. |
| `units` | Stores tricycle unit information and daily boundary amounts. |
| `remittances` | Stores driver payments. |
| `user_tokens` | Stores hashed authentication tokens. |

## Technologies Used

- React Native
- Expo
- TypeScript
- PHP
- MySQL
- Expo Router
- REST API
- Bearer Token Authentication

## Project Purpose

BoundaryLog aims to make boundary management easier for tricycle operators and drivers by providing a centralized mobile application for tracking payments, managing drivers, monitoring units, and calculating weekly shortages.
