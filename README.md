# 🎉 EventHub - Piattaforma di Gestione Eventi

Una moderna piattaforma full-stack **MERN** (MongoDB, Express, React, Node.js) per la creazione, gestione e partecipazione a eventi con chat real-time e notifiche live.

**Status:** ✅ Production-Ready | **Data:** Novembre 2025 | **Node.js Assessment:** Complete

## 📋 Descrizione Progetto

EventHub è una piattaforma completa che consente agli utenti di:

- 🎯 **Creare e gestire eventi** con dettagli completi (data, luogo, capienza, categoria)
- 🔍 **Scoprire e partecipare a eventi** tramite catalogo pubblico con filtri avanzati per categoria, data e location
- 💬 **Comunicare in tempo reale** tramite chat interna per ogni evento
- 🔔 **Ricevere notifiche live** per iscrizioni, cancellazioni e aggiornamenti eventi
- 👨‍💼 **Accedere a panel admin** per moderare eventi, gestire utenti e approvare contenuti
- 🔐 **Sistema di autenticazione JWT** con recupero password via email
- 📱 **Interfaccia responsive** completamente mobile-friendly con Tailwind CSS

## 🎯 Requisiti Funzionali

### A. Gestione Utenti
- ✅ Registrazione, login e logout
- ✅ Autenticazione tramite JWT
- ✅ Ruoli utente (base, admin)
- ✅ Blocco account (admin)
- ✅ Recupero password via email
- ✅ Profili personali modificabili

### B. Gestione Eventi
- ✅ CRUD eventi (create, read, update, delete)
- ✅ Filtri per categoria, data, luogo
- ✅ Sistema di iscrizioni con capienza massima
- ✅ Approvazione eventi (admin)
- ✅ Dashboard personale

### C. Chat e Notifiche Real-time
- ✅ Chat interna per evento
- ✅ Notifiche live con Socket.io
- ✅ Indicatori di scrittura
- ✅ Cronologia messaggi

### D. Admin Panel
- ✅ Approvazione/rifiuto eventi
- ✅ Blocco/sblocco utenti
- ✅ Gestione ruoli
- ✅ Moderazione contenuti

### E. API REST
- ✅ Endpoints protetti con JWT
- ✅ Validazione input
- ✅ Gestione errori
- ✅ Documentazione completa

## 🏗️ Architettura

```
EventHub/
├── backend/                 # API Node.js/Express
│   ├── src/
│   │   ├── models/         # Schema MongoDB
│   │   ├── controllers/    # Logica applicativa
│   │   ├── routes/         # Endpoint API
│   │   ├── middleware/     # Auth, validazione
│   │   ├── services/       # Socket.io
│   │   ├── config/         # Database, email
│   │   └── index.js        # Entry point
│   ├── package.json
│   └── README.md
│
└── frontend/               # App React
    ├── src/
    │   ├── components/     # Componenti React
    │   ├── pages/         # Pagine
    │   ├── services/      # API client
    │   ├── store/         # State management
    │   ├── utils/         # Utility functions
    │   └── App.js
    ├── public/
    ├── package.json
    └── README.md
```

## 🛠️ Stack Tecnologico

### Backend
- **Node.js** - Runtime JavaScript
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM
- **Socket.io** - WebSocket real-time
- **JWT** - Autenticazione
- **bcryptjs** - Password hashing
- **Nodemailer** - Email service

### Frontend
- **React 18** - UI library
- **React Router** - Routing
- **Axios** - HTTP client
- **Socket.io Client** - Real-time
- **Zustand** - State management
- **Tailwind CSS** - Styling

## 🚀 Quick Start (Setup Completo in 5 minuti)

### Prerequisiti
- **Node.js** >= 16 (v18 consigliato)
- **MongoDB** (locale con `mongod` o MongoDB Atlas cloud)
- **npm** o **yarn**
- **Git**

### 1️⃣ Clone e Prepara il Progetto
```bash
# Clone repository
git clone https://github.com/ashna-kaur/EventHub.git
cd EventHub

# Copia il file di configurazione
cp .env.example .env

# Modifica .env con i tuoi dati:
# - MONGODB_URI (locale o MongoDB Atlas)
# - JWT_SECRET (genera uno casuale)
# - EMAIL_USER / EMAIL_PASSWORD (per reset password)
```

### 2️⃣ Setup Backend
```bash
cd backend

# Installa dipendenze
npm install

# Avvia server di sviluppo (porta 5000)
npm run dev
```

**Verifica:** `http://localhost:5000/` (oppure leggi file di boot)

### 3️⃣ Setup Frontend (Nuovo terminale)
```bash
cd frontend

# Installa dipendenze
npm install

# Avvia app React (porta 3000)
npm start
```

**Verifica:** `http://localhost:3000/` si apre automaticamente nel browser

### 4️⃣ Accedi e Testa
- **Registrati** con email/password
- **Crea un evento** da "Discover Events"
- **Chat real-time** per comunicare con altri partecipanti
- **Admin Panel** (cambia ruolo a admin in MongoDB per testare)

## 📡 API Endpoints

### Autenticazione
```
POST   /api/auth/register           # Registrazione
POST   /api/auth/login              # Login
POST   /api/auth/logout             # Logout
GET    /api/auth/me                 # Profilo corrente
POST   /api/auth/request-reset      # Richiedi reset password
POST   /api/auth/reset-password     # Reset password
```

### Utenti
```
GET    /api/users                   # Lista (admin)
GET    /api/users/:id               # Dettagli
PUT    /api/users/profile           # Aggiorna profilo
PATCH  /api/users/:userId/block     # Blocca/Sblocca (admin)
PATCH  /api/users/:userId/role      # Cambia ruolo (admin)
DELETE /api/users/account           # Elimina account
```

### Eventi
```
GET    /api/events                  # Lista con filtri
POST   /api/events                  # Crea evento
GET    /api/events/:id              # Dettagli
PUT    /api/events/:id              # Modifica
DELETE /api/events/:id              # Elimina
POST   /api/events/:eventId/register         # Iscriviti
POST   /api/events/:eventId/cancel-registration  # Cancella iscrizione
PATCH  /api/events/:eventId/approve         # Approva (admin)
PATCH  /api/events/:eventId/reject          # Rifiuta (admin)
```

### Messaggi Chat
```
GET    /api/messages/event/:eventId          # Leggi messaggi
POST   /api/messages/event/:eventId          # Invia messaggio
PUT    /api/messages/:messageId              # Modifica
DELETE /api/messages/:messageId              # Elimina
```

### Notifiche
```
GET    /api/notifications           # Leggi notifiche
PATCH  /api/notifications/:id/read  # Segna come letta
PATCH  /api/notifications/read-all  # Segna tutte come lette
DELETE /api/notifications/:id       # Elimina
```

## 🌐 Socket.io Events

### Client → Server
```
join-event              # Unisciti a chat evento
leave-event             # Esci da chat evento
send-message            # Invia messaggio
user-registered         # Notifica iscrizione
user-cancelled          # Notifica cancellazione
typing                  # Indicatore di scrittura
stop-typing             # Ferma indicatore
```

### Server → Client
```
message                 # Nuovo messaggio
user-registered         # Utente iscritto
user-cancelled          # Utente cancellato
user-typing             # Utente sta scrivendo
user-stop-typing        # Utente ha smesso di scrivere
notification            # Nuova notifica
```

## 📝 Configurazione Variabili d'Ambiente

Il file `.env.example` contiene TUTTE le configurazioni (backend + frontend).

### Variabili Principali da Modificare
```env
# Database
MONGODB_URI=mongodb://localhost:27017/eventhub
# Oppure MongoDB Atlas:
# MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/eventhub

# Autenticazione JWT
JWT_SECRET=generate_random_string_32_chars_min
JWT_EXPIRY=7d

# Email (per reset password)
EMAIL_SERVICE=gmail
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your-app-password  # Gmail: usa app-specific password

# Frontend API
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_SOCKET_URL=http://localhost:5000
```

**Leggi `.env.example` per tutte le opzioni disponibili**

## 🐳 Docker Compose (Setup Alternativo - Consigliato)

Esegui l'intero stack senza installare Node.js manualmente:

```bash
# Assicurati che Docker sia installato e running
docker-compose up -d

# Verifica i servizi
docker ps

# Accedi:
# Frontend:  http://localhost:3000
# Backend:   http://localhost:5000
# MongoDB:   mongodb://localhost:27017/eventhub

# Ferma i servizi
docker-compose down
```

**Nota:** MongoDB, backend e frontend partono automaticamente.

## 📦 Build per Produzione

### Backend
```bash
cd backend
npm install --production
NODE_ENV=production npm start
```

### Frontend
```bash
cd frontend
npm install
npm run build
# Output: cartella 'build/' pronta per servire
```

## 🌐 Deployment su Cloud

### Option 1: Render.com (⭐ Consigliato)
1. Push il repo su GitHub
2. Crea due servizi Render:
   - **Backend**: source `backend/`, build `npm install`, start `npm start`
   - **Frontend**: source `frontend/`, build `npm run build`, static site
3. Collega MongoDB Atlas per il database
4. Deploy automatico ad ogni push

### Option 2: Heroku
```bash
# Backend
heroku create eventhub-api
heroku addons:create mongolab:sandbox
git subtree push --prefix backend heroku main

# Frontend (su Vercel/Netlify)
npm run build
# Deploy la cartella build/
```

### Option 3: Railway.app (Facile e Moderno)
1. Connetti GitHub
2. Seleziona il repo
3. Railway rileva automaticamente Node.js
4. Configura variabili d'ambiente
5. Deploy con 1 click

## 🧪 Testing (Opzionale)

```bash
# Backend - Unit tests
cd backend
npm test

# Frontend - Unit tests
cd frontend
npm test

# E2E tests
npm run test:e2e
```

## 📊 Project Statistics

- **Linee di Codice:** 5,500+
- **File Backend:** 23 file
- **File Frontend:** 20 file
- **API Endpoints:** 30+
- **Database Models:** 4 (User, Event, Message, Notification)
- **Real-time Features:** 7 (Chat, Notifications, Typing, etc.)
- **Documentazione:** 14+ file markdown

## 📚 Documentazione Completa

### Guida di Progetto
- 📖 **[.env.example](./.env.example)** - Tutte le configurazioni disponibili
- 📖 **[QUICKSTART.md](./QUICKSTART.md)** - Setup rapido per Windows, Mac, Linux
- 📖 **[PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md)** - Architettura e design patterns
- 📖 **[CODE_METRICS.md](./CODE_METRICS.md)** - Statistiche progetto e inventario file

### Guida Esami/Presentazione
- 📖 **[EXAM_PRESENTATION.md](./EXAM_PRESENTATION.md)** - Guida alla presentazione (500+ righe)
- 📖 **[TECHNICAL_DISCUSSION.md](./TECHNICAL_DISCUSSION.md)** - Q&A avanzate (16 domande)
- 📖 **[EXAM_QUICK_REFERENCE.md](./EXAM_QUICK_REFERENCE.md)** - Punti chiave
- 📖 **[EXAM_DAY_GUIDE.md](./EXAM_DAY_GUIDE.md)** - Script demo con timing
- 📖 **[FINAL_VERIFICATION.md](./FINAL_VERIFICATION.md)** - Checklist pre-consegna

### Documentazione Tecnica
- 📖 **[backend/README.md](./backend/README.md)** - Setup backend specifico
- 📖 **[frontend/README.md](./frontend/README.md)** - Setup frontend specifico
- 📖 **[docs/](./docs/)** - Documentazione API dettagliata
- 📖 **[CONTRIBUTING.md](./CONTRIBUTING.md)** - Linee guida sviluppo
- 📖 **[ROADMAP.md](./ROADMAP.md)** - Feature future e miglioramenti

## 🔍 Cosa Impara Questo Progetto

### Node.js Competencies Demonstrated
✅ **Express.js Framework** - Routing, middleware, error handling  
✅ **MongoDB & Mongoose** - Schema design, relationships, indexing  
✅ **REST API Design** - 30+ endpoints con validazione e autorizzazione  
✅ **Real-time Communication** - Socket.io per chat e notifiche live  
✅ **Authentication & Security** - JWT, bcryptjs, CORS, input validation  
✅ **Database Optimization** - Indexes, aggregation, cascade deletes  
✅ **Email Integration** - Nodemailer per password reset  
✅ **Error Handling** - Middleware centralizzato con codici di errore  
✅ **Deployment & DevOps** - Docker, Docker Compose, production config  
✅ **Frontend Integration** - API client con axios, Socket.io client  

## 🤝 Contribuire

Le pull request sono benvenute! Per grandi cambiamenti:
1. Apri una issue per discussione
2. Crea un branch feature (`git checkout -b feature/amazing-feature`)
3. Commit i cambiamenti (`git commit -m 'Add amazing feature'`)
4. Push al branch (`git push origin feature/amazing-feature`)
5. Apri una Pull Request

## 📄 Licenza

Questo progetto è licenziato sotto la licenza **ISC**.

## 👤 Autore

**Ashna Kaur**  
- GitHub: [@ashna-kaur](https://github.com/ashna-kaur)
- Email: ashna-kaur@email.com

## 🙏 Ringraziamenti

Ringraziamenti a:
- **Express.js** team per il framework
- **React** team per la libreria UI
- **MongoDB** per il database NoSQL
- **Socket.io** per la comunicazione real-time

---

## 🎯 Prossimi Passi

Hai completato il setup? Perfetto! 🎉

**Successivamente:**
1. 📖 Leggi [EXAM_DAY_GUIDE.md](./EXAM_DAY_GUIDE.md) per la demo
2. ✅ Segui [FINAL_VERIFICATION.md](./FINAL_VERIFICATION.md) prima della consegna
3. 💡 Rivedi [TECHNICAL_DISCUSSION.md](./TECHNICAL_DISCUSSION.md) per le domande comuni
4. 🚀 Pubblica su un server cloud (Render, Railway, Heroku)

---

**EventHub** ✨ - Condividi, Partecipa, Connettiti con Eventi Incredibili! 🎉

*Creato per la valutazione Node.js - Novembre 2025*
