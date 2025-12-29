# Smart Rewards & Wallet Backend

A robust backend for managing user wallets, currency transactions, and voucher redemptions. Built with Node.js, Express, and MongoDB.

## Architecture Diagram

The following is the hand-drawn component-based architecture diagram
showing controllers, services, wallet flow, and reward redemption logic.

![Architecture Diagram](docs/architecture-diagram.png)


## Features

- **User Authentication**: Secure signup/login with JWT and bcrypt.
- **Wallet System**: Atomic-like transactional integrity for adding and redeeming funds.
- **Rewards**: Voucher redemption system linked to wallet balance.
- **Security**: Basic Input validation, hashed passwords, and environment secret management.
- **Error Handling**: Global Error Handler (`error.middleware.js`) for meaningful API errors.
- **Observability**: Custom Request Logger (`logger.js`) recording timestamp, method, URL, and response time.
- **Performance**: Optimized MongoDB indexing on critical fields.

---

## Installation & Setup

1.  **Clone the Repository**

    ```bash
    git clone <repository_url>
    cd smart-rewards-wallet-backend
    ```

2.  **Install Dependencies**

    ```bash
    npm install
    ```

3.  **Configure Environment**

    - Create a `.env` file in the **root** directory (copy from `.env.example`).
    - Add your MongoDB connection string and secrets.

    ```env
    PORT=5000
    DATABASE_URL=mongodb+srv://... (Your MongoDB URI)
    JWT_SECRET=supersecretkey
    ```

4.  **Run the Application**

    ```bash
    npm run dev
    ```

    Server will start at `http://localhost:5000`.

5.  **Verify Indexes** (Optional)
    To verify MongoDB indexes are correctly created:
    ```bash
    node scripts/verify-indexes.js
    ```

---

## API Documentation

### Authentication

- `POST /api/auth/signup`: Register new user.
- `POST /api/auth/login`: Login and get JWT.

### Wallet

- `GET /api/wallet`: Get balance and transaction history (Auth required).
- `POST /api/wallet/add-money`: Add funds (Auth required).
- `POST /api/wallet/redeem`: Deduct funds (Auth required).

### Rewards

- `POST /api/rewards/redeem/:voucherId`: Redeem a voucher using its code (e.g., `AMZN200`).

_(See `smart_rewards_postman_collection.json` for full examples)_

---

## Design Document

### 1. Folder Structure Selection

I chose a **Layered Architecture** (MVC-based) to ensure separation of concerns and scalability:

- **`src/controllers`**: Handles HTTP requests, validation, and sending responses. It acts as the entry point.
- **`src/services`**: Contains the core business logic (e.g., calculating balance, processing redemption). This keeps controllers clean and makes logic reusable.
- **`src/models`**: Mongoose schemas defining the data structure.
- **`src/routes`**: Decoupled routing definitions.
- **`src/middlewares`**: Cross-cutting concerns like Auth and Error handling.
- **`src/utils`**: Helper functions (Logger, ApiError class).

### 2. Wallet Atomicity & Race Conditions

To prevent race conditions (e.g., double spending), handling atomicity is crucial.

- **Current Implementation**: The current codebase uses `async/await` with Mongoose documents (`wallet.balance -= amount; await wallet.save()`).
- **Production Strategy**: For high-concurrency production (10M+ users), I would upgrade this to use **MongoDB Transactions** (`session.startTransaction()`) or **Optimistic Locking** (using the `__v` version key). This ensures that if two requests try to modify the balance simultaneously, one will fail/retry, maintaining data integrity.

### 3. Indexing Strategy

I implemented the following indexes to optimizing query performance:

- **`email` (Unique)** on `User`: Essential for fast login lookups and preventing duplicate accounts.
- **`userId`** on `Transaction` and `RedeemedReward`: These collections grow indefinitely. Indexing `userId` ensures that fetching a user's history (`GET /wallet`) remains an `O(log n)` operation rather than `O(n)` full collection scan, which would be disastrous at scale.
- **Trade-offs**: Indexes consume RAM and slow down writes (inserts/updates). However, for a wallet system, read performance (history) and consistency are worth the slight write overhead.

### 4. Scaling to 10 Million Users

- **Database**: Horizontal scaling (Sharding) of MongoDB based on `userId`. This distributes the massive data load across multiple servers.
- **Caching**: Implement **Redis** to cache user wallet balances. Reads hit Redis (extremely fast), and writes update DB + Invalidate Cache.
- **Compute**: Run the API behind a Load Balancer (e.g., Nginx, AWS ALB) with multiple Node.js instances (Cluster mode or Kubernetes replicas).

### 5. Riskiest Design Part

The **current lack of MongoDB Transactions (ACID)** in the `wallet.service.js` is the biggest risk. In a distributed environment with network lag, a "Lost Update" anomaly could occur if two requests read the same balance before writing. Upgrading to Mongoose Sessions/Transactions is the immediate next step for production readiness.

---

## Deliverables Checklist

-  **Source Code**: Full Node.js/Express implementation.
-  **README**: This file with setup and design doc.
-  **Postman Collection**: `smart_rewards_postman_collection.json` in root.
-  **.env.example**: Included in root.
-  **Index Exports**: `indexes-output.json` generating using `scripts/verify-indexes.js`.
