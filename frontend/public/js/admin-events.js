document.addEventListener('DOMContentLoaded', function() {
    const pendingEventsGrid = document.getElementById('pending-events-grid');
    const emptyState = document.getElementById('empty-state');

    // Function to fetch pending events
    async function fetchPendingEvents() {
        try {
            const token = localStorage.getItem('token');
            if (!token) {
                showToast('You are not authorized to view this page.', 3000, 'error');
                window.location.href = './login.html';
                return;
            }

            const response = await fetch('http://localhost:3002/api/admin/events/pending', {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (response.status === 403) {
                showToast('You do not have admin privileges.', 3000, 'error');
                window.location.href = './index.html';
                return;
            }

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const events = await response.json();
            renderPendingEvents(events);
        } catch (error) {
            console.error('Error fetching pending events:', error);
            showToast('Failed to load pending events.', 3000, 'error');
        }
    }

    // Function to render pending events
    function renderPendingEvents(events) {
        pendingEventsGrid.innerHTML = '';
        if (events.length === 0) {
            emptyState.style.display = 'block';
        } else {
            emptyState.style.display = 'none';
            events.forEach(event => {
                const eventCard = createEventCard(event);
                pendingEventsGrid.appendChild(eventCard);
            });
        }
    }

    // Function to create an event card
    function createEventCard(event) {
        const card = document.createElement('div');
        card.className = 'event-card';
        card.setAttribute('data-event-id', event._id);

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
                    <button class="btn-approve" data-id="${event._id}">Approve</button>
                    <button class="btn-reject" data-id="${event._id}">Reject</button>
                </div>
            </div>
        `;

        // Add event listeners for approve/reject buttons
        card.querySelector('.btn-approve').addEventListener('click', () => handleEventAction(event._id, 'approved'));
        card.querySelector('.btn-reject').addEventListener('click', () => handleEventAction(event._id, 'rejected'));

        return card;
    }

    // Function to handle event approval/rejection
    async function handleEventAction(eventId, status) {
        try {
            const token = localStorage.getItem('token');
            const response = await fetch(`http://localhost:3002/api/admin/events/${eventId}/status`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ status })
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const result = await response.json();
            showToast(result.message, 3000, 'success');
            fetchPendingEvents(); // Reload events after action
        } catch (error) {
            console.error(`Error ${status} event:`, error);
            showToast(`Failed to ${status} event.`, 3000, 'error');
        }
    }

    // Helper to escape HTML
    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    // Handle logout
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            localStorage.removeItem('token');
            showToast('Logged out successfully!', 3000, 'info');
            window.location.href = './login.html';
        });
    }

    // Initial fetch of pending events
    fetchPendingEvents();
});