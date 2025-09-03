// Restaurant Menu JavaScript

// Add smooth page load animation
document.addEventListener("DOMContentLoaded", function () {
  // Fade in effect for menu items
  const menuItems = document.querySelectorAll(".menu-item");

  menuItems.forEach((item, index) => {
    item.style.opacity = "0";
    item.style.transform = "translateY(20px)";
    item.style.transition = "opacity 0.6s ease, transform 0.6s ease";

    setTimeout(() => {
      item.style.opacity = "1";
      item.style.transform = "translateY(0)";
    }, 200 + index * 100);
  });

  // Add hover sound effect (optional)
  const audioContext = new (window.AudioContext || window.webkitAudioContext)();

  function playHoverSound() {
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
    oscillator.type = "sine";

    gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(
      0.01,
      audioContext.currentTime + 0.1
    );

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.1);
  }

  // Add hover effects to menu items
  menuItems.forEach((item) => {
    item.addEventListener("mouseenter", function () {
      this.style.transform = "scale(1.02)";
      this.style.transition = "transform 0.3s ease";

      // Optional: Play hover sound
      // playHoverSound();
    });

    item.addEventListener("mouseleave", function () {
      this.style.transform = "scale(1)";
    });
  });

  // Add click effect to prices
  const prices = document.querySelectorAll(".item-price");
  prices.forEach((price) => {
    price.addEventListener("click", function () {
      this.style.transform = "scale(1.1)";
      this.style.color = "#FFD700";

      setTimeout(() => {
        this.style.transform = "scale(1)";
        this.style.color = "#ffffff";
      }, 200);
    });

    // Add cursor pointer to prices
    price.style.cursor = "pointer";
  });

  // Add print functionality
  const printButton = document.createElement("button");
  printButton.textContent = "🖨️ Print Menu";
  printButton.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #D4AF37;
        color: #000;
        border: none;
        padding: 10px 15px;
        border-radius: 5px;
        cursor: pointer;
        font-family: 'Inter', sans-serif;
        font-weight: 600;
        z-index: 1000;
        transition: all 0.3s ease;
    `;

  printButton.addEventListener("mouseenter", function () {
    this.style.background = "#FFD700";
    this.style.transform = "scale(1.05)";
  });

  printButton.addEventListener("mouseleave", function () {
    this.style.background = "#D4AF37";
    this.style.transform = "scale(1)";
  });

  printButton.addEventListener("click", function () {
    window.print();
  });

  document.body.appendChild(printButton);

  // Add keyboard navigation
  document.addEventListener("keydown", function (e) {
    if (e.key === "p" && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      window.print();
    }
  });

  // Add touch support for mobile
  if ("ontouchstart" in window) {
    menuItems.forEach((item) => {
      item.addEventListener("touchstart", function () {
        this.style.transform = "scale(0.98)";
      });

      item.addEventListener("touchend", function () {
        this.style.transform = "scale(1)";
      });
    });
  }

  // Add loading animation
  const loadingOverlay = document.createElement("div");
  loadingOverlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: #000;
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 9999;
        transition: opacity 0.5s ease;
    `;

  const loadingText = document.createElement("div");
  loadingText.textContent = "Loading Menu...";
  loadingText.style.cssText = `
        color: #D4AF37;
        font-family: 'Great Vibes', cursive;
        font-size: 2rem;
        animation: pulse 1.5s infinite;
    `;

  loadingOverlay.appendChild(loadingText);
  document.body.appendChild(loadingOverlay);

  // Add pulse animation
  const style = document.createElement("style");
  style.textContent = `
        @keyframes pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.5; }
        }
    `;
  document.head.appendChild(style);

  // Remove loading overlay after page loads
  setTimeout(() => {
    loadingOverlay.style.opacity = "0";
    setTimeout(() => {
      loadingOverlay.remove();
    }, 500);
  }, 1000);

  // Console welcome message
  console.log(
    "%c🍽️ Welcome to Borcelle Restaurant! 🍽️",
    "color: #D4AF37; font-size: 20px; font-weight: bold;"
  );
  console.log(
    "%cElegant dining experience awaits...",
    "color: #B0B0B0; font-size: 14px;"
  );
});

// Add window resize handler for responsive design
window.addEventListener("resize", function () {
  const menuContainer = document.querySelector(".menu-container");
  if (window.innerWidth <= 768) {
    menuContainer.style.margin = "10px";
  } else {
    menuContainer.style.margin = "0";
  }
});

// Add scroll effect for mobile
let lastScrollTop = 0;
window.addEventListener("scroll", function () {
  const st = window.pageYOffset || document.documentElement.scrollTop;
  const menuContainer = document.querySelector(".menu-container");

  if (st > lastScrollTop) {
    // Scrolling down
    menuContainer.style.transform = "translateY(-10px)";
  } else {
    // Scrolling up
    menuContainer.style.transform = "translateY(0)";
  }

  lastScrollTop = st <= 0 ? 0 : st;
});
