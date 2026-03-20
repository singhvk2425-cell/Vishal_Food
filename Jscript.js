// 1. Apna WhatsApp Number yahan likhein (91 ke saath)
const myWhatsAppNumber = "91XXXXXXXXXX"; 

// 2. Cart aur Order Functionality
let cartCount = 0;
let lastOrderedItem = "";

document.querySelectorAll('.res-card').forEach(card => {
    card.addEventListener('click', function() {
        cartCount++;
        lastOrderedItem = this.querySelector('h3').innerText;
        
        const cartBtn = document.querySelector('.btn-cart');
        cartBtn.innerHTML = `<i class="fas fa-shopping-cart"></i> Cart (${cartCount})`;
        
        alert(lastOrderedItem + " cart mein add ho gaya!");
    });
});

// 3. Order Button (Jo WhatsApp par message bhejega)
// Hum maan lete hain ki 'Cart' button hi Final Order button hai
document.querySelector('.btn-cart').addEventListener('click', function() {
    if (cartCount === 0) {
        alert("Pehle kuch select toh kariye!");
        return;
    }

    // Message taiyar karna
    let message = `Hi Vishal Food! %0A%0AMujhe ye order karna hai:%0A- ${lastOrderedItem}%0A%0ATotal Items: ${cartCount}%0A%0AKripya confirm karein!`;

    // WhatsApp API Link banana
    let whatsappURL = `https://wa.me/${myWhatsAppNumber}?text=${message}`;

    // Naye tab mein WhatsApp kholna
    window.open(whatsappURL, '_blank');
});

// 4. Search Alert
document.querySelector('.search-bar button').addEventListener('click', function() {
    let query = document.querySelector('.search-bar input').value;
    alert("Vishal Food '" + query + "' dhoond raha hai...");
});