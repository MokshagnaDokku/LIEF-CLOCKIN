**Project: Lief — Geo-fenced Clock-In (Next.js · Auth0 · Prisma)**

Short project summary (1 line)
Built a geo-fenced clock-in/clock-out system for care workers that enforces perimeter-based time tracking and provides managers with live rollcalls and simple analytics.

**Role**

Full-stack developer — architected, implemented and deployed the core application (authentication, geofence logic, DB models, manager UI, and dashboards).

**Key responsibilities & technical contributions**

- Designed and implemented secure authentication with Auth0 (Google + email),             integrating Auth0 Next.js SDK for server/client session handling.

- Modeled backend data with Prisma (User, Location, Shift) and implemented DB access      patterns for both dev (SQLite) and production (Postgres) environments.

- Built Clock-In/Clock-Out flow:

  Client: captured browser GPS and submitted to backend via REST endpoints.

  Server: validated location using the Haversine formula; rejected out-of-perimeter       clock attempts.

- Implemented API routes for shift lifecycle (clock-in, clock-out) and manager queries    (current clocked-in staff, historical shifts).

- Created Manager UI using Ant Design: location management (lat/lng/radius), live table   of clocked-in staff, and administrative controls.

- Implemented dashboard visualizations (avg hours/day, people per day, hours per staff)   using Chart.js (react-chartjs-2) for quick operational insights.

- Set up project for local development and CI/CD friendly deployment (Vercel              recommended); documented env vars, Prisma migrations, and run steps in a clear README.

- Encapsulated application state with a lightweight React Context to simplify UI flows    (selected location, current user).

**Achievements / impact**

- Enforced reliable, auditable attendance by validating every clock event server-side against manager-defined geofences.

- Reduced potential for fraudulent or accidental clock-ins by preventing out-of-radius submissions.

- Delivered manager-facing real-time visibility into who is on site plus concise metrics to support scheduling and payroll decisions.

- Produced a production-ready codebase with clear setup instructions enabling fast deployment to Vercel and easy handoff.

**Tech stack & tools**

- Frontend: Next.js, React, Ant Design

- Auth: Auth0 (Next.js SDK)

- Backend / DB: Node.js API routes, Prisma ORM, SQLite (dev) / PostgreSQL (prod)

- Geo: Haversine distance calculation (server-side validation)

- Charts: Chart.js (react-chartjs-2)

- Dev / Deploy: Vercel, Git, npm

**Notable implementation details** (short bullets you can paste into a resume)

- Implemented server-side Haversine geofence check to validate clock-ins against manager-defined perimeters.

- Designed Prisma schema and API endpoints to maintain audit trail (clockInAt/clockOutAt + coordinates + notes).

- Built manager dashboard (live list + analytical charts) to support operations and reporting.

- Integrated Auth0 to secure routes and auto-provision users in the application database.

**One-line resume / GitHub blurb** (pick one)

- Resume line: Built “Lief”, a Next.js + Auth0 geo-fenced clock-in system with Prisma-backed audit trails and a manager dashboard for live on-site staff visibility.

- GitHub short blurb: Geo-fenced clock-in app (Next.js, Auth0, Prisma) — server-side Haversine validation, manager perimeter controls, and dashboard analytics.

**Ready-to-paste bullet list** (for your CV / GitHub profile)

- Full-stack developer — Lief: geo-fenced clock-in system for care staff. Tech: Next.js, Auth0, Prisma, Chart.js.

- Implemented secure Auth0 authentication and session handling; auto-synced Auth0 users with application DB.

- Built server-side perimeter validation using the Haversine formula to prevent out-of-area clock-ins.

- Modeled and implemented Shift/Location/User schema with Prisma; supported dev and prod DBs and migrations.

- Developed manager UI (Ant Design) — create/edit locations, live clocked-in roster, and daily/weekly analytics charts.

- Documented full local setup and deployment steps for easy handoff and Vercel deployment.
