## Project Deep Dive — MedTracker Frontend

This repository is a frontend-first Next.js application for a medical records dashboard. It is built as a client-side authenticated health management UI that is designed to consume an external backend API. The repo contains only limited server-side logic: a contact endpoint and a PDF proxy route.

---

## PHASE 1 — HIGH LEVEL PROJECT UNDERSTANDING

### 1. What problem does this system solve?
MedTracker solves the problem of fragmented personal medical record management by centralizing:
- appointments
- medications
- medical reports
- profile data
- AI-assisted health interactions

It provides a polished patient-facing interface to keep medical records organized and accessible.

### 2. What is the business use case?
The business use case is a digital health record assistant for patients:
- store medical reports
- manage prescriptions
- track doctor visits
- review personal health metrics
- handle secure login and recovery

It is positioned as a consumer patient portal that helps users manage their health data.

### 3. Who are the users?
Primary users are:
- patients / consumers
- people who want a centralized personal healthcare dashboard
- individuals who need reminders or record tracking
- potentially digital wellness users in outpatient care

The app assumes a single user identity per logged-in session.

### 4. What are the main workflows?
Main workflows are:
- landing page → login/register
- user authentication
- dashboard overview
- browse/manage appointments
- browse/manage medications
- upload/view/delete medical reports
- profile editing and password reset
- support contact
- AI chatbot interactions

### 5. What happens from the moment a user lands on the application?
- User opens `/`
- Next.js delivers landing page from page.jsx
- If unauthenticated and user accesses protected route, middleware.js redirects to `/login`
- User clicks “Get Started” and reaches `/login`
- page.jsx renders Login.jsx
- The login form calls `AuthContext.login` or register flows via AuthContext.js
- On successful auth, token is stored in a cookie and user is redirected to `/dashboard`

### 6. End-to-end request lifecycle
For a protected request:
1. Browser sends request to protected route
2. middleware.js checks `token` cookie
3. If token exists, request proceeds
4. UI component calls API through utils.js Axios instance
5. Axios attaches `Authorization: Bearer <token>`
6. Backend API responds
7. UI updates state

For PDF preview:
1. Browser hits local `GET /api/reports/[id]/pdf`
2. route.js proxies request to backend at `http://localhost:5000/api/reports/:id/pdf`
3. Response is relayed to browser with appropriate PDF headers

### 7. Overall architecture diagram (textual)
```
Browser
  ├─ Public client pages
  │    /, /login, /resetpassword/[resettoken]
  ├─ Protected client pages
  │    /dashboard, /appointments, /medications, /reports, /profile, /profile/edit
  └─ Local API
        /api/contact
        /api/reports/[id]/pdf
  ↓
Next.js frontend
  ├─ AuthContext (client state)
  ├─ Axios API wrapper (src/lib/utils.js)
  ├─ Middleware guard (src/middleware.js)
  └─ UI Components / Pages
        /
        (protected)
  ↓
External backend API (expected)
  ├─ /api/auth/*
  ├─ /api/profile/*
  ├─ /api/appointments/*
  ├─ /api/medications/*
  ├─ /api/reports/*
  ├─ /api/activity
  ├─ /api/chatbot/chat
```

### 8. Major modules and responsibilities
- app: app routes and page components
- (protected): authenticated dashboard screens
- ui: shared UI widgets
- AuthContext.js: auth state and helper actions
- utils.js: API client + service wrappers
- middleware.js: route protection
- api: local API routes for contact and PDF proxy

### 9. Technology stack and why
- `Next.js` 16: app routing, server components, middleware, SEO, static rendering
- `React` 19: UI composition and client-side interactions
- `Tailwind CSS`: fast styling, design system, modern UI
- `axios`: API client with interceptors
- `lucide-react`: icon system
- `react-markdown`: render report summaries
- `@vercel/analytics` / `@vercel/speed-insights`: production telemetry
- `Google Identity Services`: federated login
- `Cloudinary` upload integration in profile edit

---

## PHASE 2 — FOLDER STRUCTURE ANALYSIS

### app
Purpose:
- main page routing
- root layout
- public and protected pages

Responsibility:
- render landing page
- mount auth provider
- serve page-level metadata and fonts

Dependencies:
- `AuthProvider`
- `globals.css`
- shared UI components

Why it exists:
- central application entry
- organizes public vs authenticated routes

Interview explanation:
- "This is where Next.js resolves page entrypoints and adds the global layout and auth provider."

### (protected)
Purpose:
- authenticated section of the app

Responsibility:
- wrap pages with `LoggedInNavbar`
- show loading state while auth resolves
- render child content

Dependencies:
- `LoggedInNavbar`
- `AIChatbot`
- `useAuth`

Why it exists:
- segregates protected page rendering from public pages
- reuses navigation and authenticated layout

Interview explanation:
- "This folder isolates authenticated dashboard UX from the landing pages."

### api
Purpose:
- local API endpoints within the Next.js app

Responsibility:
- handle contact form posting
- proxy PDF report downloads to external backend

Dependencies:
- Node fetch
- cookie parsing

Why it exists:
- minimal backend support for frontend-only repo
- provide local convenience endpoints

Interview explanation:
- "There is no full backend here; only contact and PDF proxy endpoints are built locally."

### ui
Purpose:
- reusable UI components and widgets

Responsibility:
- login form
- navigations
- chatbot
- contact modal
- skeleton loaders

Dependencies:
- React
- lucide icons
- next/link
- auth context

Why it exists:
- UI component reuse
- keep pages clean

Interview explanation:
- "This is the component library for the frontend experience."

### context
Purpose:
- auth state and provider

Responsibility:
- keep auth state
- perform login/register/google login/logout
- persist token cookie
- redirect after auth

Dependencies:
- axios API wrapper
- next/navigation

Why it exists:
- central application auth layer
- share auth state across UI

Interview explanation:
- "Instead of Redux we use React context for authentication state."

### lib
Purpose:
- API client wrappers

Responsibility:
- configure axios instance
- attach token to requests
- expose endpoint helper functions

Dependencies:
- axios
- cookies via DOM
- tailwind helpers (unused here)

Why it exists:
- abstract backend API contract
- centralize request logic and interceptors

Interview explanation:
- "This module is the service layer on the frontend that maps UI actions to backend endpoints."

### Root files
- next.config.mjs: environment defaults, lint/build settings
- tailwind.config.js: design tokens and animations
- jsconfig.json: alias `@/*` to `./src/*`

Why they exist:
- configure app build and styling

Interview explanation:
- "Standard Next and Tailwind config for frontend build and aliasing."

---

## PHASE 3 — API DOCUMENTATION

### Actual local API endpoints in this repo
#### `/api/contact`
Method: POST
Purpose: handle contact form requests locally
Validation:
- `name`, `email`, `message` required
- basic regex email check
Response:
- success JSON if valid
- 400 if missing fields or invalid email
- 500 on internal error

#### `/api/reports/[id]/pdf`
Method: GET
Purpose: proxy PDF download requests to external backend
Request Flow:
- reads `token` cookie
- attaches cookie header to backend request
- forwards backend response bytes to browser
Security:
- relies on backend auth via cookie
- local route only forwards existing token

### Expected external API contract
Most of the app depends on an external backend API. The repo does not implement these routes.

#### Summary table

| Method | Route | Purpose | Auth Required | DB Tables Used |
|---|---|---|---|---|
| POST | /api/auth/login | login | yes | users |
| POST | /api/auth/register | register | no | users |
| POST | /api/auth/google | google oauth login | no | users |
| GET | /api/auth/me | current user | yes | users |
| POST | /api/auth/logout | logout | yes | sessions / tokens |
| POST | /api/auth/forgotpassword | request password reset | no | users |
| PUT | /api/auth/resetpassword/:token | reset password | no | users |
| GET | /api/profile | get profile | yes | users |
| PUT | /api/profile | update profile | yes | users |
| PUT | /api/profile/change-password | change password | yes | users |
| GET | /api/profile/summary | health summary | yes | users, appointments, medications, reports |
| GET | /api/appointments | all appointments | yes | appointments |
| POST | /api/appointments | create appointment | yes | appointments |
| PUT | /api/appointments/:id | update appointment | yes | appointments |
| PUT | /api/appointments/:id/cancel | cancel appointment | yes | appointments |
| DELETE | /api/appointments/:id | delete appointment | yes | appointments |
| PUT | /api/appointments/:id/reschedule | reschedule appointment | yes | appointments |
| GET | /api/appointments/available-slots | available slots | yes | availability |
| GET | /api/medications | user meds | yes | medications |
| POST | /api/medications | add medication | yes | medications |
| DELETE | /api/medications/:id | delete medication | yes | medications |
| GET | /api/medications/schedule | schedule | yes | medications |
| POST | /api/medications/:id/take | mark taken | yes | medications |
| POST | /api/medications/:id/refill | refill med | yes | medications |
| GET | /api/reports/my | list reports | yes | reports |
| POST | /api/reports/upload | upload report | yes | reports |
| DELETE | /api/reports/:id | delete report | yes | reports |
| GET | /api/reports/:id/analyze | report AI summary | yes | reports, ai |
| GET | /api/reports/:id/pdf | fetch PDF | yes | reports |
| GET | /api/activity | activity feed | yes | appointments, medications, reports |
| POST | /api/chatbot/chat | chatbot | yes | AI / business logic |

### Example endpoint documentation
I will document one endpoint fully as a model. The rest follow the same pattern, but note the repository only contains frontend contract definitions.

#### Endpoint: `/api/auth/login`
Method: POST
Route: `/api/auth/login`
Purpose: authenticate user and receive JWT/token
Request Flow:
- user submits email + password in Login.jsx
- form calls `AuthContext.login()`
- `AuthContext.login()` posts to `/api/auth/login`
- successful response returns `{ user, token }`
Validation:
- expected backend validation of email/password format
Authentication:
- none on request, backend authenticates credentials
Authorization:
- no role-based checks at login stage
Controller:
- not implemented in repo
Service Layer:
- client-side `AuthContext` and utils.js
Database Calls:
- not in repo, expected `users` table
Response:
- success: user object + token
- failure: 401 or validation errors
Error Handling:
- `AuthContext.login` catches and sets cookie
- Axios interceptor handles 401 redirect
Middleware Chain:
- no local middleware for login route
Security Concerns:
- token returned in body then stored as cookie
- cookie set with `SameSite=Lax` but not `Secure` in frontend
Interview Questions:
- Why store token in cookie?
  - Answer: to allow middleware and API wrappers to identify authenticated session.
- What is missing?
  - Answer: refresh token flow and secure `HttpOnly` cookie config.

### Potential improvement note
The repo references many backend routes but only implements two local Next API routes. That means this codebase is a frontend client + proxy layer, not a complete backend implementation.

---

## PHASE 4 — AUTHENTICATION SYSTEM

### Login flow
- Login.jsx submits email/password
- AuthContext.js calls `API.post("/api/auth/login", ...)`
- response returns `user` and `token`
- token saved as cookie: `document.cookie = "token=<token>; path=/; max-age=604800; SameSite=Lax"`
- redirect to `/dashboard`

### Signup flow
- same login component toggles to register mode
- calls `/api/auth/register` with `name,email,phone,password`
- on success, same cookie and redirect behavior

### JWT generation
- not implemented in repo
- frontend expects a token returned from backend
- utils.js attaches bearer token from cookie to each request
- token is stored in regular document cookie, not `HttpOnly`

### Refresh tokens
- none present
- no refresh token flow
- token lifetime management limited to cookie `max-age=604800`
- if token expires, frontend interceptor redirects user to login

### Session handling
- `AuthContext.checkAuth()` calls `/api/auth/me`
- `AuthProvider` stores `user` state and `loading` state
- protected route middleware uses cookie presence only, not `/api/auth/me`

### Cookie usage
- writes `token` cookie client-side
- uses `SameSite=Lax`
- does not set `Secure` or `HttpOnly`
- middleware.js checks cookie existence for route access
- route.js forwards token cookie to backend

### Password hashing
- not in repo
- frontend only sends raw password to backend
- actual password hashing must happen on backend

### OAuth implementation
- Google login via Google Identity Services in Login.jsx
- `window.google.accounts.id.initialize` and `renderButton`
- callback posts `credential` to `/api/auth/google`
- backend is expected to validate Google JWT and return user/token

### RBAC / permissions
- not implemented
- no role checks in frontend
- only route-level auth guard exists
- user roles are not modeled

### Auth-related file summary
- AuthContext.js
  - Purpose: client auth state, login/register/logout, token persistence
  - Execution flow: mount -> check auth -> manage user
  - Security implications: token handling and redirect logic; needs `Secure`/`HttpOnly`
- utils.js
  - Purpose: Axios instance and API wrapper
  - Execution flow: attaches token from cookie to every request
  - Security implications: reads token from JS-accessible cookie
- middleware.js
  - Purpose: route guard
  - Execution flow: executes before protected route render
  - Security implications: only checks cookie existence, not token validity

### How I would explain authentication in an interview
This app uses client-side auth state with a React `AuthProvider` and cookie persistence. Login/register requests go to a backend auth API, which returns a JWT-like token. The token gets stored as a normal cookie, which the middleware checks for protected pages and the Axios wrapper attaches to API calls. There is no refresh token flow in this repo; expiration and invalidation are handled by backend 401 responses and frontend redirect-to-login behavior.

### Probable interviewer questions and answers
- Q: Why is `SameSite=Lax` chosen?
  - A: It reduces CSRF risk for cross-site GETs while still allowing normal navigation.
- Q: Why is `HttpOnly` not set here?
  - A: It can't be set via JS, and existing code stores cookie client-side; this is a security gap.
- Q: What would you add to harden auth?
  - A: move token handling to backend `HttpOnly` cookie, add refresh tokens, validate token in middleware, add role checks.

---

## PHASE 5 — MIDDLEWARE ANALYSIS

### middleware.js
Purpose:
- guard protected paths
- redirect unauthenticated users to `/login`
- optionally redirect authenticated users away from login if already signed in

When it executes:
- on every request matching configured `matcher`
- before Next.js page render

Input:
- incoming request
- `request.cookies`

Output:
- `NextResponse.next()` if access allowed
- redirect to `/login` or `/dashboard`

Failure conditions:
- no token cookie
- protected route attempted without token

Security implications:
- route security depends on cookie presence only
- token may be stale or invalid but middleware still allows
- UI and API must still handle token rejection

Execution order:
```
Request
→ middleware.js
→ next route / page handler
→ page component
```

Interview explanation:
- "Middleware does gatekeeping based on authentication cookie before any protected route is rendered."

### Middleware chain diagram
```
Browser Request
→ src/middleware.js
   ├ if protected path and no token → redirect /login
   ├ if public login path and token → redirect /dashboard
   └ otherwise → allow
→ next app route/page
→ client component
```

---

## PHASE 6 — DATABASE ANALYSIS

This repository contains no database models or schema definitions. But we can infer expected data shape from API usage.

### Inferred collections/tables
- `users`
- `appointments`
- `medications`
- `reports`
- possibly `activity`
- possibly `sessions / tokens`
- maybe `chatbot_logs`

### Inferred fields

#### `users`
- `_id`
- `name`
- `email`
- `phone`
- `address`
- `profileImage`
- `createdAt`

#### `appointments`
- `_id`
- `doctorName`
- `specialty`
- `hospital`
- `appointmentDateTime`
- `notes`
- `status`

#### `medications`
- `_id`
- `name`
- `dosage`
- `frequency`
- `time`
- `prescribedBy`
- `startDate`
- `nextRefill`
- `notes`
- `status`
- `createdAt`

#### `reports`
- `_id`
- `reportType`
- `type`
- `description`
- `doctorName`
- `reportDate`
- `fileUrl`
- `createdAt`

### Relationships
- `users` 1-to-many `appointments`
- `users` 1-to-many `medications`
- `users` 1-to-many `reports`

### Constraints inferred
- appointment has `appointmentDateTime`
- medication has `status`
- report has `description` with `name:::notes` parsing logic

### Query patterns
- `/api/reports/my?page=&limit=`
- `/api/appointments`
- `/api/medications`
- `/api/medications/schedule`
- `/api/profile/summary`

### ER Diagram (text)
```
users
  ├─ appointments
  ├─ medications
  └─ reports
```

### Potential scaling issues
- if backend stores audit logs for every report or appointment, queries need indexes
- `reports` file download proxy can become bandwidth bottleneck
- AI analysis endpoint likely heavy and should be async/queued

---

## PHASE 7 — BUSINESS LOGIC ANALYSIS

Because this repo is frontend-focused, “service layer” lives in utils.js and page components.

### utils.js
Purpose:
- central Axios instance
- token attachment
- centralized endpoint helpers
- error / 401 redirect handling

Inputs:
- function parameters for each API call
- token cookie from browser

Outputs:
- response data resolved to UI
- extracted lists or objects

Dependencies:
- axios
- cookie helper

Business rules:
- treat data returns as expected shapes
- `getMedications` returns `res.data.medications || []`
- `getAppointments` returns `res.data.appointments || []`

Edge cases:
- backend may return direct arrays or objects (guarded by `Array.isArray`)
- `sendChatMessage` has no fallback if external API fails beyond generic error

Failure scenarios:
- failed network request → rejected promise
- 401 triggers redirect logic in Axios interceptor

Why logic exists here instead of controller:
- in frontend apps, this is the de facto service layer to encapsulate API calls separately from presentation logic
- it keeps page components clean and allows reuse

### Page-level business logic
page.jsx
- aggregates appointments/reports/medications
- computes `recentActivity`
- infers “new user” if all data sets empty

page.jsx
- filtering by upcoming/past
- reschedule and cancellation logic
- modal form handling

page.jsx
- medication schedule and active/past split
- refill & take actions

page.jsx
- upload flow
- PDF preview and summary analysis
- filters and search

page.jsx
- profile image Cloudinary upload
- password validation rules
- conditional profile and security update logic

---

## PHASE 8 — REQUEST FLOW ANALYSIS

### User Login
1. User visits `/login`
2. Login.jsx submits form
3. `AuthContext.login(email, password)`
4. Axios posts to `/api/auth/login`
5. Response returns `{ user, token }`
6. token cookie set
7. redirect to `/dashboard`

Files:
- page.jsx
- Login.jsx
- AuthContext.js
- utils.js

Possible failure:
- invalid credentials
- backend unreachable
- missing token from response

### User Registration
1. same login page toggles register
2. `AuthContext.register(...)`
3. POST `/api/auth/register`
4. token cookie set
5. redirect to `/dashboard`

### Dashboard Load
1. user arrives at `/dashboard`
2. page mounts and calls `fetchDashboard`
3. calls `getAppointments`, `getReports`, `getMedications`
4. sets UI state
5. renders cards and activity log

Files:
- page.jsx
- utils.js

### Profile Update
1. user opens `/profile/edit`
2. `loadProfile()` fetches `/api/profile`
3. user edits fields
4. save calls `updateProfile(form)` then optionally `updateUserSecurity`
5. redirect to `/profile`

Files:
- page.jsx
- utils.js

### Report View
1. user clicks view PDF
2. `reports/page.jsx` calls fetch `/api/reports/:id/pdf`
3. local route proxies to backend
4. response converted to blob
5. PDF iframe renders blob

Files:
- page.jsx
- route.js

---

## PHASE 9 — FRONTEND ANALYSIS

### Routing
- Next.js App Router
- public route: page.jsx, page.jsx, page.jsx
- protected route folder: `src/app/(protected)/...`
- route protection via middleware.js

### State management
- React local state (`useState`, `useEffect`, `useCallback`)
- auth context in `AuthProvider`
- no global state library
- page-level state for forms, modals, filters, loading

### Context
- `AuthContext` exposes:
  - `user`
  - `loading`
  - `login`
  - `googleLogin`
  - `logout`
  - `register`
  - `updateUser`

### Component hierarchy
- `RootLayout`
  - `AuthProvider`
  - public or protected page
- `ProtectedLayout`
  - `LoggedInNavbar`
  - page content
  - `AIChatbot`
- pages call shared components: `ContactModal`, `Skeleton`, `ReportCard`, `ActivityItem`

### API integration
- utils.js is the integration layer
- uses environment `NEXT_PUBLIC_API_URL` for backend
- `axios` instance uses `withCredentials: true`
- token is attached from cookie manually in `interceptors.request`

### Caching
- no caching layer present
- all data fetched on mount
- no SWR or React Query

### Forms / validation
- mostly HTML input validation and manual string checks
- password confirm logic in login and edit profile
- no schema validation library
- no central form management library

### Protected routes
- middleware.js enforces route guard
- user remains authenticated in `AuthContext` via `checkAuth()`
- if token absent, page redirect to `/login`

### Major components
#### LoggedInNavbar.jsx
- responsive nav
- mobile menu
- logout confirmation

#### `AIChatbot.jsx`
- floating chat widget
- sends messages to `/api/chatbot/chat`
- triggers UI refresh events

#### ContactModal.jsx
- contact form
- optional fallback to external `NEXT_PUBLIC_API_URL`
- local `/api/contact` fallback

#### Login.jsx
- handles login/register/forgot password
- integrates Google Identity Services

---

## PHASE 10 — SYSTEM DESIGN

### Current Architecture
- single Next.js frontend
- local API routes only for contact and PDF proxy
- external backend handles core account and data APIs
- Next app renders pages and provides auth guard

### Strengths
- modern Next.js app structure
- polished UI/UX
- auth abstraction via context
- good separation of protected/unprotected content
- centralized API wrapper
- design tokens and consistent styling

### Weaknesses
- backend dependency not in repo
- auth token stored insecurely
- middleware only checks cookie existence
- no refresh token strategy
- no API error handling consistency beyond 401 logging
- no centralized validation for forms

### Bottlenecks
- PDF proxy route on frontend
- client-side API call concurrency on dashboard
- chat API call in UI with no queue / backoff
- upload flow for large reports may cause UI blocking

### Scalability issues
- `axios` instance plus cookie auth on every request may become brittle for mobile
- no caching means repeated list queries on each page load
- as users grow, frontend will rely heavily on backend throughput

### Security risks
- token in JS cookie accessible to XSS
- missing `Secure`/`HttpOnly`
- social login flow depends on client-side Google token injection
- middleware.js can be spoofed if cookie exists but backend expired it

### Reliability concerns
- backend API contract gaps make app fragile
- front-end uses many external env variables
- if Cloudinary or Google Identity fail, profile and login flows break

### Performance issues
- no static optimization for authenticated pages
- many sync awaits in page loads
- large page bundles due to many UI components and icons

---

## PHASE 11 — INTERVIEW PREPARATION SECTION

### Tell me about this project

#### 30-second version
MedTracker is a Next.js health records dashboard that helps patients manage appointments, medications, reports, and profile data through a clean authenticated interface. It connects to backend APIs for auth and medical record storage and includes an AI assistant and PDF proxying path.

#### 1-minute version
This is a frontend-centric Next.js application for patient medical data management. It provides a public landing page, login/register screens, and an authenticated dashboard with modules for appointments, medications, reports, and profile management. It uses React context for authentication, a middleware guard for protected routes, and an Axios-based service layer to communicate with a backend API. The frontend also includes local API support for contact submissions and proxying secure report PDFs.

#### 3-minute version
MedTracker is built on Next.js and Tailwind CSS, with a focus on providing a unified patient portal. The app separates public and authenticated experiences using an `(protected)` route group in the app router and a middleware guard. Authentication state is handled in `AuthContext`, which performs login, Google login, register, logout, and profile refresh via `/api/auth/*`. Most data interactions are abstracted in utils.js, which wraps an Axios instance and attaches a token from a cookie. The dashboard aggregates appointments, medications, and reports, while the reports module supports upload, download, preview, and AI summary. There is a local contact endpoint plus a report PDF proxy route that forwards authenticated PDF requests to an external backend at `localhost:5000`.

#### 5-minute version
The codebase is a Next.js app with a public landing site and a protected clinical workspace. Root layout loads Google Identity scripts, fonts, analytics, and the `AuthProvider`. The protected workspace renders a `LoggedInNavbar`, page content, and an AI chatbot. Authentication is client-managed via React context, and a cookie-based token is used to gate protected routes in middleware. The frontend defines a clear contract for backend endpoints in utils.js, including auth, profile, appointments, medications, reports, and chatbot. While the actual backend routes are absent from the repo, the frontend is wired to an external API via `NEXT_PUBLIC_API_URL`. Report preview is handled by route.js, which proxies authenticated requests to the external backend. The app is styled with Tailwind, optimized for responsive dashboards and forms, and supports image uploads to Cloudinary in the profile editor. The main technical risks are frontend token handling, lack of backend auth route implementations in the repo, and incomplete refresh/session handling.

---

## Most Likely Interview Questions

I’m providing 50 precise questions with ideal senior answers and follow-ups.

1. Q: What is the role of `AuthContext`?
   - Ideal: central auth state and login/register/logout actions
   - Follow-up: How does it persist authentication?
   - Senior: explains token cookie, `checkAuth`, and redirect behavior

2. Q: Why use middleware for route protection?
   - Ideal: to prevent unauthenticated render before client load
   - Follow-up: What are its limitations here?
   - Senior: notes cookie presence only, no token validation

3. Q: How does PDF proxying work?
   - Ideal: local route forwards request to backend and returns bytes
   - Follow-up: why proxy instead of direct backend call?
   - Senior: explains authentication cookie forwarding and same-origin convenience

4. Q: Describe the data flow for appointments.
   - Ideal: page calls `getAppointments` → backend → set state → render
   - Follow-up: how are upcoming/past separated?
   - Senior: notes date comparison and status filter

5. Q: What is utils.js for?
   - Ideal: service layer and axios wrapper
   - Follow-up: why centralize API calls?
   - Senior: reasons: reuse, interceptors, consistent response handling

6. Q: How does the login form handle Google login?
   - Ideal: Google Identity Services callback posts `credential` to backend
   - Follow-up: what does backend need to do?
   - Senior: validate JWT, map user, issue token

7. Q: What are the auth security gaps?
   - Ideal: normal JS cookie, missing `HttpOnly`, missing refresh token
   - Follow-up: how would you fix them?
   - Senior: use backend-set `HttpOnly` cookie, refresh token endpoints, token validation middleware

8. Q: Why is the backend not in this repo?
   - Ideal: frontend client with external backend contract
   - Follow-up: how does that shape testing?
   - Senior: mock contracts, integration tests, API stubs

9. Q: How does the middleware.js route matcher work?
   - Ideal: matches protected routes and login route
   - Follow-up: does it protect `/profile/edit`?
   - Senior: yes because it matches `/profile/:path*`

10. Q: What would happen if the `token` cookie exists but is expired?
    - Ideal: middleware still allows route, backend may return 401
    - Follow-up: how is that handled?
    - Senior: Axios interceptor redirects to login

11. Q: How are reports uploaded?
    - Ideal: form builds `FormData` and POSTs to `/api/reports/upload`
    - Follow-up: what does the description field contain?
    - Senior: concatenates `name:::notes` so UI can split title/summary

12. Q: Why is (protected) wrapped in a separate layout?
    - Ideal: share navbar/chatbot and loading guard
    - Follow-up: what advantage does this provide?
    - Senior: isolates auth UI and prevents duplication

13. Q: How does the health summary work?
    - Ideal: fetch from `/api/profile/summary`
    - Follow-up: what should backend compute?
    - Senior: aggregated counts and wellness score from user data

14. Q: Where is state reset handled after logout?
    - Ideal: AuthContext clears user and cookie then redirects
    - Follow-up: what about page cache?
    - Senior: browser reload via redirect ensures state flush

15. Q: How does `getCookie()` work in utils.js?
    - Ideal: reads document cookie string and extracts token
    - Follow-up: what if `document` is undefined?
    - Senior: helper returns null in server environment

16. Q: What is the `AIChatbot` event communication pattern?
    - Ideal: dispatches custom DOM events on state actions
    - Follow-up: is this good design?
    - Senior: it's pragmatic; can evolve to context or event bus

17. Q: What is the design choice behind `SameSite=Lax`?
    - Ideal: allow first-party navigation while reducing some CSRF
    - Follow-up: would you use `Strict`?
    - Senior: `Lax` is better for login flows that may use cross-site redirects

18. Q: How does the password reset page work?
    - Ideal: PUTs new password to external backend endpoint
    - Follow-up: what does it require?
    - Senior: token from URL and backend password reset flow

19. Q: What is the role of `AuthProvider` loading state?
    - Ideal: prevent flash of protected UI until auth check completes
    - Follow-up: what if auth check fails?
    - Senior: sets `user` null and `loading` false; UI can redirect or render accordingly

20. Q: What are the tech tradeoffs of using Tailwind here?
    - Ideal: fast styling, no separate CSS modules
    - Follow-up: any downsides?
    - Senior: class verbosity, but good for rapid UI.

21. Q: Why use `useCallback` for auth functions?
    - Ideal: avoid unnecessary re-renders
    - Follow-up: is it necessary here?
    - Senior: possibly not essential, but acceptable.

22. Q: How would you implement profile photo upload securely?
    - Ideal: signed Cloudinary upload preset and backend validation
    - Follow-up: what risks exist?
    - Senior: avoid client-side preset leaks and validate image types

23. Q: Why does `reports/page.jsx` use `createPortal`?
    - Ideal: render modal outside DOM tree
    - Follow-up: why is that useful?
    - Senior: avoids clipping and stacking context problems

24. Q: How does the app handle search/filter on reports?
    - Ideal: client-side filtering by category/search query
    - Follow-up: what if dataset is large?
    - Senior: move to server-side search or pagination

25. Q: How are appointment reschedules handled?
    - Ideal: open modal, apply new date/time, call reschedule endpoint
    - Follow-up: what about validation?
    - Senior: date/time required, but should also validate availability on backend

26. Q: Why is there a local `contact` endpoint?
    - Ideal: provide local fallback in frontend-only repo
    - Follow-up: what else should it do?
    - Senior: send email or persist to DB

27. Q: What does `withCredentials: true` do in Axios?
    - Ideal: include cookies on cross-site requests
    - Follow-up: is it necessary with bearer token?
    - Senior: likely yes when backend is on separate origin and uses cookies

28. Q: Why does Login.jsx poll for Google script readiness?
    - Ideal: `window.google` may not be available immediately
    - Follow-up: any better approach?
    - Senior: use proper script onload callback instead of interval

29. Q: What is the impact of `experimental.esmExternals: "loose"`?
    - Ideal: better compatibility with ESM/require packages
    - Follow-up: any consequences?
    - Senior: may affect build determinism but improves module loading

30. Q: How is the dashboard built for new users?
    - Ideal: if no appointments/reports/medications, UI shows new user copy
    - Follow-up: how is `isNewUser` determined?
    - Senior: based on empty arrays

31. Q: How do you handle loading states in this app?
    - Ideal: page-level `loading` state and skeleton or spinner UI
    - Follow-up: any gaps?
    - Senior: some pages lack granular loading for actions

32. Q: Why use `window.location.href` instead of `router.push` after login?
    - Ideal: force full page load and cookie persistence
    - Follow-up: is that ideal?
    - Senior: not ideal; router navigation would be cleaner if token state is already synced

33. Q: What is the Chatbot `action` feature?
    - Ideal: backend can return action directives like `refresh_appointments`
    - Follow-up: how is it implemented?
    - Senior: frontend dispatches DOM events to refresh modules

34. Q: Does the repo support server-side rendering for protected pages?
    - Ideal: no, pages are client components
    - Follow-up: what does that mean?
    - Senior: content loads client-side after auth check

35. Q: Why does `AuthProvider` use `window.location.href` for redirect?
    - Ideal: ensure browser reload.
    - Follow-up: can it be improved?
    - Senior: use `router.push` or context-level route update to avoid full reload.

36. Q: How would you add offline support?
    - Ideal: service worker, caching strategy
    - Follow-up: where would you implement it?
    - Senior: use Next.js runtime or PWA plugin

37. Q: What is the `ContactModal` fallback behavior?
    - Ideal: tries external API first, then local `/api/contact`
    - Follow-up: why both?
    - Senior: robust fallback if external endpoint isn't available

38. Q: How does the app keep the navbar state responsive?
    - Ideal: `useState` toggles mobile menu and scroll state
    - Follow-up: does it handle route transitions?
    - Senior: yes, via `usePathname`

39. Q: What does `getProfile` do?
    - Ideal: GET `/api/profile`
    - Follow-up: how is profile edit saved?
    - Senior: PUT `/api/profile`, then optional security update endpoint

40. Q: How are medication schedules represented?
    - Ideal: schedule list from `/api/medications/schedule`
    - Follow-up: what does `taken` signify?
    - Senior: boolean marking dose completion

41. Q: What is the `report.description` parsing logic?
    - Ideal: split on `:::` to separate title and details
    - Follow-up: why is that approach brittle?
    - Senior: because it embeds structured data in a string; should use explicit fields

42. Q: Why is `env.NEXT_PUBLIC_API_URL` set in next config?
    - Ideal: provide a default for frontend to target backend
    - Follow-up: what happens in Vercel?
    - Senior: environment can override production backend URL

43. Q: How is `AuthContext` invoked in root layout?
    - Ideal: `AuthProvider` wraps `children` in layout.jsx
    - Follow-up: what does that give you?
    - Senior: app-wide auth access and state sharing

44. Q: How do you debug missing API routes?
    - Ideal: search for `/api/` usage and compare to route files
    - Follow-up: what did you discover?
    - Senior: only contact/pdf proxy routes exist locally; other routes are external contract

45. Q: How would you test this app?
    - Ideal: unit tests for components and integration tests for API wrapper
    - Follow-up: what tools would you use?
    - Senior: Jest + React Testing Library + MSW for backend mocks

46. Q: What is the `useEffect` in dashboard doing?
    - Ideal: fetching data and computing activity feed
    - Follow-up: how does it handle dependencies?
    - Senior: empty dependency array, runs once

47. Q: What is the `Loader2` component used for?
    - Ideal: spinner icon for loading placeholders
    - Follow-up: where is it used?
    - Senior: across pages like dashboard, appointments, medications

48. Q: Why is `window.dispatchEvent` used in chatbot?
    - Ideal: emit cross-component refresh events without global state
    - Follow-up: is this best practice?
    - Senior: acceptable for small apps but should migrate to context or event bus for scale

49. Q: How does the reports module degrade if PDF preview fails?
    - Ideal: it shows a fallback message and offers direct download
    - Follow-up: why is this important?
    - Senior: ensures usability even if preview format is unsupported

50. Q: What is the responsibility of next.config.mjs here?
    - Ideal: set build rules, env fallback, image domains, TypeScript/Eslint ignore
    - Follow-up: is ignoring build errors safe?
    - Senior: it’s useful for rapid dev but not recommended for production

---

## PHASE 12 — SYSTEM DESIGN UPGRADE DISCUSSION

### Growth: 100 → 10,000 → 100,000 → 1M users

#### What breaks first?
- auth token handling becomes insecure and fragile
- backend API endpoints behind a single origin become bottlenecks
- client fetch patterns lead to excessive repeated loads
- PDF proxy route saturates frontend server

#### How to scale
- move auth state to backend-managed `HttpOnly` cookies
- add refresh token endpoint
- implement server-side session validation in middleware
- service split: frontend app + separate API backend + file storage service
- use CDN for static assets and reports

#### Caching strategy
- page-level caching for static assets
- memoized report lists
- server-side caching for common profile summary queries
- cache backend responses in edge/server where appropriate

#### Database scaling
- add indexes on `userId`, `createdAt`, `appointmentDateTime`
- use read replicas for reporting APIs
- sharding by user
- use object storage for report PDFs

#### Horizontal scaling
- deploy frontend behind CDN / load balancer
- scale API servers horizontally
- isolate expensive AI summary endpoint in separate worker service

#### Load balancing
- front door routing by path
- backend API LB with sticky session only if needed
- separate static and dynamic routing

#### Queue systems
- queue report analysis requests
- queue email/contact notifications
- asynchronous appointment availability processing

#### Microservice opportunities
- auth service
- profile service
- appointments service
- medications service
- reports service
- chatbot/AI service

#### CDN opportunities
- host static Next assets
- cache report PDF files behind CDN
- cache frontend assets globally

#### Monitoring / observability
- add request tracing
- log auth failures
- monitor `middleware` redirects and 401 rates
- instrument chat and upload latency
- use Sentry/Datadog and Vercel analytics

---

## PHASE 13 — CODE EXPLANATION CHEATSHEET

### layout.jsx
- What it does: root HTML layout, fonts, global CSS, auth provider
- Why it exists: app-wide wrapper and page meta
- How it works: renders `<AuthProvider>{children}</AuthProvider>`
- Interview explanation: "It bootstraps global app state and telemetry."

### AuthContext.js
- What it does: login/register/logout and current user tracking
- Why it exists: central auth logic
- How it works: uses axios API calls, cookie persistence, redirecting
- Interview explanation: "This is the frontend auth layer; the backend issues tokens."

### utils.js
- What it does: API client + helper methods
- Why it exists: encapsulate backend contract
- How it works: axios interceptors attach bearer token from cookie and handle errors
- Interview explanation: "Service layer for all communication with the backend."

### middleware.js
- What it does: route guard for authenticated content
- Why it exists: protect UI routes before render
- How it works: inspects request cookie, redirects on missing token
- Interview explanation: "An edge-level auth interceptor."

### `/src/app/(protected)/...`
- What it does: authenticated dashboard screens
- Why it exists: isolate logged-in experience
- How it works: pages are client components using `AuthContext`
- Interview explanation: "These are the actual patient workflows."

### Login.jsx
- What it does: login/register/reset UI
- Why it exists: authentication UX
- How it works: form state and API calls; Google Identity integration
- Interview explanation: "User entrypoint for credential and federated auth."

### route.js
- What it does: contact form backend stub
- Why it exists: local fallback route
- How it works: validates fields and returns JSON
- Interview explanation: "Simple server endpoint for support messages."

### route.js
- What it does: PDF proxy
- Why it exists: allow authenticated report downloads through frontend domain
- How it works: forwards auth cookie and response bytes from backend
- Interview explanation: "It shields the frontend from direct backend PDF fetching."

---

## PHASE 14 — FINAL OUTPUT SUMMARY

### Architecture Documentation
- App is a Next.js client-driven health dashboard
- Protected content under `(protected)` route
- Auth via React context + middleware
- Backend contract external, only local contact/PDF proxy routes exist

### API Documentation
- Local endpoints: `/api/contact`, `/api/reports/[id]/pdf`
- External assumed endpoints documented in a contract table
- Auth and data APIs expected but absent in repo

### Authentication Documentation
- Cookie-based token
- `AuthContext` handles login/register/logout
- Middleware guards protected pages
- Security gap: JS-readable cookies and no refresh tokens

### Middleware Documentation
- Protects `/dashboard`, `/appointments`, `/medications`, `/reports`, `/profile`
- Redirects public login pages if already authenticated
- Executes before page render

### Database Documentation
- No DB models in repo
- Inferred schema for users, appointments, medications, reports
- Relationships: user-centric
- Optimization note: indexes on userId and createdAt

### System Design Documentation
- Single frontend app with external backend dependency
- Strengths: UX, modularity, modern stack
- Weaknesses: auth security, missing backend code, no caching
- Growth path: secure auth, backend microservices, CDN, queues

### Interview Questions & Answers
- 50+ senior-level interview prompts with ideal answers and follow-up directions
- covers auth, routing, architecture, scaling, security, UX, and backend contract

### 30-Minute Revision Notes
- Focus on auth flow, route protection, API service design, external backend contract, and middleware limitations
- Understand that actual backend is not included, only frontend contract and local proxies
- Be ready to explain how you'd harden auth and scale the system

---

## Key takeaway
This codebase is a polished frontend application wired to an external medical backend. The strongest architectural decisions are the route separation, auth context, and API wrapper. The main risk is that the repo does not contain the backend implementation for the majority of auth/data APIs, so the frontend must be explained as a contract-bound client rather than a full-stack system.