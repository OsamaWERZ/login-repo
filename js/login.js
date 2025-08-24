// Password visibility toggle function
function togglePassword(fieldId) {
    const passwordField = document.getElementById(fieldId);
    const toggleIcon = passwordField.nextElementSibling;
    
    if (passwordField.type === 'password') {
        passwordField.type = 'text';
        toggleIcon.classList.remove('fa-eye');
        toggleIcon.classList.add('fa-eye-slash');
    } else {
        passwordField.type = 'password';
        toggleIcon.classList.remove('fa-eye-slash');
        toggleIcon.classList.add('fa-eye');
    }
}

// Login Form Functionality
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value;
        
        // Basic validation
        if (!email || !password) {
            alert('Please fill in all fields');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Please enter a valid email address');
            return;
        }
        
        // Get users from localStorage
        const users = JSON.parse(localStorage.getItem('users')) || [];
        
        // Find matching user
        const user = users.find(u => u.email === email && u.password === password);
        
        if (user) {
            // Successful login
            // Save current user session
            localStorage.setItem('currentUser', JSON.stringify(user));
            
            // Success message
            alert(`Welcome back, ${user.firstName}!`);
            
            // Redirect to success page
            window.location.href = 'login-sucsses.html';
        } else {
            // Failed login
            alert('Invalid email or password. Please check your credentials and try again.');
            
            // Clear password field for security
            document.getElementById('password').value = '';
        }
    });
    
    // Add visual feedback for form validation
    const inputs = document.querySelectorAll('input');
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            if (this.hasAttribute('required') && !this.value.trim()) {
                this.style.borderColor = '#dc3545';
            } else {
                this.style.borderColor = '';
            }
        });
        
        input.addEventListener('input', function() {
            this.style.borderColor = '';
        });
    });
    
    // Check if user is already logged in
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (currentUser) {
        const goToSuccess = confirm(`You are already logged in as ${currentUser.firstName}. Do you want to go to the success page?`);
        if (goToSuccess) {
            window.location.href = 'login-sucsses.html';
        } else {
            // Clear current user if they want to login as someone else
            localStorage.removeItem('currentUser');
        }
    }
});
