document.addEventListener('DOMContentLoaded', () => {
    const signupForm = document.getElementById('signup-form');
    
    if (signupForm) {
        signupForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailInput = document.getElementById('email');
            
            if (emailInput && emailInput.value) {
                console.log('Email submitted:', emailInput.value);
                // In a real application, you would send this to your backend
                // or proceed to the next step of the signup flow.
                alert(`Get Started clicked for email: ${emailInput.value}`);
            }
        });
    }
});
