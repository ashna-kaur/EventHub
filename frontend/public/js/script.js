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
      <p>Loading events...</p>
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

// Default events (fallback)
const defaultEvents = [
  {
    title: "Evening Gala",
    date: "December 15, 2024",
    location: "Milano",
    description: "An elegant evening with refined dining and world-class entertainment.",
    image: "https://picsum.photos/id/1018/400/180"
  },
  {
    title: "Wedding Ceremony",
    date: "January 20, 2025",
    location: "Roma",
    description: "Your special day organized with meticulous attention to detail for absolute perfection.",
    image: "https://picsum.photos/id/1015/400/180"
  },
  {
    title: "Business Conference",
    date: "January 10, 2025",
    location: "Torino",
    description: "Professional events and conferences organized with cutting-edge technology.",
    image: "https://picsum.photos/id/1016/400/180"
  },
  {
    title: "Exclusive Party",
    date: "February 25, 2025",
    location: "Venezia",
    description: "Private celebrations with a sophisticated atmosphere and impeccable service.",
    image: "https://picsum.photos/id/1019/400/180"
  }
];

// Function to render events
function renderEvents(events) {
  eventList.innerHTML = "";
  eventList.classList.add("events-grid");

  // Staggered card rendering
  events.forEach((event, index) => {
    const card = createEventCard(event, index);
    eventList.appendChild(card);
    
    // Trigger animation
    setTimeout(() => {
      card.style.animation = "cardPopIn 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards";
    }, 10);
  });
}

// Fetch and render all events
async function loadEvents() {
  try {
    // First, show the default events immediately
    renderEvents(defaultEvents);
    showToast("📅 Showing available events", 2000, "info");
    
    // Then try to fetch from API
    const response = await fetch("http://localhost:3001/api/events", {
      timeout: 5000
    });
    
    if (response.ok) {
      const events = await response.json();
      if (events.length > 0) {
        renderEvents(events);
        showToast(`✓ ${events.length} eventi caricati dal server!`, 2000, "success");
      }
    }
  } catch (err) {
    console.warn("Could not load events from server, using default events:", err);
    // Events already displayed from defaultEvents
    showToast("ℹ Mostrando eventi locali", 2000, "info");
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
      // No auth token – redirect the user to the login page
      window.location.href = "./login.html";
      return;
    }
    
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const response = await fetch("http://localhost:3001/api/registrations/my-events", {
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
  // Redirect the user to the login page instead of simple toast
  window.location.href = "./login.html";
}

// Event listeners
window.addEventListener("DOMContentLoaded", () => {
  if (eventList) {
    // Show default events immediately
    renderEvents(defaultEvents);
    
    // Try to load from server after a short delay
    setTimeout(() => {
      loadEvents();
    }, 500);
  }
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