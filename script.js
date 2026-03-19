// Price calculation
const prices = {
    'per-match': 5000,
    'per-jam': 20000,
    'rank-push': 50000
};

function calculateTotal() {
    const packageSelect = document.getElementById('package');
    const quantityInput = document.getElementById('quantity');
    const totalPriceElement = document.getElementById('totalPrice');
    const gameSelect = document.getElementById('game');

    const selectedPackage = packageSelect.value;
    const quantity = parseInt(quantityInput.value) || 0;
    const game = gameSelect.value;

    if (selectedPackage && quantity > 0) {
        let price = prices[selectedPackage];
        if (selectedPackage === 'rank-push') {
            price = game === 'Mobile Legends' ? 54000 : 50000;
        }
        const total = price * quantity;
        totalPriceElement.textContent = `Rp ${total.toLocaleString('id-ID')}`;
    } else {
        totalPriceElement.textContent = 'Rp 0';
    }
}

document.getElementById('package').addEventListener('change', calculateTotal);
document.getElementById('quantity').addEventListener('input', calculateTotal);
document.getElementById('game').addEventListener('change', calculateTotal);

// WhatsApp order
document.getElementById('whatsappBtn').addEventListener('click', function() {
    const name = document.getElementById('name').value;
    const gameId = document.getElementById('gameId').value;
    const game = document.getElementById('game').value;
    const packageSelect = document.getElementById('package');
    const quantity = document.getElementById('quantity').value;

    if (!name || !gameId || !game || !packageSelect.value || !quantity) {
        alert('Harap isi semua field!');
        return;
    }

    const packageText = packageSelect.options[packageSelect.selectedIndex].text.split(' - ')[0];
    const message = `Halo Kafka Store, saya mau pesan jasa ${packageText} untuk ${game}, ID saya ${gameId}, jumlah ${quantity}. Apakah bisa dikerjakan?`;

    const whatsappUrl = `https://wa.me/62085810201210?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');

    alert('Pesanan Anda telah dikirim via WhatsApp!');
});

// Game card click to order
document.querySelectorAll('.game-card').forEach(card => {
    card.addEventListener('click', function() {
        const game = this.getAttribute('data-game');
        document.getElementById('game').value = game;
        document.getElementById('order').scrollIntoView({ behavior: 'smooth' });
    });
});

// Scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

document.querySelectorAll('.game-card, .testimonial, .order, .services, .contact').forEach(el => {
    el.classList.add('fade-in');
    observer.observe(el);
});

// Smooth scrolling for navbar links
document.querySelectorAll('.nav-links a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        targetElement.scrollIntoView({
            behavior: 'smooth'
        });
    });
});