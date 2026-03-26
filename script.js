// Places Data with local images
const placesData = [
    {
        name: "Communal Ranch (Camp Philips)",
        description: "Vast pineapple plantation with scenic rolling hills, pine trees, and horseback riding adventures.",
        price: "₱50",
        image: "campsite-194-communal-ranch-5299372021796fc85da192caa604e9cc.jpg",
        features: ["Horseback Riding", "Pine Forest", "Picnic Areas"]
    },
    {
        name: "Dahilayan Adventure Park",
        description: "Home to Asia's longest dual zipline, forest roller coaster, and thrilling outdoor activities.",
        price: "₱850",
        image: "Dahilayan Adventure Park.webp",
        features: ["Zipline", "Forest Roller Coaster", "ATV Rides"]
    },
    {
        name: "Mount Kitanglad Range Natural Park",
        description: "Protected ancestral domain featuring majestic peaks, diverse wildlife, and trekking trails.",
        price: "₱200",
        image: "unnamed.jpg",
        features: ["Mountain Trekking", "Bird Watching", "Indigenous Culture"]
    },
    {
        name: "Pineapple Plantation (Camp Philips)",
        description: "Iconic Del Monte pineapple fields with photo-worthy landscapes and fresh fruit treats.",
        price: "₱30",
        image: "Del-Monte-Plantation-Bukidnon-Aerial-View-Project-LUPAD.jpeg",
        features: ["Pineapple Tasting", "Photo Spots", "Souvenir Shop"]
    },
    {
        name: "Cawayan Falls",
        description: "Tiered waterfalls with crystal clear waters, perfect for swimming and nature retreat.",
        price: "₱40",
        image: "Real-01.webp",
        features: ["Swimming", "Nature Trails", "Picnic Spots"]
    },
    {
        name: "Musuan Peak (Mount Musuan)",
        description: "Dormant volcano with panoramic views of Bukidnon's landscapes and sunrise spots.",
        price: "₱20",
        image: "musuanprofile3.jpeg",
        features: ["Hiking", "Sunrise Viewing", "Volcanic Features"]
    }
];

// Render places
function renderPlaces() {
    const placesGrid = document.getElementById('placesGrid');
    if (!placesGrid) return;
    
    placesGrid.innerHTML = placesData.map(place => `
        <div class="place-card">
            <div class="place-image">
                <img src="${place.image}" alt="${place.name}" onerror="this.src='https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=250&fit=crop'">
            </div>
            <div class="place-info">
                <h3>${place.name}</h3>
                <p class="place-desc">${place.description}</p>
                <div class="place-price">💰 Entry: ${place.price}</div>
                <div class="place-features">
                    ${place.features.map(f => `<span class="feature">${f}</span>`).join('')}
                </div>
            </div>
        </div>
    `).join('');
}

// Chatbot responses
function getBotResponse(userMessage) {
    const msg = userMessage.toLowerCase();
    
    if (msg.includes('price') || msg.includes('entrance') || msg.includes('fee')) {
        return "🎟️ Entrance fees vary per place:\n• Communal Ranch: ₱50\n• Dahilayan: ₱850 (activities)\n• Mt. Kitanglad: ₱200\n• Pineapple Plantation: ₱30\n• Cawayan Falls: ₱40\n• Musuan Peak: ₱20\nRound trip packages start at ₱3,999!";
    }
    
    if (msg.includes('best time') || msg.includes('season')) {
        return "📅 Best time to visit Bukidnon is during dry season (November to May). The Kaamulan Festival (February-March) offers vibrant cultural experiences!";
    }
    
    if (msg.includes('package') || msg.includes('round trip')) {
        return "🚐 Our round trip packages include:\n• 6 Places Day Tour: ₱3,999\n• 3-Day Extended Tour: ₱4,500\n• Private Group (up to 6 pax): ₱6,200\nIncludes transfers, guide, and itinerary!";
    }
    
    if (msg.includes('culture') || msg.includes('indigenous')) {
        return "🏺 Bukidnon is home to 7 indigenous groups. Experience their culture through the Kaamulan Festival, traditional dances, and visits to tribal communities.";
    }
    
    if (msg.includes('food') || msg.includes('eat')) {
        return "🍴 Must-try: Binaki (steamed corn cake), Pineapple products, fresh coffee, and Inasal na Manok!";
    }
    
    return "🌄 I can help you with place prices, best travel season, tour packages, local culture, or food recommendations. What would you like to know about Bukidnon?";
}

// Chatbot functionality
let chatOpen = true;

function initChatbot() {
    const chatbotBody = document.getElementById('chatbotBody');
    const toggleBtn = document.getElementById('toggleChat');
    const sendBtn = document.getElementById('sendChat');
    const chatInput = document.getElementById('chatInput');
    const chatMessages = document.getElementById('chatMessages');
    
    if (!toggleBtn || !sendBtn) return;
    
    toggleBtn.addEventListener('click', () => {
        chatOpen = !chatOpen;
        chatbotBody.style.display = chatOpen ? 'flex' : 'none';
        toggleBtn.innerHTML = chatOpen ? '<i class="fas fa-chevron-down"></i>' : '<i class="fas fa-chevron-up"></i>';
    });
    
    function addMessage(text, isUser) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${isUser ? 'user' : 'bot'}`;
        messageDiv.innerHTML = `<div class="message-content">${text.replace(/\n/g, '<br>')}</div>`;
        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
    
    function handleSend() {
        const message = chatInput.value.trim();
        if (!message) return;
        
        addMessage(message, true);
        chatInput.value = '';
        
        setTimeout(() => {
            const response = getBotResponse(message);
            addMessage(response, false);
        }, 300);
    }
    
    sendBtn.addEventListener('click', handleSend);
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSend();
    });
}

// Mobile menu toggle
function initMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }
}

// Modal functionality
function initModal() {
    const modal = document.getElementById('bookModal');
    const bookBtn = document.querySelector('.book-now-btn');
    const closeModal = document.querySelector('.close-modal');
    const bookingForm = document.getElementById('bookingForm');
    
    if (bookBtn) {
        bookBtn.addEventListener('click', (e) => {
            e.preventDefault();
            modal.style.display = 'flex';
        });
    }
    
    if (closeModal) {
        closeModal.addEventListener('click', () => {
            modal.style.display = 'none';
        });
    }
    
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
    
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('✅ Booking request sent! Our team will contact you within 24 hours.');
            modal.style.display = 'none';
            bookingForm.reset();
        });
    }
}

// Contact form handler
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('📩 Message sent! We\'ll get back to you soon.');
            contactForm.reset();
        });
    }
}

// Smooth scroll for nav links
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const target = this.getAttribute('href');
            if (target === '#book') return;
            if (target !== '#' && target !== '') {
                const element = document.querySelector(target);
                if (element) {
                    e.preventDefault();
                    element.scrollIntoView({ behavior: 'smooth' });
                    // Close mobile menu if open
                    const navLinks = document.querySelector('.nav-links');
                    if (navLinks.classList.contains('active')) {
                        navLinks.classList.remove('active');
                    }
                }
            }
        });
    });
}

// Initialize all
document.addEventListener('DOMContentLoaded', () => {
    renderPlaces();
    initChatbot();
    initMobileMenu();
    initModal();
    initContactForm();
    initSmoothScroll();
});