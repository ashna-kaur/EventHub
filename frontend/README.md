# EventHub Frontend

Frontend React per la piattaforma di gestione eventi EventHub.

## Caratteristiche

- **Autenticazione** con JWT
- **Scopri Eventi** con filtri e ricerca
- **Dashboard Personale** per gestire i tuoi eventi
- **Chat Real-time** con Socket.io
- **Notifiche Live** per eventi e iscrizioni
- **Admin Panel** per moderazione
- **UI Responsiva** con Tailwind CSS

## Stack Tecnologico

- **React 18** - UI framework
- **React Router** - Routing
- **Zustand** - State management
- **Axios** - HTTP client
- **Socket.io** - Real-time communication
- **Tailwind CSS** - Styling
- **React Icons** - Icon library

## Installazione

1. **Installa le dipendenze**
```bash
cd frontend
npm install
```

2. **Configura le variabili d'ambiente**
```bash
cp .env.example .env
# Modifica .env con i tuoi valori
```

3. **Avvia il server di sviluppo**
```bash
npm start
```

L'app sarà disponibile su `http://localhost:3000`

## Variabili d'Ambiente

```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_SOCKET_URL=http://localhost:5000
```

## Struttura del Progetto

```
frontend/
├── src/
│   ├── components/      # Componenti riutilizzabili
│   ├── pages/          # Pagine dell'applicazione
│   ├── hooks/          # Custom React hooks
│   ├── services/       # API e Socket.io
│   ├── store/          # Zustand state management
│   ├── utils/          # Utility functions
│   ├── styles/         # CSS globali
│   ├── App.js          # Componente root
│   └── index.js        # Entry point
├── public/
│   └── index.html
├── package.json
├── .env.example
└── README.md
```

## Pagine Principali

### Autenticazione
- `/login` - Login utente
- `/register` - Registrazione nuovo utente
- `/forgot-password` - Recupero password

### Utente
- `/events` - Elenco e ricerca eventi
- `/events/:id` - Dettagli evento
- `/events/:id/chat` - Chat evento
- `/dashboard` - Pannello personale
- `/dashboard/events` - Miei eventi
- `/dashboard/registrations` - Mie iscrizioni
- `/dashboard/profile` - Profilo utente

### Admin
- `/admin` - Pannello admin
- `/admin/events` - Moderazione eventi
- `/admin/users` - Gestione utenti
- `/admin/reports` - Segnalazioni

## Build per la Produzione

```bash
npm run build
```

La cartella `build/` conterrà i file pronti per il deploy.

## Deployment

### Vercel
1. Connetti il repository GitHub
2. Seleziona `frontend` come root directory
3. Le variabili d'ambiente verranno configurate automaticamente

### Netlify
```bash
npm run build
# Carica la cartella 'build' su Netlify
```

## Licenza

ISC
