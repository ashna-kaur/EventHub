




- Create the eventhub database if it does not exist
CREATE DATABASE IF NOT EXISTS eventhub;

-- Select the eventhub database
USE eventhub;

-- Create the users table if it does not exist
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('user', 'admin') DEFAULT 'user',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create the events table if it does not exist
CREATE TABLE IF NOT EXISTS events (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    date DATETIME NOT NULL,
    location VARCHAR(255),
    capacity INT,
    image VARCHAR(255),
    creator_id INT,
    FOREIGN KEY (creator_id) REFERENCES users(id) ON DELETE CASCADE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create the registrations table if it does not exist
CREATE TABLE IF NOT EXISTS registrations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    event_id INT,
    registered_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (event_id) REFERENCES events(id) ON DELETE CASCADE
);

-- Create the messages table if it does not exist
CREATE TABLE IF NOT EXISTS messages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    event_id INT,
    user_id INT,
    content TEXT NOT NULL,
    sent_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (event_id) REFERENCES events(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Create the fornitore (supplier) table if it does not exist
CREATE TABLE IF NOT EXISTS fornitore (
    partita_iva CHAR(11) NOT NULL,  -- unique identifier (11 fixed digits)
    ragione_sociale VARCHAR(100) NOT NULL,  -- company name
    citta VARCHAR(50) NOT NULL,  -- main city
    fatturato_annuo NUMERIC(15,2) NOT NULL,  -- economic value, max 2 decimals

    CONSTRAINT pk_fornitore PRIMARY KEY (partita_iva),  -- Primary Key
    CONSTRAINT ck_fatturato_annuo_non_negativo CHECK (fatturato_annuo >= 0)  -- Constraint: the revenue must be non-negative
);

-- Create the articolo (item) table if it does not exist
CREATE TABLE IF NOT EXISTS articolo (
    id_articolo SERIAL NOT NULL,  -- progressive identifier
    nome_articolo VARCHAR(100) NOT NULL,  -- item description
    prezzo_unitario NUMERIC(10,2) NOT NULL,  -- price, with two decimals

    CONSTRAINT pk_articolo PRIMARY KEY (id_articolo),  -- Primary Key
    CONSTRAINT ck_prezzo_unitario_non_negativo CHECK (prezzo_unitario >= 0)  -- Constraint: price cannot be negative
);

-- Create the ordine (order) table if it does not exist
CREATE TABLE IF NOT EXISTS ordine (
    fk_id_articolo BIGINT UNSIGNED NOT NULL,  -- Updated to match SERIAL (BIGINT UNSIGNED)
    fk_p_iva_fornitore CHAR(11) NOT NULL,
    data_ordine DATE NOT NULL,
    quantita INT NOT NULL,

    CONSTRAINT pk_ordine PRIMARY KEY (fk_id_articolo, fk_p_iva_fornitore, data_ordine),
    CONSTRAINT ck_quantita_positiva CHECK (quantita > 0),

    CONSTRAINT fk_ordine_articolo FOREIGN KEY (fk_id_articolo)
        REFERENCES articolo (id_articolo)
        ON UPDATE CASCADE
        ON DELETE RESTRICT,

    CONSTRAINT fk_ordine_fornitore FOREIGN KEY (fk_p_iva_fornitore)
        REFERENCES fornitore (partita_iva)
        ON UPDATE CASCADE
        ON DELETE RESTRICT
);


-- ✅ End of schema
