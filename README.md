# Booking King - B2B Hotel Manager

A comprehensive B2B hotel booking platform that connects travel agents with hoteliers, enabling seamless contract management, real-time availability, and automated voucher generation.

## Tech Stack

### Backend
- **Runtime:** Node.js with Express.js
- **Database:** PostgreSQL with Knex.js (query builder & migrations)
- **Auth:** JWT with OTP verification
- **File Uploads:** Multer

### Frontend
- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS
- **UI Components:** shadcn/ui
- **HTTP Client:** Axios
- **State:** React hooks

### Infrastructure
- **Containerization:** Docker & Docker Compose
- **Database:** PostgreSQL 15

## Getting Started

### Prerequisites
- Docker & Docker Compose
- Node.js 18+ (for local development)

### Quick Start (Docker)

```bash
# Clone the repository
git clone <repo-url>
cd booking-king-b2b

# Start all services
docker-compose up -d

# Access the app
# Frontend: http://localhost:3000
# Backend API: http://localhost:5000/api
```

### Local Development

```bash
# Backend
cd backend
cp .env.example .env
npm install
npm run dev

# Frontend (in another terminal)
cd frontend
npm install
npm run dev
```

## API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register new user |
| POST | /api/auth/login | Login |
| POST | /api/auth/verify-otp | Verify OTP |
| POST | /api/auth/resend-otp | Resend OTP |

### Hotels
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/hotels/search | Search hotels |
| GET | /api/hotels/:id | Get hotel details |
| POST | /api/hotels | Create hotel (hotelier) |
| PUT | /api/hotels/:id | Update hotel |

### Bookings
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/bookings | Create booking |
| GET | /api/bookings | List bookings |
| GET | /api/bookings/:id | Get booking details |
| POST | /api/bookings/:id/cancel | Cancel booking |

### Wallet
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/wallet/balance | Get balance |
| POST | /api/wallet/recharge | Recharge wallet |
| GET | /api/wallet/transactions | Transaction history |

### Admin
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/admin/agents | List agents |
| POST | /api/admin/agents/:id/approve | Approve agent |
| POST | /api/admin/agents/:id/reject | Reject agent |
| GET | /api/admin/hoteliers | List hoteliers |
| GET | /api/admin/dashboard | Dashboard stats |

### Contracts
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/contracts | Create contract |
| GET | /api/contracts | List contracts |
| PUT | /api/contracts/:id | Update contract |

### Vouchers
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/vouchers/:bookingId | Get voucher |
| GET | /api/vouchers/:id/download | Download PDF |

## Project Structure

```
booking-king-b2b/
├── backend/
│   ├── src/
│   │   ├── config/         # DB and app configuration
│   │   ├── controllers/    # Route handlers
│   │   ├── database/       # Migrations & seeds
│   │   ├── middleware/     # Auth, validation
│   │   ├── models/         # Data models
│   │   ├── routes/         # Express routes
│   │   ├── services/       # Business logic
│   │   ├── utils/          # Helpers
│   │   ├── validators/     # Input validation
│   │   └── server.js       # Entry point
│   ├── uploads/            # File uploads
│   ├── Dockerfile
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── app/            # Next.js App Router pages
│   │   │   ├── (auth)/     # Login, Register, OTP
│   │   │   └── (dashboard)/ # Admin, Agent, Hotelier
│   │   ├── components/     # Shared UI components
│   │   ├── lib/            # API client, utilities
│   │   └── types/          # TypeScript types
│   ├── Dockerfile
│   └── package.json
├── docker-compose.yml
└── README.md
```

## User Roles

- **Admin:** Platform management, user approvals, reports
- **Agent:** Hotel search, booking, wallet management
- **Hotelier:** Room/contract management, booking fulfillment

## Environment Variables

See `backend/.env.example` for required backend configuration.

Key variables:
- `DATABASE_URL` - PostgreSQL connection string
- `JWT_SECRET` - Secret for token signing
- `PORT` - Backend server port (default: 5000)
- `NEXT_PUBLIC_API_URL` - Frontend API base URL

## License

MIT
