// Mobile Menu Toggle
function toggleMenu() {
    const menu = document.getElementById('mobileMenu');
    if (menu.style.display === 'none') {
        menu.style.display = 'block';
    } else {
        menu.style.display = 'none';
    }
}

// WhatsApp Form Submission
function sendToWhatsApp(event) {
    event.preventDefault();

    // The destination WhatsApp number (needs to be updated by the owner)
    // Format: Country Code + Phone Number, e.g., 919876543210
    const WHATSAPP_NUMBER = "910000000000"; 

    // Get Form Values
    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    const location = document.getElementById('location').value;
    const propertyType = document.getElementById('propertyType').value;
    const service = document.getElementById('service').value;
    const date = document.getElementById('date').value;
    const message = document.getElementById('message').value;

    // Construct the WhatsApp Message
    let text = `*New Cleaning Enquiry*%0A%0A`;
    text += `*Name:* ${name}%0A`;
    text += `*Phone:* ${phone}%0A`;
    text += `*Location:* ${location}%0A`;
    text += `*Property Type:* ${propertyType}%0A`;
    text += `*Required Service:* ${service}%0A`;
    
    if (date) {
        text += `*Preferred Date:* ${date}%0A`;
    }
    
    if (message) {
        text += `*Additional Requirements:*%0A${message}%0A`;
    }

    // Open WhatsApp
    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
    window.open(whatsappURL, '_blank');
}

// Sticky Header Box Shadow on Scroll
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 10) {
        header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.05)';
    } else {
        header.style.boxShadow = 'none';
    }
});
