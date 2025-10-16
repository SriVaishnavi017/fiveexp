document.getElementById('registrationForm').addEventListener('submit', function(e) {
  e.preventDefault(); // Prevent form from submitting

  // Clear previous messages
  document.getElementById('successMessage').textContent = '';
  clearErrors();

  // Get input values
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value.trim();

  let isValid = true;

  // Validate Name
  if (name === '') {
    showError('nameError', 'Name is required.');
    isValid = false;
  }

  // Validate Email
  if (!validateEmail(email)) {
    showError('emailError', 'Invalid email address.');
    isValid = false;
  }

  // Validate Password
  if (password.length < 6) {
    showError('passwordError', 'Password must be at least 6 characters.');
    isValid = false;
  }

  // If valid, show success message
  if (isValid) {
    document.getElementById('successMessage').textContent = 'Form submitted successfully!';
    document.getElementById('registrationForm').reset(); // Optional: reset the form
  }
});

// Utility functions
function showError(id, message) {
  document.getElementById(id).textContent = message;
}

function clearErrors() {
  ['nameError', 'emailError', 'passwordError'].forEach(id => {
    document.getElementById(id).textContent = '';
  });
}

function validateEmail(email) {
  // Simple email regex
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
