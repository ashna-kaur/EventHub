/*******************************
 * My Events Page JavaScript
 *******************************/

document.addEventListener('DOMContentLoaded', function() {
    const eventsGrid = document.getElementById('events-grid');
    
    // Load events from localStorage
    async function loadEvents() {
        try {
            const response = await fetch('/api/events/myevents', {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    // Include authorization token if needed
                    // 'Authorization': `Bearer ${localStorage.getItem('token')}`
                }
            });
            const events = await response.json();

            if (response.ok) {
                if (events.length === 0) {
                    showEmptyState();
                } else {
                    renderEvents(events);
                }
            } else {
                throw new Error(events.message || 'Failed to fetch events');
            }
        } catch (error) {
            console.error('Error loading events:', error);
            eventsGrid.innerHTML = '\u003cp class="error-message"\u003eFailed to load events. Please try again later.\u003c/p\u003e';
        }
    }
    
    // Render events
    function renderEvents(events) {
        eventsGrid.innerHTML = '';
        
        events.forEach((event, index) => {
            const eventCard = createEventCard(event, index);
            eventsGrid.appendChild(eventCard);
        });
    }
    
    // Create event card
    function createEventCard(event, index) {
        const card = document.createElement('div');
        card.className = 'event-card';
        
        const eventDate = new Date(event.date);
        const formattedDate = eventDate.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
        
        card.innerHTML = `
            <img src="${event.image}" alt="${event.title}" class="event-image" onerror="this.src='https://via.placeholder.com/300x200?text=Event+Image'">
            <div class="event-details">
                <h4 class="event-title">${escapeHtml(event.title)}</h4>
                <p class="event-date">${formattedDate} at ${event.time}</p>
                <p class="event-location">${escapeHtml(event.location)}</p>
                <p class="event-description">${escapeHtml(event.description)}</p>
                <div class="event-actions">
                    <button class="btn-edit" onclick="editEvent(${index})">Edit</button>
                    <button class="btn-delete" onclick="deleteEvent(${index})">Delete</button>
                </div>
            </div>
        `;
        
        return card;
    }
    
    // Show empty state
    function showEmptyState() {
        eventsGrid.innerHTML = `
            <div class="empty-state">
                <h3>No Events Found</h3>
                <p>You haven't created any events yet.</p>
                <a href="./create-event.html" class="btn">Create Your First Event</a>
            </div>
        `;
    }
    
    // Escape HTML to prevent XSS
    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
    
    // Edit event function
    window.editEvent = function(index) {
        const events = JSON.parse(localStorage.getItem('events') || '[]');
        const event = events[index];
        
        if (event) {
            // Store the event index in sessionStorage for editing
            sessionStorage.setItem('editingEvent', JSON.stringify({ ...event, index }));
            
            // Redirect to create event page with edit mode
            window.location.href = './create-event.html?edit=true';
        }
    };
    
    // Delete event function
    window.deleteEvent = function(index) {
        if (confirm('Are you sure you want to delete this event?')) {
            const events = JSON.parse(localStorage.getItem('events') || '[]');
            events.splice(index, 1);
            localStorage.setItem('events', JSON.stringify(events));
            
            // Reload events
            loadEvents();
            
            // Show success message
            showNotification('Event deleted successfully!', 'success');
        }
    };
    
    // Show notification
    function showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? '#4CAF50' : '#f44336'};
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 8px;
            box-shadow: 0 4px 6px rgba(0,0,0,0.1);
            z-index: 1000;
            font-weight: 500;
        `;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        // Remove notification after 3 seconds
        setTimeout(() => {
            notification.remove();
        }, 3000);
    }
    
    // Initialize
    loadEvents();
});