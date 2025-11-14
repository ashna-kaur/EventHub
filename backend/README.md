# EventHub Backend

Un'API REST completa per la piattaforma di gestione eventi EventHub con autenticazione JWT, real-time notifications via Socket.io e admin panel.

## Caratteristiche

- **Autenticazione JWT** con login, registrazione e recupero password via email
- **Gestione Utenti** con ruoli (utente/admin) e blocco account
- **Gestione Eventi** con CRUD, iscrizioni, filtri per categoria/data/luogo
- **Chat Real-time** per ogni evento con Socket.io
- **Notifiche Live** per iscrizioni, cancellazioni e eventi approvati
- **Admin Panel** per approvare/rifiutare eventi e moderare utenti
- **Validazione Input** con express-validator
- **Gestione Errori** centralizzata

## Stack Tecnologico

- **Node.js & Express.js** - Server web
- **MongoDB** - Database
- **Mongoose** - ODM per MongoDB
- **Socket.io** - WebSocket real-time
- **JWT** - Autenticazione
- **bcryptjs** - Hash password
- **Nodemailer** - Invio email
- **dotenv** - Variabili d'ambiente

## Installazione

1. **Clona il repository**
```bash
cd backend
```

2. **Installa le dipendenze**
```bash
npm install
```

3. **Configura le variabili d'ambiente**
```bash
cp .env.example .env
# Modifica .env con i tuoi valori
```

4. **Assicurati che MongoDB sia in esecuzione**
```bash
# Linux/Mac
mongod

# O usa MongoDB Atlas (cloud)
```

5. **Avvia il server**
```bash
# Modalità sviluppo (con nodemon)
npm run dev

# Modalità produzione
npm start
```

Il server sarà disponibile su `http://localhost:5000`

## Variabili d'Ambiente

```env
# Database
MONGODB_URI=mongodb://localhost:27017/eventhub
PORT=5000
NODE_ENV=development

# JWT
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d

# Email
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password

# Frontend
FRONTEND_URL=http://localhost:3000
```

## Struttura del Progetto

```
backend/
├── src/
│   ├── controllers/     # Logica applicativa
│   ├── models/         # Schema MongoDB
│   ├── routes/         # Endpoint API
│   ├── middleware/     # Auth, validazione, error handling
│   ├── services/       # Socket.io, email
│   ├── config/         # Database, email
│   ├── utils/          # Utility functions
│   └── index.js        # Entry point
├── package.json
├── .env.example
└── README.md
```

## API Endpoints

### Autenticazione
- `POST /api/auth/register` - Registrazione
- `POST /api/auth/login` - Login
- `POST /api/auth/logout` - Logout
- `GET /api/auth/me` - Profilo corrente
- `POST /api/auth/request-reset` - Richiedi reset password
- `POST /api/auth/reset-password` - Reset password

### Utenti
- `GET /api/users` - Lista utenti (admin)
- `GET /api/users/:id` - Profilo utente
- `PUT /api/users/profile` - Aggiorna profilo
- `PATCH /api/users/:userId/block` - Blocca/Sblocca utente (admin)
- `PATCH /api/users/:userId/role` - Cambia ruolo (admin)

### Eventi
- `GET /api/events` - Lista eventi con filtri
- `POST /api/events` - Crea evento
- `GET /api/events/:id` - Dettagli evento
- `PUT /api/events/:id` - Modifica evento
- `DELETE /api/events/:id` - Elimina evento
- `GET /api/events/user/created` - Miei eventi
- `GET /api/events/user/registered` - Miei iscrizioni
- `POST /api/events/:eventId/register` - Iscriviti
- `POST /api/events/:eventId/cancel-registration` - Annulla iscrizione
- `PATCH /api/events/:eventId/approve` - Approva evento (admin)
- `PATCH /api/events/:eventId/reject` - Rifiuta evento (admin)

### Messaggi Chat
- `GET /api/messages/event/:eventId` - Messaggi evento
- `POST /api/messages/event/:eventId` - Invia messaggio
- `PUT /api/messages/:messageId` - Modifica messaggio
- `DELETE /api/messages/:messageId` - Elimina messaggio

### Notifiche
- `GET /api/notifications` - Le mie notifiche
- `PATCH /api/notifications/:notificationId/read` - Segna come letta
- `PATCH /api/notifications/read-all` - Segna tutte come lette
- `DELETE /api/notifications/:notificationId` - Elimina notifica

## Socket.io Events

### Client → Server
- `join-event` - Unisciti a chat evento
- `leave-event` - Esci da chat evento
- `send-message` - Invia messaggio
- `user-registered` - Notifica iscrizione
- `user-cancelled` - Notifica cancellazione
- `typing` - Indicatore di scrittura
- `stop-typing` - Ferma indicatore

### Server → Client
- `message` - Nuovo messaggio
- `user-registered` - Utente iscritto
- `user-cancelled` - Utente cancellato
- `user-typing` - Utente sta scrivendo
- `user-stop-typing` - Utente smesso di scrivere
- `notification` - Nuova notifica

## Testing

```bash
npm test
```

## Deployment

### Render
1. Connetti il repository GitHub
2. Seleziona branch `main`
3. Build command: `npm install`
4. Start command: `npm start`
5. Aggiungi variabili d'ambiente

### Heroku
```bash
heroku login
heroku create eventhub-api
git push heroku main
heroku config:set JWT_SECRET=your_secret
```

## Autori

- Sviluppatore: [Tuo Nome]

## Licenza

ISC
