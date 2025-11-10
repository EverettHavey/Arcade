// --- 1. Dynamic Location Data ---
const locations = [
    { city: "Cyber City", address: "101 Neon Blvd, Sector 7", hours: "Mon-Sun: 12PM - 12AM" },
    { city: "Pixel Plaza", address: "42 Game St, Downtown", hours: "Tue-Sat: 2PM - 1AM" },
];

const locationInfoElement = document.getElementById('location-info');

// Function to generate the HTML for locations
function displayLocations() {
    let html = '<ul>';
    locations.forEach(location => {
        html += `
            <li>
                <h4>${location.city}</h4>
                <p>Address: ${location.address}</p>
                <p>Hours: ${location.hours}</p>
            </li>
        `;
    });
    html += '</ul>';
    locationInfoElement.innerHTML = html;
}

// Call the function to populate the data on page load
displayLocations();

// --- 2. Header Scroll Effect (Optional but good for modern feel) ---
const header = document.querySelector('header');

window.addEventListener('scroll', () => {
    // Add 'scrolled' class if the user scrolls down more than 50px
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// You'd need to add the '.scrolled' CSS for the effect, e.g.:
/*
header.scrolled {
    background: var(--color-dark);
    box-shadow: 0 4px 15px rgba(0, 255, 192, 0.3);
}
*/