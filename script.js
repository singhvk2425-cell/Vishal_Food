// 1. Search Button Functionality
document.querySelector('.search-bar button').addEventListener('click', function() {
    let query = document.querySelector('.search-bar input').value;
    if(query !== "") {
        alert("Vishal Food is searching for: " + query + "\nKatihar mein best restaurants dhoondhe ja rahe hain...");
    } else {
        alert("Pehle bataiye kya khana hai? (e.g. Pizza, Biryani)");
    }
});

// 2. Cart Button Functionality
let cartCount = 0;
const cartBtn = document.querySelector('.btn-cart');

// Restaurant cards par click karne se cart badhega
document.querySelectorAll('.res-card').forEach(card => {
    card.addEventListener('click', function() {
        cartCount++;
        cartBtn.innerHTML = `<i class="fas fa-shopping-cart"></i> Cart (${cartCount})`;
        
        let restaurantName = this.querySelector('h3').innerText;
        alert(restaurantName + " se item cart mein add ho gaya hai!");
    });
});

// 3. Simple Login Alert
document.querySelector('.btn-login').addEventListener('click', function() {
    let name = prompt("Vishal Food pe swagat hai! Aapka naam kya hai?");
    if(name) {
        alert("Namaste " + name + "! Ab aap order kar sakte hain.");
        this.innerText = "Hi, " + name;
    }
});