# EventHub - Event Management Platform

## Description
EventHub is a RESTful platform for creating and managing events with a registration system and real-time chat.

## Technologies Used
- **Node.js** v18+
- **Express** 4.x - Web Framework
- **PostgreSQL** - Relational Database
- **Sequelize** - ORM
- **JWT** - Stateless Authentication
- **Socket.io** - Real-time Communication
- **Bcrypt** - Password Hashing

## Project Architecture
The application follows a layered architecture with a clear separation of responsibilities, inspired by MVC (Model-View-Controller) principles but adapted for a RESTful API. This approach improves code maintainability, scalability, and testability.

```
EventHub/
│
├── backend/
│   ├── package-lock.json           # Auto-generated dependency tree
│   ├── package.json                # Project dependencies, scripts, metadata
│   ├── server.js                   # Application entry point (starts server)
│   │
│   ├── src/
│   │   ├── app.js                  # Express app setup and middleware loading
│   │
│   │   ├── config/                 # Configuration files (database, JWT, etc.)
│   │   │   ├── auth.js             # JWT and authentication configuration
│   │   │   └── database.js         # MongoDB connection logic
│   │
│   │   ├── controllers/            # Request handlers (business logic)
│   │   │   ├── adminController.js  # Admin functions (approve events, block users)
│   │   │   ├── authController.js   # Registration, login, JWT handling
│   │   │   ├── eventController.js  # CRUD operations for events
│   │   │   └── registrationController.js # User event registration logic
│   │
│   │   ├── middlewares/            # Reusable Express middlewares
│   │   │   ├── authMiddleware.js   # Verifies JWT tokens
│   │   │   ├── errorHandler.js     # Centralized error handling
│   │   │   ├── roleMiddleware.js   # Restricts access by user roles
│   │   │   └── validation.js       # Request body validation (Joi / express-validator)
│   │
│   │   ├── models/                 # Mongoose models (MongoDB schemas)
│   │   │   ├── Event.js            # Event schema
│   │   │   ├── Message.js          # Chat message schema
│   │   │   ├── Registration.js     # Event registration schema
│   │   │   └── User.js             # User schema (with roles)
│   │
│   │   ├── routes/                 # Defines API endpoints
│   │   │   ├── adminRoutes.js      # Routes accessible by admins
│   │   │   ├── authRoutes.js       # Routes for login/register/logout
│   │   │   ├── eventRoutes.js      # Routes for creating and browsing events
│   │   │   └── registrationRoutes.js # Routes for event participation
│   │
│   │   ├── services/               # Core reusable logic not tied to routes
│   │   │   ├── eventService.js     # Handles event-related DB operations
│   │   │   └── userService.js      # Handles user-related DB operations
│   │
│   │   ├── socket/                 # Real-time communication logic
│   │   │   └── socketHandler.js    # Socket.io setup for chat & notifications
│   │
│   │   └── utils/                  # Utility functions and helpers
│   │       ├── email.js            # Send confirmation or notification emails
│   │       ├── helpers.js          # Generic helper functions
│   │       └── jwt.js              # JWT generation and verification helpers
│   │
│   └── tests/                      # Unit and integration tests
│
└── frontend/                       # Placeholder for client-side app
│
├── .gitignore                      # Ignored files (node_modules, .env, etc.)
└── README.md                       # Documentation and setup guide

```

- **Routes**: Define API endpoints and route requests to the appropriate controllers.
- **Controllers**: Handle business logic, process requests, interact with services, and send responses to the client.
- **Services**: Contain complex application logic and orchestrate operations, interacting with models.
- **Models**: Define data structure and interact directly with the database via Sequelize.
- **Middlewares**: Functions executed before or after controllers to handle authentication, authorization, validation, and error management.
- **Utils**: Contains reusable utility and helper functions throughout the application.
- **Config**: Manages application configurations and environment variables.

## Implementation Choices

### 1. Relational Database (PostgreSQL)
I chose PostgreSQL for:
- Complex relationships between users, events, and registrations
- ACID compliance for data integrity
- Performance with optimized JOIN queries

### 2. JWT for Authentication
- Stateless: horizontal scalability
- No server-side sessions
- Tokens with expiry for security

### 3. Centralized Error Handling
- Custom middleware to catch all errors
- Distinction between operational and programming errors
- Consistent responses to the client

## 🗄️ Database setup (MySQL)

To create the database:
1. Open `backend/database/eventhub_schema.sql` in MySQL Workbench
2. Run the script
3. Make sure `.env` file contains:

```
JWT_SECRET=your-secret-key
```

## Installation
```bash
# Clone repository
git clone <url>
cd eventhub-backend

# Install dependencies
npm install

# Configure environment variables
cp .env.example .env
# Modify .env with your credentials

# Create database
createdb eventhub

# Run migrations
npm run migrate

# Start server
npm run dev
```

## Environment Variables
```
PORT=3000
NODE_ENV=development
DB_HOST=localhost
DB_NAME=eventhub
DB_USER=postgres
DB_PASSWORD=password
JWT_SECRET=your-secret-key
JWT_EXPIRES_IN=7d
```

## API Endpoints

### Authentication
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | /api/auth/register | User registration | No |
| POST | /api/auth/login | User login and JWT token generation | No |
| GET | /api/auth/me | Retrieve authenticated user data | Yes |

### Users
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | /api/users/:id | Retrieve data for a specific user | Yes |
| PUT | /api/users/:id | Update data for a specific user | Yes |
| DELETE | /api/users/:id | Delete a specific user | Yes |

### Events
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | /api/events | Create a new event | Yes |
| GET | /api/events | Retrieve all events (with optional filters) | No |
| GET | /api/events/:id | Retrieve details of a specific event | No |
| PUT | /api/events/:id | Update an existing event | Yes (creator only) |
| DELETE | /api/events/:id | Delete an existing event | Yes (creator only) |

### Registrations
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | /api/events/:id/register | Register for an event | Yes |
| DELETE | /api/events/:id/unregister | Unregister from an event | Yes |
| GET | /api/events/:id/attendees | Retrieve attendees for an event | Yes (creator only) |

### Chat (Socket.io)
| Event | Description | Auth |
|--------|-------------|------|
| connection | A user connects to the chat | Yes |
| joinRoom | A user joins an event chat | Yes |
| sendMessage | A user sends a message in a chat | Yes |
| receiveMessage | A user receives a message in a chat | Yes |
| disconnect | A user disconnects from the chat | N/A |

## Error Handling
The application implements a 4-level error handling system:
1. **Validation Errors**: Invalid input (400)
2. **Authentication Errors**: Missing/invalid token (401)
3. **Authorization Errors**: Insufficient permissions (403)
4. **Server Errors**: Internal errors (500)

## Tests
```bash
npm test
```

## Deployment

### Prerequisites
- An account on a hosting platform like Render, Railway, Heroku, Vercel, etc.
- Docker (optional, for containerized deployment)

### General Steps
1. **Database Configuration**: Ensure your hosting provider supports PostgreSQL and configure environment variables (`DB_HOST`, `DB_NAME`, `DB_USER`, `DB_PASSWORD`) accordingly.
2. **Environment Variables**: Upload all necessary environment variables (`PORT`, `NODE_ENV`, `JWT_SECRET`, `JWT_EXPIRES_IN`) to the hosting platform.
3. **Code Deployment**: Connect your Git repository to the hosting platform. Most platforms will automatically detect that it's a Node.js application and install dependencies.
4. **Run Migrations**: Configure a build command or a pre-deployment hook to run `npm run migrate` to apply database migrations.
5. **Start Server**: Ensure the server startup command is configured correctly (e.g., `npm start` or `node server.js`).
6. **Monitoring**: Check your application logs on the hosting platform to ensure everything is working correctly.

## Encountered Difficulties and Solutions
1. **Race condition in registrations**: Resolved with DB transactions
2. **Memory leak with Socket.io**: Implemented listener cleanup
3. **N+1 query problem**: Optimized with eager loading

## Possible Future Improvements
- Rate limiting to prevent abuse
- Caching with Redis
- Microservices for scalability
- GraphQL for flexible queries

## Author
Ashna Kaur