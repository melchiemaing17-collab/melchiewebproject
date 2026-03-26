// ==================== DATA ====================
const placesData = [
    { name: "Communal Ranch (Camp Philips)", price: 50, description: "Vast pineapple plantation with scenic rolling hills" },
    { name: "Dahilayan Adventure Park", price: 850, description: "Home to Asia's longest dual zipline" },
    { name: "Mount Kitanglad Range Natural Park", price: 200, description: "Protected ancestral domain with majestic peaks" },
    { name: "Pineapple Plantation", price: 30, description: "Iconic Del Monte pineapple fields" },
    { name: "Cawayan Falls", price: 40, description: "Tiered waterfalls with crystal clear waters" },
    { name: "Musuan Peak", price: 20, description: "Dormant volcano with panoramic views" }
];

const hotelsData = [
    { name: "The Farm at Carpenter Hill", price: "₱3,500/night", rating: 4.5, image: "hotels/371830100.jpg", features: "Garden views, restaurant, spa" },
    { name: "Pine Hills Hotel", price: "₱2,800/night", rating: 4.2, image: "hotels/in-front-parking-lot.jpg", features: "Mountain view, free breakfast" },
    { name: "Valencia Country Hotel", price: "₱2,500/night", rating: 4.0, image: "hotels/caption.jpg", features: "City center, pool, restaurant" },
    { name: "Dahilayan Forest Park Resort", price: "₱4,200/night", rating: 4.6, image: "hotels/7c172a8869f89606862ab8390a153096.png", features: "Adventure park access, cottages" },
    { name: "Ororama Supermart & Hotel", price: "₱1,800/night", rating: 3.8, image: "hotels/695303530.jpg", features: "Budget friendly, shopping mall" },
    { name: "Mabel's Haven", price: "₱2,200/night", rating: 4.3, image: "hotels/481986997_1251794239638358_2490786323769123333_n.jpg", features: "Homestay, family friendly" }
];

const restaurantsData = [
    { name: "Cafe sa Bukid", cuisine: "Filipino, American", price: "₱200-500", image: "resto/images.jpg", specialty: "Pineapple rice, grilled chicken" },
    { name: "The Ridge Cafe", cuisine: "Filipino, International", price: "₱250-600", image: "resto/images (1).jpg", specialty: "Coffee, pasta, mountain view" },
    { name: "Kuse Nature's Village", cuisine: "Filipino", price: "₱300-700", image: "resto/482226498_1251794229638359_8182386665335889886_n.jpg", specialty: "Native dishes, bulalo" },
    { name: "Pineapple Farm Cafe", cuisine: "Filipino, Desserts", price: "₱150-400", image: "Del-Monte-Plantation-Bukidnon-Aerial-View-Project-LUPAD.jpeg", specialty: "Pineapple pie, fresh juice" },
    { name: "El Viente Restobar", cuisine: "Spanish, Filipino", price: "₱300-800", image: "resto/life-is-better-on-the.jpg", specialty: "Paella, tapas, cocktails" },
    { name: "Bugsay Garden Cafe", cuisine: "Filipino, Asian", price: "₱200-500", image: "resto/Bugsay-Seafood-Restaurant-Uptown-Branch-acoustic-3-1440x1440.png", specialty: "Seafood, garden dining" }
];

const foodsData = [
    { name: "Binaki", description: "Steamed corn cake wrapped in corn husk", price: "₱15-25", image: "food/1-Binaki-or-steamed-corn-cake-is-a-popular-snack-in-Northern-Mindanao.-It-is-available-in-plain-and-with-flavors-like-chocolate.-Photo-from-ATI-Northern-Mindanao.jpg" },
    { name: "Pineapple Products", description: "Fresh pineapple, jam, pie, and candies", price: "₱50-200", image: "food/images.jpg" },
    { name: "Inasal na Manok", description: "Grilled chicken marinated in native spices", price: "₱120-250", image: "food/a093a8930f4f4e8e8bb7237998a54957.jpg" },
    { name: "Bulalo", description: "Beef marrow stew with vegetables", price: "₱250-400", image: "food/bu3317447599_httpss.mj_.runZ7X5TGz4aEs_top_down_view_of_Photore_e08800a8-7f4d-47bc-a77c-3f50b668b473_0.webp" },
    { name: "Kaamulan Coffee", description: "Locally grown Arabica coffee", price: "₱50-150", image: "food/images (1).jpg" },
    { name: "Humba", description: "Braised pork belly with banana blossoms", price: "₱150-300", image: "food/pork-humba-recipe-01.jpg" }
];

// Price multipliers for different traveler types
const PRICE_MULTIPLIERS = {
    adult: 1.0,
    senior: 0.8,  // 20% discount
    child: 0.5,   // 50% discount
    infant: 0     // Free
};

// Package names for display
const PACKAGE_NAMES = {
    standard: "Standard Round Trip (All 6 Places)",
    deluxe: "Deluxe Round Trip w/ Meals",
    premium: "Premium Round Trip w/ Hotel Accommodation"
};

// Package prices
const PACKAGE_PRICES = {
    standard: 3999,
    deluxe: 5499,
    premium: 7999
};

// ==================== HELPER FUNCTIONS ====================
function formatCurrency(amount) {
    if (amount === undefined || amount === null || isNaN(amount) || amount === '') {
        return '₱0';
    }
    const numAmount = Number(amount);
    if (isNaN(numAmount)) {
        return '₱0';
    }
    return new Intl.NumberFormat('en-PH', { 
        style: 'currency', 
        currency: 'PHP', 
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(numAmount);
}

// ==================== RENDER FUNCTIONS ====================
function renderPlacesCheckboxes() {
    const container = document.getElementById('placesCheckboxes');
    if (!container) return;
    
    container.innerHTML = placesData.map(place => `
        <label class="place-checkbox">
            <input type="checkbox" value="${place.name}" data-price="${place.price}">
            <span>${place.name}</span>
            <span class="place-price">${formatCurrency(place.price)}</span>
        </label>
    `).join('');
}

function renderBookingHotels() {
    const container = document.getElementById('bookingHotelsGrid');
    if (!container) return;
    
    container.innerHTML = hotelsData.map(hotel => `
        <div class="hotel-card">
            <div class="hotel-image">
                <img src="${hotel.image}" alt="${hotel.name}" onerror="this.src='https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=250&fit=crop'">
            </div>
            <div class="hotel-info">
                <h3>${hotel.name}</h3>
                <div class="hotel-price">${hotel.price}</div>
                <div class="hotel-rating">
                    ${'★'.repeat(Math.floor(hotel.rating))}${'☆'.repeat(5 - Math.floor(hotel.rating))} ${hotel.rating}
                </div>
                <p class="hotel-features">${hotel.features}</p>
            </div>
        </div>
    `).join('');
}

function renderBookingRestaurants() {
    const container = document.getElementById('bookingRestaurantsGrid');
    if (!container) return;
    
    container.innerHTML = restaurantsData.map(restaurant => `
        <div class="restaurant-card">
            <div class="restaurant-image">
                <img src="${restaurant.image}" alt="${restaurant.name}" onerror="this.src='https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=250&fit=crop'">
            </div>
            <div class="restaurant-info">
                <h3>${restaurant.name}</h3>
                <div class="restaurant-cuisine">${restaurant.cuisine}</div>
                <div class="restaurant-price">Price Range: ${restaurant.price}</div>
                <p>⭐ Specialty: ${restaurant.specialty}</p>
            </div>
        </div>
    `).join('');
}

function renderBookingFoods() {
    const container = document.getElementById('bookingFoodsGrid');
    if (!container) return;
    
    container.innerHTML = foodsData.map(food => `
        <div class="food-card">
            <div class="food-image">
                <img src="${food.image}" alt="${food.name}" onerror="this.src='https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=250&fit=crop'">
            </div>
            <div class="food-info">
                <h3>${food.name}</h3>
                <p class="food-desc">${food.description}</p>
                <div class="food-price">${food.price}</div>
            </div>
        </div>
    `).join('');
}

// ==================== CALCULATION FUNCTION ====================
function calculateTotal() {
    const bookingType = document.getElementById('bookingType').value;
    const adults = parseInt(document.getElementById('adults').value) || 0;
    const seniors = parseInt(document.getElementById('seniors').value) || 0;
    const children = parseInt(document.getElementById('children').value) || 0;
    const infants = parseInt(document.getElementById('infants').value) || 0;
    
    let basePrice = 0;
    let breakdown = [];
    let selectedItems = [];
    
    // Calculate base price based on booking type
    if (bookingType === 'places') {
        const selectedPlaces = document.querySelectorAll('#placesCheckboxes input:checked');
        if (selectedPlaces.length > 0) {
            selectedPlaces.forEach(place => {
                const price = parseFloat(place.dataset.price);
                if (!isNaN(price)) {
                    basePrice += price;
                    selectedItems.push(`${place.value} (${formatCurrency(price)})`);
                }
            });
            if (basePrice > 0) {
                breakdown.push({ 
                    item: `Selected Places (${selectedPlaces.length} locations)`, 
                    amount: basePrice, 
                    isBase: true,
                    details: selectedItems
                });
            }
        }
    } else if (bookingType === 'package') {
        const packageType = document.getElementById('packageType').value;
        basePrice = PACKAGE_PRICES[packageType] || 0;
        
        if (basePrice > 0) {
            breakdown.push({ 
                item: PACKAGE_NAMES[packageType], 
                amount: basePrice, 
                isBase: true,
                details: [`Base Package Price: ${formatCurrency(basePrice)}`]
            });
        }
    }
    
    // If no base price or no travelers, return zero
    const totalTravelers = adults + seniors + children + infants;
    if (basePrice === 0 || totalTravelers === 0) {
        return { total: 0, breakdown: [], basePrice: 0, selectedItems: [], regularTotal: 0, totalSavings: 0, hasSelection: false };
    }
    
    // Calculate per person with discounts
    const adultTotal = adults * basePrice * PRICE_MULTIPLIERS.adult;
    const seniorTotal = seniors * basePrice * PRICE_MULTIPLIERS.senior;
    const childTotal = children * basePrice * PRICE_MULTIPLIERS.child;
    const infantTotal = infants * basePrice * PRICE_MULTIPLIERS.infant;
    
    const grandTotal = adultTotal + seniorTotal + childTotal + infantTotal;
    
    // Calculate savings
    const regularTotal = (adults + seniors + children + infants) * basePrice;
    const totalSavings = regularTotal - grandTotal;
    
    // Add traveler breakdown
    if (adults > 0) {
        breakdown.push({ 
            item: `Adults (${adults} × ${formatCurrency(basePrice)})`, 
            amount: adultTotal,
            discount: "0%",
            savings: 0
        });
    }
    if (seniors > 0) {
        const seniorDiscount = basePrice * 0.2;
        breakdown.push({ 
            item: `Seniors (${seniors} × ${formatCurrency(basePrice)} - 20% off)`, 
            amount: seniorTotal,
            discount: "20%",
            savings: seniors * seniorDiscount
        });
    }
    if (children > 0) {
        const childDiscount = basePrice * 0.5;
        breakdown.push({ 
            item: `Children (${children} × ${formatCurrency(basePrice)} - 50% off)`, 
            amount: childTotal,
            discount: "50%",
            savings: children * childDiscount
        });
    }
    if (infants > 0) {
        breakdown.push({ 
            item: `Infants (${infants} × Free)`, 
            amount: 0,
            discount: "100%",
            savings: infants * basePrice
        });
    }
    
    return { total: grandTotal, breakdown, basePrice, selectedItems, regularTotal, totalSavings, hasSelection: true };
}

// ==================== UPDATE SUMMARY ====================
function updateSummary() {
    const fullName = document.getElementById('fullName').value.trim();
    const travelDate = document.getElementById('travelDate').value;
    const bookingType = document.getElementById('bookingType').value;
    const adults = parseInt(document.getElementById('adults').value) || 0;
    const seniors = parseInt(document.getElementById('seniors').value) || 0;
    const children = parseInt(document.getElementById('children').value) || 0;
    const infants = parseInt(document.getElementById('infants').value) || 0;
    
    const summaryContent = document.getElementById('summaryContent');
    const priceBreakdown = document.getElementById('priceBreakdown');
    const breakdownDetails = document.getElementById('breakdownDetails');
    const totalAmountSpan = document.getElementById('totalAmount');
    
    // Validate required fields
    if (!fullName || !travelDate || !bookingType) {
        summaryContent.innerHTML = '<p class="summary-placeholder">⚠️ Please fill in your name and travel date</p>';
        priceBreakdown.classList.add('hidden');
        totalAmountSpan.textContent = '₱0';
        return;
    }
    
    const totalTravelers = adults + seniors + children;
    if (totalTravelers === 0) {
        summaryContent.innerHTML = '<p class="summary-placeholder">⚠️ Please add at least one traveler (Adult, Senior, or Child)</p>';
        priceBreakdown.classList.add('hidden');
        totalAmountSpan.textContent = '₱0';
        return;
    }
    
    const { total, breakdown, selectedItems, regularTotal, totalSavings, hasSelection } = calculateTotal();
    
    // Check if places or package is selected
    if (bookingType === 'places') {
        const selectedCount = document.querySelectorAll('#placesCheckboxes input:checked').length;
        if (selectedCount === 0) {
            summaryContent.innerHTML = '<p class="summary-placeholder">⚠️ Please select at least one place to visit</p>';
            priceBreakdown.classList.add('hidden');
            totalAmountSpan.textContent = '₱0';
            return;
        }
    }
    
    if (!hasSelection || total === 0) {
        if (bookingType === 'package') {
            summaryContent.innerHTML = '<p class="summary-placeholder">⚠️ Please select a package</p>';
        } else if (bookingType !== 'places') {
            summaryContent.innerHTML = '<p class="summary-placeholder">⚠️ Please select a booking type</p>';
        }
        priceBreakdown.classList.add('hidden');
        totalAmountSpan.textContent = '₱0';
        return;
    }
    
    // Update summary content with booking details
    let bookingDetailsHTML = `
        <div class="summary-details">
            <div class="summary-section">
                <h4><i class="fas fa-user-circle"></i> Traveler Information</h4>
                <p><strong>Name:</strong> ${escapeHtml(fullName)}</p>
                <p><strong>Travel Date:</strong> ${travelDate}</p>
            </div>
            <div class="summary-section">
                <h4><i class="fas fa-ticket-alt"></i> Booking Details</h4>
                <p><strong>Booking Type:</strong> ${bookingType === 'places' ? '🎯 Specific Places' : '🚐 Round Trip Package'}</p>
    `;
    
    if (bookingType === 'places' && selectedItems && selectedItems.length > 0) {
        bookingDetailsHTML += `
            <p><strong>Selected Places:</strong></p>
            <ul class="selected-places-list">
                ${selectedItems.map(item => `<li>${escapeHtml(item)}</li>`).join('')}
            </ul>
        `;
    } else if (bookingType === 'package') {
        const packageType = document.getElementById('packageType').value;
        const packageName = PACKAGE_NAMES[packageType] || "Round Trip Package";
        bookingDetailsHTML += `<p><strong>Package:</strong> ${packageName}</p>`;
    }
    
    bookingDetailsHTML += `
                <p><strong>Travelers:</strong> ${adults} Adult(s), ${seniors} Senior(s), ${children} Child(ren), ${infants} Infant(s)</p>
            </div>
        </div>
    `;
    
    summaryContent.innerHTML = bookingDetailsHTML;
    
    // Build price breakdown with detailed amounts
    let breakdownHTML = '';
    
    breakdown.forEach(item => {
        if (item.amount !== undefined && !isNaN(item.amount)) {
            breakdownHTML += `
                <div class="breakdown-item">
                    <div class="breakdown-item-left">
                        <span class="breakdown-name">${escapeHtml(item.item)}</span>
                        ${item.details ? `<div class="breakdown-details">${item.details.map(d => escapeHtml(d)).join(', ')}</div>` : ''}
                        ${item.discount ? `<span class="discount-badge">${item.discount} OFF</span>` : ''}
                    </div>
                    <div class="breakdown-item-right">
                        <span class="breakdown-amount">${formatCurrency(item.amount)}</span>
                        ${item.savings > 0 ? `<span class="savings-amount">Save ${formatCurrency(item.savings)}</span>` : ''}
                    </div>
                </div>
            `;
        }
    });
    
    // Add regular price comparison if there are savings
    if (totalSavings > 0 && regularTotal > 0) {
        breakdownHTML += `
            <div class="breakdown-item comparison-item">
                <div class="breakdown-item-left">
                    <span class="breakdown-name">Regular Price (without discounts)</span>
                </div>
                <div class="breakdown-item-right">
                    <span class="breakdown-amount strikethrough">${formatCurrency(regularTotal)}</span>
                </div>
            </div>
            <div class="breakdown-item savings-item">
                <div class="breakdown-item-left">
                    <span class="breakdown-name">💰 Total Savings</span>
                </div>
                <div class="breakdown-item-right">
                    <span class="savings-highlight">- ${formatCurrency(totalSavings)}</span>
                </div>
            </div>
        `;
    }
    
    breakdownDetails.innerHTML = breakdownHTML;
    totalAmountSpan.textContent = formatCurrency(total);
    priceBreakdown.classList.remove('hidden');
}

// Simple escape function to prevent XSS
function escapeHtml(str) {
    if (!str) return '';
    return str.replace(/[&<>]/g, function(m) {
        if (m === '&') return '&amp;';
        if (m === '<') return '&lt;';
        if (m === '>') return '&gt;';
        return m;
    });
}

// ==================== TOGGLE BOOKING TYPE ====================
function toggleBookingType() {
    const bookingType = document.getElementById('bookingType').value;
    const placesSelection = document.getElementById('placesSelection');
    const packageSelection = document.getElementById('packageSelection');
    
    if (bookingType === 'places') {
        placesSelection.classList.remove('hidden');
        packageSelection.classList.add('hidden');
    } else if (bookingType === 'package') {
        placesSelection.classList.add('hidden');
        packageSelection.classList.remove('hidden');
    } else {
        placesSelection.classList.add('hidden');
        packageSelection.classList.add('hidden');
    }
    
    updateSummary();
}

// ==================== HANDLE FORM SUBMISSION ====================
function handleBookingSubmit(e) {
    e.preventDefault();
    
    const fullName = document.getElementById('fullName').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const travelDate = document.getElementById('travelDate').value;
    const bookingType = document.getElementById('bookingType').value;
    const specialRequests = document.getElementById('specialRequests').value;
    
    if (!fullName || !email || !phone || !travelDate || !bookingType) {
        alert('❌ Please fill in all required fields');
        return;
    }
    
    const { total, breakdown, selectedItems } = calculateTotal();
    const adults = parseInt(document.getElementById('adults').value) || 0;
    const seniors = parseInt(document.getElementById('seniors').value) || 0;
    const children = parseInt(document.getElementById('children').value) || 0;
    const infants = parseInt(document.getElementById('infants').value) || 0;
    
    if (total === 0 || isNaN(total)) {
        alert('❌ Please select at least one place or package and specify at least one traveler');
        return;
    }
    
    // Build confirmation message
    let confirmationMessage = `✅ BOOKING CONFIRMED!\n\n`;
    confirmationMessage += `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`;
    confirmationMessage += `📋 BOOKING DETAILS\n`;
    confirmationMessage += `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`;
    confirmationMessage += `Name: ${fullName}\n`;
    confirmationMessage += `Email: ${email}\n`;
    confirmationMessage += `Phone: ${phone}\n`;
    confirmationMessage += `Travel Date: ${travelDate}\n\n`;
    
    confirmationMessage += `🎯 BOOKING TYPE: ${bookingType === 'places' ? 'Specific Places' : 'Round Trip Package'}\n`;
    
    if (bookingType === 'places' && selectedItems && selectedItems.length > 0) {
        confirmationMessage += `Selected Places:\n`;
        selectedItems.forEach(item => {
            confirmationMessage += `  • ${item}\n`;
        });
        confirmationMessage += `\n`;
    } else if (bookingType === 'package') {
        const packageType = document.getElementById('packageType').value;
        const packageName = PACKAGE_NAMES[packageType] || "Round Trip Package";
        confirmationMessage += `Package: ${packageName}\n\n`;
    }
    
    confirmationMessage += `👥 TRAVELERS:\n`;
    if (adults > 0) confirmationMessage += `  • Adults: ${adults}\n`;
    if (seniors > 0) confirmationMessage += `  • Seniors (20% off): ${seniors}\n`;
    if (children > 0) confirmationMessage += `  • Children (50% off): ${children}\n`;
    if (infants > 0) confirmationMessage += `  • Infants (Free): ${infants}\n`;
    
    confirmationMessage += `\n💰 TOTAL AMOUNT: ${formatCurrency(total)}\n`;
    
    if (specialRequests) {
        confirmationMessage += `\n📝 Special Requests: ${specialRequests}\n`;
    }
    
    confirmationMessage += `\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`;
    confirmationMessage += `📧 Confirmation will be sent to ${email}\n`;
    confirmationMessage += `📞 Contact us: +63 912 345 6789\n`;
    confirmationMessage += `🙏 Thank you for booking with Bukidnon Round Trip!`;
    
    alert(confirmationMessage);
    
    // Reset form (optional - you can comment this out if you don't want to reset)
    document.getElementById('bookingForm').reset();
    document.getElementById('adults').value = 1;
    document.getElementById('seniors').value = 0;
    document.getElementById('children').value = 0;
    document.getElementById('infants').value = 0;
    document.getElementById('summaryContent').innerHTML = '<p class="summary-placeholder">Fill out the form to see your booking summary</p>';
    document.getElementById('priceBreakdown').classList.add('hidden');
    document.getElementById('totalAmount').textContent = '₱0';
    toggleBookingType();
}

// ==================== EVENT LISTENERS ====================
function initEventListeners() {
    const bookingType = document.getElementById('bookingType');
    const adultsInput = document.getElementById('adults');
    const seniorsInput = document.getElementById('seniors');
    const childrenInput = document.getElementById('children');
    const infantsInput = document.getElementById('infants');
    const packageType = document.getElementById('packageType');
    const placesCheckboxes = document.getElementById('placesCheckboxes');
    const fullNameInput = document.getElementById('fullName');
    const travelDateInput = document.getElementById('travelDate');
    const emailInput = document.getElementById('email');
    const phoneInput = document.getElementById('phone');
    
    if (bookingType) bookingType.addEventListener('change', toggleBookingType);
    if (adultsInput) adultsInput.addEventListener('input', updateSummary);
    if (seniorsInput) seniorsInput.addEventListener('input', updateSummary);
    if (childrenInput) childrenInput.addEventListener('input', updateSummary);
    if (infantsInput) infantsInput.addEventListener('input', updateSummary);
    if (packageType) packageType.addEventListener('change', updateSummary);
    if (placesCheckboxes) placesCheckboxes.addEventListener('change', updateSummary);
    if (fullNameInput) fullNameInput.addEventListener('input', updateSummary);
    if (travelDateInput) travelDateInput.addEventListener('input', updateSummary);
    if (emailInput) emailInput.addEventListener('input', updateSummary);
    if (phoneInput) phoneInput.addEventListener('input', updateSummary);
    
    const form = document.getElementById('bookingForm');
    if (form) form.addEventListener('submit', handleBookingSubmit);
}

// ==================== MOBILE MENU ====================
function initMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            if (navLinks) navLinks.classList.toggle('active');
        });
    }
}

// ==================== INITIALIZE ====================
document.addEventListener('DOMContentLoaded', () => {
    renderPlacesCheckboxes();
    renderBookingHotels();
    renderBookingRestaurants();
    renderBookingFoods();
    initEventListeners();
    initMobileMenu();
    toggleBookingType();
});