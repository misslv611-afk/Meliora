# MELIORA — AI Laboratory booking

MELIORA is a responsive Next.js app built from the original Figma prototype. The original Figma file is not modified. The app uses Figma Make’s managed Payload backend for accounts, workstations, projects, reservations, waiting requests, and reports.

## Run the Next.js app

The Next.js application is self-contained in `meliora-development/`. The repository root is the original Vite app and uses its own `package.json` and npm lockfile.

1. Clone the feature branch and enter the Next.js folder:
   ```sh
   git clone --branch feature/meliora-figma-to-code https://github.com/misslv611-afk/Meliora.git
   cd Meliora/meliora-development
   ```
2. Use Node.js 24.22.3 and pnpm 10.34.3, as specified in `.mise.toml`. Install dependencies with:
   ```sh
   pnpm install --frozen-lockfile
   ```
3. Run in a Figma Make project with its managed Payload backend connected. Make injects the required runtime configuration and credentials. A clone and `.env.example` alone do not provision a backend or enable a standalone self-hosted deployment. Do not copy platform-owned credentials into the repository.
4. Make starts the preview automatically through the repository lifecycle scripts. In a Make-configured shell where no preview server is running, start the app with `pnpm dev`. The default port is 3000; Make sets `PORT` for its preview.
5. Open `/` for the homepage, `/student/overview` for the student portal, `/staff/sign-in` for operators, or `/admin` for the separate Figma-managed CMS.
6. From `meliora-development/`, run `pnpm exec tsc --noEmit` for TypeScript and `NODE_ENV=production pnpm build` for the production build in the managed environment. Use `figma make verify-deploy` in Make to validate the deployment artifacts.

The homepage and all student and staff page shells are prerendered. The browser fetches current records from `/api/meliora/*` on demand. Booking, inventory, and report changes do not require republishing. The repository contains the database schema and starter inventory, not a copy of the live database or user accounts.

## Accounts and starter inventory

- Students can sign up in the student portal with their name, USN, email, and a password of at least 12 characters. The profile preview before sign-in is tab-local, not an account. This build does not verify enrollment or email ownership.
- Before staff testing, a trusted CMS editor should create an entry in **Users** with role **operator** and a securely exchanged password. There is no default operator login. Use that account at `/staff/sign-in`; it does not grant CMS access. Figma SSO is used separately for `/admin`.
- The connected backend already has PC-01 and PC-02. For a fresh backend only, confirm these codes are absent, then run `pnpm exec payload createDocuments --input @docs/seed-workstations.json` in the managed environment. These starter workstations illustrate the flow; replace their specifications and availability with real lab information.

## Booking and access

1. A signed-in student creates or selects a project, picks a PC and time, then submits a booking request. The request holds that PC slot while pending. Booking times are displayed in India Standard Time.
2. An operator approves or rejects the request in **Booking Requests**. Until approval, the student sees **Pending** and cannot download a QR pass. Rejection and eligible cancellation release the slot.
3. Once confirmed, the student can open or download the PNG pass in **My Bookings**. Staff can verify a QR from **QR Verification**, then check the student in from **Booking Management**. Camera scanning requires the browser’s native QR detector, camera permission, and a secure context. Pasting the full scanned value works without camera support. Neither verifying nor viewing a QR unlocks a physical PC.
4. Students can join or leave a waiting list for a preferred time. Position is calculated for that workstation and start time by project deadline, then joining time. Staff may offer the slot after it becomes available. An offer is not a reservation or a notification by email; students check their queue and submit a booking separately.
5. Students can submit and follow up on reports. Operators can review reports, change PC state, and mark active sessions complete. PC records are kept for historical bookings; set a PC offline instead of deleting it.

## Known limits

- The main student and operator journeys and several Figma overlays are implemented. The homepage is a responsive adaptation of Concept B. Full frame-by-frame visual parity and every prototype-only overlay or branch have not been verified.
- Student Management lists students represented in bookings; it is not a complete student-account administration tool. There is no automated password reset, email notification, or physical PC access integration.
- Scheduling uses four starts and constrained lengths rather than arbitrary start times. The existing unique PC/date/start key prevents duplicate holds; the allowed durations are bounded so distinct start windows do not overlap.
- Before a live rollout, test operator provisioning, approvals and rejections, PNG download, camera scanning on the target devices, and check-in and completion inside the configured time windows. Tune inventory, booking hours, and operational policies for the actual lab.
