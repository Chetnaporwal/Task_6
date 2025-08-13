// Form validation script
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contactForm');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    
    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const messageError = document.getElementById('messageError');
    const successMessage = document.getElementById('successMessage');

    // Email regex pattern for validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Validation functions
    function validateName(name) {
        if (!name || name.trim() === '') {
            return 'Name is required';
        }
        if (name.trim().length < 2) {
            return 'Name must be at least 2 characters long';
        }
        if (!/^[a-zA-Z\s'-]+$/.test(name.trim())) {
            return 'Name can only contain letters, spaces, hyphens, and apostrophes';
        }
        return '';
    }

    function validateEmail(email) {
        if (!email || email.trim() === '') {
            return 'Email is required';
        }
        if (!emailRegex.test(email.trim())) {
            return 'Please enter a valid email address';
        }
        return '';
    }

    function validateMessage(message) {
        if (!message || message.trim() === '') {
            return 'Message is required';
        }
        if (message.trim().length < 10) {
            return 'Message must be at least 10 characters long';
        }
        if (message.trim().length > 1000) {
            return 'Message must be less than 1000 characters';
        }
        return '';
    }

    // Display error message
    function showError(input, errorElement, message) {
        const formGroup = input.closest('.form-group');
        errorElement.textContent = message;
        formGroup.classList.add('error');
    }

    // Clear error message
    function clearError(input, errorElement) {
        const formGroup = input.closest('.form-group');
        errorElement.textContent = '';
        formGroup.classList.remove('error');
    }

    // Validate individual fields on blur
    nameInput.addEventListener('blur', function() {
        const error = validateName(this.value);
        if (error) {
            showError(this, nameError, error);
        } else {
            clearError(this, nameError);
        }
    });

    emailInput.addEventListener('blur', function() {
        const error = validateEmail(this.value);
        if (error) {
            showError(this, emailError, error);
        } else {
            clearError(this, emailError);
        }
    });

    messageInput.addEventListener('blur', function() {
        const error = validateMessage(this.value);
        if (error) {
            showError(this, messageError, error);
        } else {
            clearError(this, messageError);
        }
    });

    // Real-time validation on input
    nameInput.addEventListener('input', function() {
        if (nameError.textContent) {
            const error = validateName(this.value);
            if (!error) {
                clearError(this, nameError);
            }
        }
    });

    emailInput.addEventListener('input', function() {
        if (emailError.textContent) {
            const error = validateEmail(this.value);
            if (!error) {
                clearError(this, emailError);
            }
        }
    });

    messageInput.addEventListener('input', function() {
        if (messageError.textContent) {
            const error = validateMessage(this.value);
            if (!error) {
                clearError(this, messageError);
            }
        }
    });

    // Form submission handler
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Clear previous errors
        clearError(nameInput, nameError);
        clearError(emailInput, emailError);
        clearError(messageInput, messageError);
        
        // Validate all fields
        const nameValidation = validateName(nameInput.value);
        const emailValidation = validateEmail(emailInput.value);
        const messageValidation = validateMessage(messageInput.value);
        
        let isValid = true;
        
        if (nameValidation) {
            showError(nameInput, nameError, nameValidation);
            isValid = false;
        }
        
        if (emailValidation) {
            showError(emailInput, emailError, emailValidation);
            isValid = false;
        }
        
        if (messageValidation) {
            showError(messageInput, messageError, messageValidation);
            isValid = false;
        }
        
        if (isValid) {
            // Show success message
            form.style.display = 'none';
            successMessage.style.display = 'block';
            
            // Log form data (in real app, this would send to server)
            console.log('Form submitted successfully:', {
                name: nameInput.value.trim(),
                email: emailInput.value.trim(),
                message: messageInput.value.trim()
            });
            
            // Optional: Reset form after 3 seconds
            setTimeout(() => {
                form.reset();
                form.style.display = 'block';
                successMessage.style.display = 'none';
            }, 3000);
        }
    });

    // Test edge cases function (for debugging)
    function testEdgeCases() {
        console.log('Testing edge cases...');
        
        // Test empty inputs
        console.log('Empty name:', validateName(''));
        console.log('Empty email:', validateEmail(''));
        console.log('Empty message:', validateMessage(''));
        
        // Test invalid email formats
        console.log('Invalid email (no @):', validateEmail('testexample.com'));
        console.log('Invalid email (no domain):', validateEmail('test@'));
        console.log('Invalid email (special chars):', validateEmail('test@exa!mple.com'));
        
        // Test special characters
        console.log('Name with numbers:', validateName('John123'));
        console.log('Name with symbols:', validateName('John@Doe'));
        
        // Test length limits
        console.log('Short message:', validateMessage('Hi'));
        console.log('Very long message:', validateMessage('a'.repeat(1001)));
    }

    // Uncomment to test edge cases
    // testEdgeCases();
});
