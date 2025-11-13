/*******************************
 * Login Form JavaScript
 *******************************/

document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('login-form');
    const successMessage = document.getElementById('success-message');
    
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Clear previous errors
            clearErrors();
            
            // Get form values
            const email = document.getElementById('email').value.trim();
            const password = document.getElementById('password').value;
            const rememberMe = document.getElementById('remember').checked;
            
            // Validate form
            let isValid = true;
            
            if (!isValidEmail(email)) {
                showError('email', 'Please enter a valid email address');
                isValid = false;
            }
            
            if (password.length < 6) {
                showError('password', 'Password must be at least 6 characters');
                isValid = false;
            }
            
            if (isValid) {
                // Simulate login process
                simulateLogin(email, password, rememberMe);
            }
        });
    }
    
    // Email validation function
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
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
    
    // Simulate login process
    function simulateLogin(email, password, rememberMe) {
        const submitButton = loginForm.querySelector('.login-submit');
        
        // Show loading state
        submitButton.classList.add('loading');
        submitButton.disabled = true;
        
        // Simulate API call
        setTimeout(() => {
            // Hide loading state
            submitButton.classList.remove('loading');
            submitButton.disabled = false;
            
            // Show success message
            successMessage.style.display = 'block';
            loginForm.style.display = 'none';
            
            // Store login state if remember me is checked
            if (rememberMe) {
                localStorage.setItem('rememberMe', 'true');
                localStorage.setItem('userEmail', email);
            }
            
            // Redirect after 2 seconds
            setTimeout(() => {
                window.location.href = './my-events.html';
            }, 2000);
            
        }, 1500);
    }
    
    // Check if user was previously logged in with remember me
    function checkRememberedUser() {
        const rememberMe = localStorage.getItem('rememberMe');
        const userEmail = localStorage.getItem('userEmail');
        
        if (rememberMe === 'true' && userEmail) {
            document.getElementById('email').value = userEmail;
            document.getElementById('remember').checked = true;
        }
    }
    
    // Initialize
    checkRememberedUser();
});