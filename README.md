# Ticketing System

An internal ticketing system: submit a ticket, track its status, and route it through a PIC (person-in-charge) for approval and completion. Admins configure the workflow from a Maintain page.

## Stack

- [Next.js](https://nextjs.org) (App Router) + TypeScript + Tailwind CSS
- [Prisma](https://www.prisma.io) + SQLite (local dev database)
- Custom email/password auth (bcrypt password hashing, signed JWT session cookie)

## Getting Started

```bash
git clone https://github.com/pangthengkenn210200-cpu/ticketing-system.git
cd ticketing-system
npm install
npx prisma migrate dev
npx prisma db seed
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Seeded accounts

The seed script creates these accounts, all with password `Password123`:

| Email                       | Role      |
| ---------------------------- | --------- |
| admin@company.com            | ADMIN     |
| it.pic@company.com           | PIC       |
| facilities.pic@company.com   | PIC       |
| requester@company.com        | REQUESTER |

New users can also sign up directly at `/signup` (they start as REQUESTER; an admin can promote them from the Maintain page).

## How it works

- **Requesters** submit tickets under a category (e.g. IT Support, Facilities). Each category has a default PIC, so new tickets are automatically routed.
- **PICs** review tickets assigned to them and move them through the workflow: `New → In Review → Approved/Rejected → Completed`.
- **Admins** use the `/admin` Maintain page to manage categories, category-to-PIC routing, user roles, and can reassign the PIC on any individual ticket.

To get a local copy running:

```bash
git clone https://github.com/pangthengkenn210200-cpu/ticketing-system.git
cd ticketing-system
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Open a pull request
