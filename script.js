function calculateInterest() {
    // Get input values
    const principal = parseFloat(document.getElementById('principal').value);
    const rate = parseFloat(document.getElementById('rate').value);
    const time = parseFloat(document.getElementById('time').value);
    
    // Validate inputs
    if (isNaN(principal) || principal <= 0) {
        alert('Please enter a valid principal amount greater than 0');
        return;
    }
    
    if (isNaN(rate) || rate <= 0) {
        alert('Please enter a valid interest rate greater than 0');
        return;
    }
    
    if (isNaN(time) || time <= 0) {
        alert('Please enter a valid time period greater than 0');
        return;
    }
    
    // Calculate simple interest
    // Formula: Simple Interest = (P × R × T) / 100
    const simpleInterest = (principal * rate * time) / 100;
    const totalAmount = principal + simpleInterest;
    
    // Display results with 2 decimal places
    document.getElementById('interest').textContent = `$${simpleInterest.toFixed(2)}`;
    document.getElementById('total').textContent = `$${totalAmount.toFixed(2)}`;
    
    // Add animation to results
    const resultDiv = document.querySelector('.result');
    resultDiv.style.animation = 'none';
    resultDiv.offsetHeight; // Trigger reflow
    resultDiv.style.animation = 'fadeIn 0.5s ease';
}

// Add keyboard support
document.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        calculateInterest();
    }
});

// Optional: Add input validation as user types
document.getElementById('principal').addEventListener('input', validateInput);
document.getElementById('rate').addEventListener('input', validateInput);
document.getElementById('time').addEventListener('input', validateInput);

function validateInput(event) {
    const input = event.target;
    const value = parseFloat(input.value);
    
    if (value < 0) {
        input.value = Math.abs(value); // Convert negative to positive
    }
    
    if (input.value === '' || isNaN(value)) {
        // Clear results if input is empty
        document.getElementById('interest').textContent = '$0.00';
        document.getElementById('total').textContent = '$0.00';
    }
}

// Add CSS animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: translateY(10px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);