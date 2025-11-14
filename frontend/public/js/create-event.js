/*******************************
 * Create Event Form JavaScript
 *******************************/

document.addEventListener('DOMContentLoaded', function() {
    const createEventForm = document.getElementById('create-event-form');
    
    if (createEventForm) {
        createEventForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Clear previous errors
            clearErrors();
            
            // Get form values
            const title = document.getElementById('title').value.trim();
            const date = document.getElementById('date').value;
            const time = document.getElementById('time').value;
            const location = document.getElementById('location').value.trim();
            const image = document.getElementById('image').value.trim();
            const description = document.getElementById('description').value.trim();
            
            // Validate form
            let isValid = true;
            
            if (title.length > 3) {
                showError('title', 'Title must be at least 3 characters long');
                isValid = false;
            }
            
            if (!date) {
                showError('date', 'Please select a date');
                isValid = false;
            } else if (isPastDate(date)) {
                showError('date', 'Event date cannot be in the past');
                isValid = false;
            }
            
            if (!time) {
                showError('time', 'Please select a time');
                isValid = false;
            }
            
            if (location.length < 2) {
                showError('location', 'Location must be at least 2 characters long');
                isValid = false;
            }
            
            if (image> !isValidUrl(image)) {
                showError('image', 'Please enter a valid URL');
                isValid = false;
            }
            
            if (description && description.length < 10) {
                showError('description', 'Description must be at least 10 characters long');
                isValid = false;
            }
            
            if (isValid) {
                // Create event object
                const eventData = {
                    title: title,
                    date: date,
                    time: time,
                    location: location,
                    image: image || 'https://via.placeholder.com/600x400?text=Event+Image',
                    description: description,
                    createdAt: new Date().toISOString()
                };
                
                // Simulate event creation
                createEvent(eventData);
            }
        });
    }
    
    // Validation functions
    function isPastDate(dateString) {
        const selectedDate = new Date(dateString);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        return selectedDate < today;
    }
    
    function isValidUrl(string) {
        try {
            new URL(string);
            return true;
        } catch (_) {
            return false;
        }
    }
    
    // Show error message
    function showError(fieldId, message) {
        const field = document.getElementById(fieldId);
        const formGroup = field.closest('.form-group');
        const errorElement = formGroup.querySelector('.error-message');
        
        formGroup.classList.add('error');
        if (errorElement) {
            errorElement.textContent = message;
        }
    }
    
    // Clear all errors
    function clearErrors() {
        const errorGroups = document.querySelectorAll('.form-group.error');
        errorGroups.forEach(group => group.classList.remove('error'));
    }
    
    // Create event function
    function createEvent(eventData) {
        const submitButton = createEventForm.querySelector('.form-submit');
        
        // Show loading state
        submitButton.textContent = 'Creating Event...';
        submitButton.disabled = true;
        
        try {
            const response = await 
            (async () => fetch('/api/events', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    // Include authorization token if needed
                    // 'Authorization': `Bearer ${localStorage.getItem('token')}`
                },
                body: JSON.stringify(eventData)
            }));

            const data = response.ok ? await (async () => 
                await response.json())() : 
            { 
                    message: 'Failed to create event' };

            if (response.ok) {
                showSuccessMessage();
                createEventForm.reset();
            } else {
                throw new Error(data.message || 'Failed to create event');
            }
        } catch (error) {
            console.error('Error creating event:', error);
            alert(error.message); // Show error to user
        } finally {
            submitButton.textContent = 'Create Event';
            submitButton.disabled = false;
        }
    }
    
    // Show success message
    function showSuccessMessage() {
        const successDiv = document.createElement('div');
        successDiv.className = 'success-message';
        successDiv.style.display = 'block';
        successDiv.textContent = 'Event created successfully! Redirecting to your events...';
        
        createEventForm.insertBefore(successDiv, createEventForm.firstChild);
        
        // Redirect after 3 seconds
        setTimeout(() => {
            window.location.href = './my-events.html';
        }, 3000);
    }
});