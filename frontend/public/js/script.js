// Fetch and render events from backend
const eventList = document.getElementById("event-list");
const myEventsList = document.getElementById("my-events-list");
const myEventsLink = document.querySelector(".navbar a[href='#my-events']"); // Assuming a new href for My Events

async function loadEvents() {
  try {
    myEventsList.style.display = "none"; // Hide my events
    eventList.style.display = "grid"; // Show all events

    const response = await fetch("http://localhost:3000/api/events");
    const events = await response.json();

    eventList.innerHTML = "";

    events.forEach(event => {
      const div = document.createElement("div");
      div.classList.add("event-card");
      div.innerHTML = `
        <img src="${event.image || 'https://via.placeholder.com/400x200'}" alt="${event.title}">
        <h3>${event.title}</h3>
        <p style="padding: 0 1rem;">${event.description}</p>
      `;
      eventList.appendChild(div);
    });
  } catch (err) {
    console.error("Failed to load events:", err);
  }
}

async function loadMyEvents() {
  try {
    eventList.style.display = "none"; // Hide all events
    myEventsList.style.display = "grid"; // Show my events

    // TODO: Implement actual authentication check
    const token = localStorage.getItem('token'); // Assuming token is stored in localStorage
    if (!token) {
      myEventsList.innerHTML = "<h2>My Registered Events</h2><p>Please log in to view your registered events.</p>";
      return;
    }

    const response = await fetch("http://localhost:3000/api/registrations/my-events", {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const myEvents = await response.json();

    myEventsList.innerHTML = "<h2>My Registered Events</h2>";

    if (myEvents.length === 0) {
      myEventsList.innerHTML += "<p>You have not registered for any events yet.</p>";
    } else {
      myEvents.forEach(event => {
        const div = document.createElement("div");
        div.classList.add("event-card");
        div.innerHTML = `
          <img src="${event.image || 'https://via.placeholder.com/400x200'}" alt="${event.title}">
          <h3>${event.title}</h3>
          <p style="padding: 0 1rem;">${event.description}</p>
        `;
        myEventsList.appendChild(div);
      });
    }
  } catch (err) {
    console.error("Failed to load my events:", err);
    myEventsList.innerHTML = "<h2>My Registered Events</h2><p>Error loading your registered events. Please try again later.</p>";
  }
}

window.addEventListener("DOMContentLoaded", loadEvents);

if (myEventsLink) {
  myEventsLink.addEventListener("click", (e) => {
    e.preventDefault();
    loadMyEvents();
  });
}

