// Enhanced Event Management with Cinematic Effects
const eventList = document.getElementById("event-list");
const myEventsList = document.getElementById("my-events-list");
const myEventsLink = document.querySelector(".navbar a[href='#my-events']");

// Loading animation elements
const createLoader = () => {
  const loader = document.createElement("div");
  loader.className = "loader-container";
  loader.innerHTML = `
    <div class="loader-spinner">
      <div class="spinner"></div>
      <p>Caricamento eventi...</p>
    </div>
  `;
  return loader;
};

// Particle effect on card reveal
const createParticles = (element) => {
  const particles = [];
  const particleCount = 8;
  
  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement("div");
    particle.className = "particle";
    const angle = (i / particleCount) * Math.PI * 2;
    const velocity = {
      x: Math.cos(angle) * (Math.random() * 8 + 4),
      y: Math.sin(angle) * (Math.random() * 8 + 4)
    };
    
    particle.style.left = "50%";
    particle.style.top = "50%";
    particle.style.setProperty("--vx", velocity.x);
    particle.style.setProperty("--vy", velocity.y);
    
    element.appendChild(particle);
    
    setTimeout(() => particle.remove(), 1200);
  }
};

// Smooth transition between sections
const smoothTransition = (hideElement, showElement, duration = 400) => {
  return new Promise(resolve => {
    hideElement.style.animation = `fadeOutDown ${duration}ms cubic-bezier(0.34, 1.56, 0.64, 1) forwards`;
    
    setTimeout(() => {
      hideElement.style.display = "none";
      hideElement.style.animation = "";
      showElement.style.display = "grid";
      showElement.style.animation = `fadeInUp ${duration}ms cubic-bezier(0.34, 1.56, 0.64, 1) forwards`;
      
      setTimeout(() => {
        showElement.style.animation = "";
        resolve();
      }, duration);
    }, duration);
  });
};

// Enhanced card creation with effects
const createEventCard = (event, index) => {
  const div = document.createElement("div");
  div.classList.add("event-card");
  div.style.animationDelay = `${index * 100}ms`;
  
  div.innerHTML = `
    <div class="card-image-wrapper">
      <img 
        src="${event.image || 'https://images.unsplash.com/photo-1519671482677-504be0ffb79c?w=400&h=200&fit=crop'}" 
        alt="${event.title}"
        loading="lazy"
      >
      <div class="image-overlay"></div>
    </div>
    <div class="card-content">
      <h3>${event.title}</h3>
      <p class="event-description">${event.description}</p>
      <div class="card-footer">
        <span class="event-badge">📅 ${event.date || 'Data TBD'}</span>
        <span class="event-badge">📍 ${event.location || 'Location TBD'}</span>
      </div>
    </div>
  `;
  
  // Hover particle effect
  div.addEventListener("mouseenter", (e) => {
    createParticles(div);
    div.style.transform = "translateY(-20px) scale(1.02)";
  });
  
  div.addEventListener("mouseleave", () => {
    div.style.transform = "translateY(0) scale(1)";
  });
  
  // Click ripple effect
  div.addEventListener("click", (e) => {
    const ripple = document.createElement("span");
    ripple.className = "ripple";
    const rect = div.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    
    ripple.style.width = ripple.style.height = size + "px";
    ripple.style.left = x + "px";
    ripple.style.top = y + "px";
    
    div.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });
  
  return div;
};

// Toast notification system
const showToast = (message, duration = 3000, type = "info") => {
  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <div class="toast-content">
      ${type === "success" ? "✓" : type === "error" ? "✕" : "ℹ"} ${message}
    </div>
  `;
  
  document.body.appendChild(toast);
  
  setTimeout(() => {
    toast.style.animation = "slideOut 0.4s ease-in forwards";
    setTimeout(() => toast.remove(), 400);
  }, duration);
};

// Fetch and render all events
async function loadEvents() {
  try {
    await smoothTransition(myEventsList, eventList);
    
    eventList.innerHTML = "";
    const loader = createLoader();
    eventList.appendChild(loader);
    
    // Simulate network delay for effect (remove in production)
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const response = await fetch("http://localhost:3000/api/events");
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const events = await response.json();
    eventList.innerHTML = "";
    
    if (events.length === 0) {
      const emptyState = document.createElement("div");
      emptyState.className = "empty-state";
      emptyState.innerHTML = `
        <div class="empty-state-content">
          <h2>Nessun evento trovato</h2>
          <p>Non ci sono eventi disponibili al momento. Torna presto!</p>
        </div>
      `;
      eventList.appendChild(emptyState);
      return;
    }
    
    // Staggered card rendering
    events.forEach((event, index) => {
      const card = createEventCard(event, index);
      eventList.appendChild(card);
      
      // Trigger animation
      setTimeout(() => {
        card.style.animation = "cardPopIn 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards";
      }, 10);
    });
    
    showToast(`${events.length} eventi caricati con successo!`, 2000, "success");
    
  } catch (err) {
    console.error("Failed to load events:", err);
    eventList.innerHTML = "";
    
    const errorState = document.createElement("div");
    errorState.className = "error-state";
    errorState.innerHTML = `
      <div class="error-state-content">
        <h2>⚠️ Errore nel caricamento</h2>
        <p>Non riusciamo a caricare gli eventi. Riprova più tardi.</p>
        <button class="retry-btn" onclick="loadEvents()">Riprova</button>
      </div>
    `;
    eventList.appendChild(errorState);
    
    showToast("Errore nel caricamento degli eventi", 3000, "error");
  }
}

// Fetch and render user's registered events
async function loadMyEvents() {
  try {
    await smoothTransition(eventList, myEventsList);
    
    myEventsList.innerHTML = "";
    const loader = createLoader();
    myEventsList.appendChild(loader);
    
    const token = localStorage.getItem('token');
    
    if (!token) {
      myEventsList.innerHTML = "";
      const loginState = document.createElement("div");
      loginState.className = "auth-required-state";
      loginState.innerHTML = `
        <div class="auth-required-content">
          <h2>🔐 Accesso Richiesto</h2>
          <p>Devi effettuare il login per visualizzare i tuoi eventi registrati.</p>
          <button class="login-btn" onclick="openLoginModal()">Accedi Ora</button>
        </div>
      `;
      myEventsList.appendChild(loginState);
      showToast("Per favore accedi al tuo account", 3000, "info");
      return;
    }
    
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const response = await fetch("http://localhost:3000/api/registrations/my-events", {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const myEvents = await response.json();
    myEventsList.innerHTML = "";
    
    if (myEvents.length === 0) {
      const emptyState = document.createElement("div");
      emptyState.className = "empty-state";
      emptyState.innerHTML = `
        <div class="empty-state-content">
          <h2>📭 Nessun Evento Registrato</h2>
          <p>Non hai ancora registrato alcun evento. Scopri quali eventi sono disponibili!</p>
        </div>
      `;
      myEventsList.appendChild(emptyState);
      showToast("Non hai ancora registrato nessun evento", 2000, "info");
      return;
    }
    
    // Staggered card rendering
    myEvents.forEach((event, index) => {
      const card = createEventCard(event, index);
      myEventsList.appendChild(card);
      
      setTimeout(() => {
        card.style.animation = "cardPopIn 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards";
      }, 10);
    });
    
    showToast(`${myEvents.length} tuoi eventi caricati!`, 2000, "success");
    
  } catch (err) {
    console.error("Failed to load my events:", err);
    myEventsList.innerHTML = "";
    
    const errorState = document.createElement("div");
    errorState.className = "error-state";
    errorState.innerHTML = `
      <div class="error-state-content">
        <h2>⚠️ Errore nel caricamento</h2>
        <p>Non riusciamo a caricare i tuoi eventi. Riprova più tardi.</p>
        <button class="retry-btn" onclick="loadMyEvents()">Riprova</button>
      </div>
    `;
    myEventsList.appendChild(errorState);
    
    showToast("Errore nel caricamento dei tuoi eventi", 3000, "error");
  }
}

// Modal login placeholder
function openLoginModal() {
  showToast("Funzionalità login non ancora implementata", 3000, "info");
}

// Event listeners
window.addEventListener("DOMContentLoaded", () => {
  loadEvents();
});

if (myEventsLink) {
  myEventsLink.addEventListener("click", (e) => {
    e.preventDefault();
    loadMyEvents();
  });
}

// Scroll reveal animation
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -100px 0px"
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.animation = "fadeInUp 0.8s ease-out forwards";
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Smooth scroll for navigation
document.querySelectorAll("a[href^='#']").forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    const href = this.getAttribute("href");
    if (href !== "#my-events" && document.querySelector(href)) {
      e.preventDefault();
      document.querySelector(href).scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  });
});