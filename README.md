# SPIN-OFF Management Platform

Premium cyberpunk gaming lounge platform for customer bookings and admin operations.

## What Is Included

- Customer-facing landing page with instant booking engine.
- Admin login with NextAuth credentials provider, JWT sessions, secure cookies, and protected admin routes.
- Role model for `SUPER_ADMIN`, `MANAGER`, and `STAFF`.
- PostgreSQL schema with Prisma for users, bookings, pool tables, PS5 stations, sessions, invoices, customers, tournaments, inventory, gallery, contacts, notifications, and audit logs.
- Real-time-ready availability and session control APIs.
- Timer lifecycle: start, pause, resume, end.
- Automatic invoice generation when a session ends.
- Admin command center with revenue, active sessions, booking, customer, inventory, and tournament views.
- Notification queue for WhatsApp, SMS, and email providers.
- Cloudinary, Resend, Twilio, WhatsApp Business API, Google Maps, and Razorpay environment placeholders.

## Setup

1. Install dependencies:

```bash
npm install
```

2. Copy environment template:

```bash
cp .env.example .env
```

3. Set `DATABASE_URL`, `NEXTAUTH_SECRET`, and admin credentials in `.env`.

4. Create and seed the database:

```bash
npm run prisma:migrate
npm run seed
```

5. Start the app:

```bash
npm run dev
```

Customer site:

```text
http://localhost:3000
```

Admin login:

```text
http://localhost:3000/admin/login
```

Default seed values are controlled by:

```text
ADMIN_EMAIL
ADMIN_PASSWORD
```

## API Surface

- `POST /api/bookings` creates customer bookings and prevents double booking.
- `GET /api/availability` returns table and PS5 availability.
- `POST /api/sessions/start` starts a pool or PS5 session.
- `POST /api/sessions/pause` pauses a live session.
- `POST /api/sessions/resume` resumes a paused session.
- `POST /api/sessions/end` ends a session and generates an invoice.
- `GET /api/invoices` lists invoices.
- `GET /api/customers` searches customers.
- `GET|POST /api/inventory` manages inventory.
- `PATCH|DELETE /api/inventory/:id` updates or disables inventory.
- `GET|POST /api/tournaments` manages tournaments.
- `POST /api/tournaments/:id/players` adds tournament players.
- `POST /api/tournaments/:id/brackets` generates first-round brackets.
- `GET|POST /api/gallery` stores Cloudinary gallery photo records.
- `GET|POST /api/contacts` stores contact messages.
- `GET|POST /api/notifications` queues notifications.

## Production Notes

- Replace notification queue stubs with live send workers for Resend, Twilio, and WhatsApp Business API.
- Add Razorpay order creation and webhook verification before collecting payments.
- Configure Cloudinary signed upload presets for gallery management.
- Add rate limiting middleware backed by Redis/Upstash for login and booking endpoints.
- Add CSRF protection to non-NextAuth mutating routes if they are called by browser forms across origins.
- Use Vercel environment variables and a managed PostgreSQL provider for deployment.
