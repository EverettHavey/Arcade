// --- 1. Dynamic Location Data ---
const locations = [
    { city: "Arcade Central (Main)", address: "450 Prize Way, Suite A", hours: "Mon-Thu: 11AM - 9PM | Fri-Sun: 10AM - 11PM" },
    { city: "Coastal Catch", address: "88 Claw Machine Ave, Beachside", hours: "Daily: 10AM - 10PM" },
];

const locationInfoElement = document.getElementById('location-info');

// Function to generate the HTML for locations
function displayLocations() {
    let html = '<ul style="list-style: none; padding: 0;">';
    locations.forEach(location => {
        html += `
            <li style="margin-bottom: 20px; border-bottom: 1px dotted #ccc; padding-bottom: 10px;">
                <h4 style="color: var(--color-primary-accent); font-size: 1.2em; margin-bottom: 5px;">${location.city}</h4>
                <p>${location.address}</p>
                <p><strong>Hours:</strong> ${location.hours}</p>
            </li>
        `;
    });
    html += '</ul>';
    locationInfoElement.innerHTML = html;
}

// Call the function to populate the data on page load
displayLocations();

// --- 2. Header Scroll Effect (for subtle visual change) ---
const header = document.querySelector('header');

window.addEventListener('scroll', () => {
    // Add 'scrolled' class if the user scrolls down more than 50px
    if (window.scrollY > 50) {
        // You can use the 'scrolled' class to add a shadow or change background color if desired
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});