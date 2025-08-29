document.addEventListener('DOMContentLoaded', () => {
    console.log('Page loaded dynamically with JS!');
    
    // Example: Add click event to all 'Learn More' buttons
    const buttons = document.querySelectorAll('.btn-primary');
    buttons.forEach(button => {
        button.addEventListener('click', (e) => {
            // Prevent default if needed, but here it's links so no
            console.log('Button clicked!');
        });
    });
});2.3s