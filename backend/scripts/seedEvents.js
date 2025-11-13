// backend/scripts/seedEvents.js
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Event from '../src/models/Event.js';

dotenv.config(); // Carica le variabili da .env

(async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected');

    // Cancella eventuali eventi esistenti (opzionale)
    await Event.deleteMany();

    // Array di 10 eventi di default, tutti pendenti (admin)
    const defaultEvents = [
      {
        title: 'Art & Wine Expo',
        description: 'Una serata di mostre d\'arte abbinate a vini pregiati.',
        date: new Date('2025-05-10T19:00:00'),
        location: 'Galleria d’Arte Moderna, Firenze',
        capacity: 300,
        image: 'https://via.placeholder.com/400x250?text=Art+Expo',
        category: 'Other',
        creatorId: '64e7c1234567890abcdef123',
        status: 'pending'
      },
      {
        title: 'City Marathon 2025',
        description: 'Corri attraverso le strade storiche e i percorsi panoramici della città.',
        date: new Date('2025-06-22T07:00:00'),
        location: 'Centro di Milano',
        capacity: 10000,
        image: 'https://via.placeholder.com/400x250?text=Marathon',
        category: 'Sport',
        creatorId: '64e7c1234567890abcdef123',
        status: 'pending'
      },
      {
        title: 'Startup Pitch Night',
        description: 'Presenta la tua idea a investitori e mentor di primo livello.',
        date: new Date('2025-09-15T18:30:00'),
        location: 'Talent Garden, Torino',
        capacity: 150,
        image: 'https://via.placeholder.com/400x250?text=Pitch+Night',
        category: 'Conference',
        creatorId: '64e7c1234567890abcdef123',
        status: 'pending'
      },
      {
        title: 'Yoga & Wellness Retreat',
        description: 'Weekend di yoga, meditazione e mindfulness.',
        date: new Date('2025-10-05T08:00:00'),
        location: 'Lake Como Retreat Center',
        capacity: 80,
        image: 'https://via.placeholder.com/400x250?text=Yoga+Retreat',
        category: 'Workshop',
        creatorId: '64e7c1234567890abcdef123',
        status: 'pending'
      },
      {
        title: 'Culinary Workshop: Italian Pasta',
        description: 'Laboratorio pratico per imparare l\'arte della pasta tradizionale italiana.',
        date: new Date('2025-11-12T15:00:00'),
        location: 'Cucina Academy, Bologna',
        capacity: 40,
        image: 'https://via.placeholder.com/400x250?text=Pasta+Workshop',
        category: 'Other',
        creatorId: '64e7c1234567890abcdef123',
        status: 'pending'
      },
      {
        title: 'Jazz Night Under the Stars',
        description: 'Concerto jazz all\'aperto con band internazionali.',
        date: new Date('2025-07-25T21:00:00'),
        location: 'Anfiteatro Romano, Verona',
        capacity: 500,
        image: 'https://via.placeholder.com/400x250?text=Jazz+Night',
        category: 'Music',
        creatorId: '64e7c1234567890abcdef123',
        status: 'pending'
      },
      {
        title: 'Green Tech Summit',
        description: 'Conferenza sulle tecnologie sostenibili e green economy.',
        date: new Date('2025-08-30T10:00:00'),
        location: 'Fiera di Rimini',
        capacity: 1200,
        image: 'https://via.placeholder.com/400x250?text=Green+Tech',
        category: 'Conference',
        creatorId: '64e7c1234567890abcdef123',
        status: 'pending'
      },
      {
        title: 'Winter Charity Gala',
        description: 'Serata di gala con raccolta fondi per associazioni benefiche.',
        date: new Date('2025-12-15T20:00:00'),
        location: 'Palazzo Reale, Napoli',
        capacity: 400,
        image: 'https://via.placeholder.com/400x250?text=Charity+Gala',
        category: 'Other',
        creatorId: '64e7c1234567890abcdef123',
        status: 'pending'
      },
      {
        title: 'Digital Nomad Meetup',
        description: 'Incontro di networking per nomadi digitali e remote worker.',
        date: new Date('2025-09-20T17:00:00'),
        location: 'CoWorking FabLab, Bari',
        capacity: 200,
        image: 'https://via.placeholder.com/400x250?text=Nomad+Meetup',
        category: 'Workshop',
        creatorId: '64e7c1234567890abcdef123',
        status: 'pending'
      },
      {
        title: 'Kids Coding Bootcamp',
        description: 'Corso intensivo di programmazione per bambini 8-12 anni.',
        date: new Date('2025-04-18T09:00:00'),
        location: 'Innovation Hub, Genova',
        capacity: 60,
        image: 'https://via.placeholder.com/400x250?text=Coding+Bootcamp',
        category: 'Workshop',
        creatorId: '64e7c1234567890abcdef123',
        status: 'pending'
      }
    ];

    await Event.insertMany(defaultEvents);
    console.log('Seed completato con successo!');
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
})();