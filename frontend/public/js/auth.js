document.addEventListener('DOMContentLoaded', function() {
    const authLink = document.getElementById('auth-link');

    if (authLink) {
        const token = localStorage.getItem('token');

        if (token) {
            // User is logged in
            authLink.textContent = 'Sign Out';
            authLink.href = '#'; // Prevent navigation, will handle logout via JS
            authLink.addEventListener('click', function(e) {
                e.preventDefault();
                localStorage.removeItem('token');
                // Optionally, show a toast message or redirect to login
                window.location.href = './login.html';
            });
        } else {
            // User is not logged in
            authLink.textContent = 'Login';
            authLink.href = './login.html';
        }
    }
});