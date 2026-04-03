// Data Storage
let cars = JSON.parse(localStorage.getItem('carInventory')) || [];
let students = JSON.parse(localStorage.getItem('students')) || [];
let likes = JSON.parse(localStorage.getItem('carLikes')) || {};
let editingIndex = -1;

// Admin Credentials
const ADMIN_CREDENTIALS = {
    username: 'admin',
    password: 'admin123'
};

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    showSection('home');
    displayCars();
    initializeVideoFeed();
});

// YouTube Corner Functions
function initializeVideoFeed() {
    // YouTube video is embedded and auto-plays
    console.log('YouTube video initialized');
}

function closeYouTube() {
    const youtubeCorner = document.getElementById('youtubeCorner');
    if (youtubeCorner) {
        youtubeCorner.style.transform = 'translateX(100%)';
        setTimeout(() => {
            youtubeCorner.style.display = 'none';
        }, 300);
    }
}

// Show YouTube corner again
function showYouTube() {
    const youtubeCorner = document.getElementById('youtubeCorner');
    if (youtubeCorner) {
        youtubeCorner.style.display = 'block';
        youtubeCorner.style.transform = 'translateX(0)';
    }
}

// Navigation
function showSection(sectionName) {
    // Update active nav link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.classList.remove('active');
    });
    
    // Find and activate the corresponding nav link
    const activeLink = document.querySelector(`[onclick="showSection('${sectionName}')"]`);
    if (activeLink) {
        activeLink.classList.add('active');
    }
    
    // Update active section
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    document.getElementById(sectionName).classList.add('active');
    
    if (sectionName === 'cars') {
        displayCars();
    }
}

// Contact Form
document.getElementById('contactUsForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = {
        name: document.getElementById('contactName').value,
        email: document.getElementById('contactEmail').value,
        phone: document.getElementById('contactPhone').value,
        subject: document.getElementById('contactSubject').value,
        message: document.getElementById('contactMessage').value
    };
    
    // Simulate sending contact form
    const emailBody = `Contact Form Submission\n\nName: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nSubject: ${formData.subject}\nMessage: ${formData.message}`;
    const mailtoLink = `mailto:info@carmanagement.com?subject=Contact Form - ${formData.subject}&body=${encodeURIComponent(emailBody)}`;
    window.location.href = mailtoLink;
    
    alert('Thank you for your message. We will contact you soon.');
    this.reset();
});

// Car Display (Public)
function displayCars() {
    const carListings = document.getElementById('carListings');
    
    if (cars.length === 0) {
        carListings.innerHTML = '<div class="card">No cars available</div>';
        return;
    }
    
    carListings.innerHTML = cars.map((car, index) => `
        <div class="car-card">
            <div class="car-image">
                ${car.pictureUrl ? 
                    `<img src="${car.pictureUrl}" alt="${car.carName}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                     <div class="placeholder-image" style="display: none;">No Image</div>` :
                    `<div class="placeholder-image">No Image</div>`
                }
            </div>
            <div class="car-content">
                <div class="car-name">${car.carName}</div>
                <div class="car-details">
                    <div class="detail-item">
                        <span class="detail-label">Mileage:</span> ${car.mileage.toLocaleString()} miles
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Year:</span> ${car.year}
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Condition:</span> ${car.condition}
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Accident:</span> 
                        <span class="${car.accident === 'Yes' ? 'accident-yes' : 'accident-no'}">${car.accident}</span>
                    </div>
                </div>
                <div class="car-actions">
                    <button class="like-btn ${likes[index] ? 'liked' : ''}" onclick="toggleLike(${index})">
                        ❤️ ${likes[index] || 0} Likes
                    </button>
                    <button class="contact-btn" onclick="openContactModal('${car.carName}')">
                        Contact Us
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Like Functionality
function toggleLike(carIndex) {
    const userLikeKey = `user_liked_${carIndex}`;
    const hasLiked = localStorage.getItem(userLikeKey);
    
    if (hasLiked) {
        likes[carIndex] = Math.max(0, (likes[carIndex] || 0) - 1);
        localStorage.removeItem(userLikeKey);
    } else {
        likes[carIndex] = (likes[carIndex] || 0) + 1;
        localStorage.setItem(userLikeKey, 'true');
    }
    
    localStorage.setItem('carLikes', JSON.stringify(likes));
    displayCars();
    displayAdminCars();
    displayMostLikedCar();
}

// Contact Modal
const modal = document.getElementById('contactModal');
const closeBtn = document.querySelector('.close');

closeBtn.addEventListener('click', function() {
    modal.style.display = 'none';
});

window.addEventListener('click', function(e) {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});

function openContactModal(carName) {
    document.getElementById('selectedCar').value = carName;
    modal.style.display = 'block';
}

document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const carName = document.getElementById('selectedCar').value;
    const phone = document.getElementById('userPhone').value;
    const email = document.getElementById('userEmail').value;
    
    const emailBody = `New inquiry for ${carName}\\n\\nCustomer Details:\\nPhone: ${phone}\\nEmail: ${email}`;
    const mailtoLink = `mailto:adminmail@example.com?subject=Car Inquiry - ${carName}&body=${encodeURIComponent(emailBody)}`;
    window.location.href = mailtoLink;
    
    alert('Your inquiry has been sent!');
    modal.style.display = 'none';
    this.reset();
});

// Admin Login
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
        document.getElementById('loginSection').style.display = 'none';
        document.getElementById('adminSection').style.display = 'block';
        displayAdminCars();
        displayMostLikedCar();

    } else {
        alert('Invalid credentials! Use username: admin, password: admin123');
    }
});

// Admin Logout
document.getElementById('logoutBtn').addEventListener('click', function() {
    document.getElementById('loginSection').style.display = 'block';
    document.getElementById('adminSection').style.display = 'none';
    document.getElementById('loginForm').reset();
});

// Car Management
document.getElementById('carForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const car = {
        carName: document.getElementById('carName').value,
        mileage: parseInt(document.getElementById('mileage').value),
        year: parseInt(document.getElementById('year').value),
        condition: document.getElementById('condition').value,
        accident: document.getElementById('accident').value,
        pictureUrl: document.getElementById('pictureUrl').value || ''
    };
    
    if (editingIndex >= 0) {
        cars[editingIndex] = car;
        editingIndex = -1;
        resetForm();
    } else {
        cars.push(car);
    }
    
    localStorage.setItem('carInventory', JSON.stringify(cars));
    displayAdminCars();
    displayCars();
    displayMostLikedCar();
    document.getElementById('carForm').reset();
});

document.getElementById('cancelBtn').addEventListener('click', function() {
    resetForm();
});

function displayAdminCars() {
    const adminCarsList = document.getElementById('adminCarsList');
    
    if (cars.length === 0) {
        adminCarsList.innerHTML = '<div>No cars in inventory</div>';
        return;
    }
    
    adminCarsList.innerHTML = cars.map((car, index) => `
        <div class="car-item">
            <div class="car-image">
                ${car.pictureUrl ? 
                    `<img src="${car.pictureUrl}" alt="${car.carName}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                     <div class="placeholder-image" style="display: none;">No Image</div>` :
                    `<div class="placeholder-image">No Image</div>`
                }
            </div>
            <div class="car-details">
                <div class="car-name">${car.carName}</div>
                <div class="car-info">
                    <div><strong>Mileage:</strong> ${car.mileage.toLocaleString()} miles</div>
                    <div><strong>Year:</strong> ${car.year}</div>
                    <div><strong>Condition:</strong> ${car.condition}</div>
                    <div><strong>Accident:</strong> <span class="${car.accident === 'Yes' ? 'accident-yes' : 'accident-no'}">${car.accident}</span></div>
                    <div><strong>Likes:</strong> ${likes[index] || 0}</div>
                </div>
            </div>
            <div class="car-actions">
                <button class="edit-btn" onclick="editCar(${index})">Edit</button>
                <button class="delete-btn" onclick="deleteCar(${index})">Delete</button>
            </div>
        </div>
    `).join('');
}

function editCar(index) {
    const car = cars[index];
    document.getElementById('carName').value = car.carName;
    document.getElementById('mileage').value = car.mileage;
    document.getElementById('year').value = car.year;
    document.getElementById('condition').value = car.condition;
    document.getElementById('accident').value = car.accident;
    document.getElementById('pictureUrl').value = car.pictureUrl;
    
    editingIndex = index;
    document.getElementById('formTitle').textContent = 'Edit Car';
    document.getElementById('submitBtn').textContent = 'Update Car';
    document.getElementById('cancelBtn').style.display = 'inline-block';
}

function deleteCar(index) {
    if (confirm('Are you sure you want to delete this car?')) {
        cars.splice(index, 1);
        localStorage.setItem('carInventory', JSON.stringify(cars));
        displayAdminCars();
        displayCars();
        displayMostLikedCar();
    }
}

function resetForm() {
    editingIndex = -1;
    document.getElementById('formTitle').textContent = 'Add New Car';
    document.getElementById('submitBtn').textContent = 'Add Car';
    document.getElementById('cancelBtn').style.display = 'none';
    document.getElementById('carForm').reset();
}

function displayMostLikedCar() {
    const mostLikedDiv = document.getElementById('mostLikedCar');
    if (!mostLikedDiv) return;
    
    if (cars.length === 0) {
        mostLikedDiv.innerHTML = '<div><strong>Most Liked Car:</strong> No cars available</div>';
        return;
    }
    
    let maxLikes = 0;
    let mostLikedIndex = -1;
    
    Object.keys(likes).forEach(index => {
        if (likes[index] > maxLikes) {
            maxLikes = likes[index];
            mostLikedIndex = parseInt(index);
        }
    });
    
    if (mostLikedIndex >= 0 && cars[mostLikedIndex]) {
        mostLikedDiv.innerHTML = `<div><strong>Most Liked Car:</strong> ${cars[mostLikedIndex].carName} (${maxLikes} likes)</div>`;
    } else {
        mostLikedDiv.innerHTML = '<div><strong>Most Liked Car:</strong> No likes yet</div>';
    }
}