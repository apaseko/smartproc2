// Kiosk scaling adjustment to fit 1080x1920 layout on any browser viewport size
function adjustScale() {
  const container = document.getElementById('kiosk-container');
  if (!container) return;
  
  const targetWidth = 1080;
  const targetHeight = 1920;
  
  const scaleX = window.innerWidth / targetWidth;
  const scaleY = window.innerHeight / targetHeight;
  
  // Use the minimum of horizontal and vertical scale to prevent cropping
  const scale = Math.min(scaleX, scaleY);
  
  container.style.transform = `scale(${scale})`;
}

// Attach scaling listeners
window.addEventListener('load', adjustScale);
window.addEventListener('resize', adjustScale);
// Call immediately in case load is already complete
adjustScale();

// Screen Controller State & Timer
let screen4Timeout = null;

function showScreen(screenId) {
  // Clear any existing Screen 4 auto-redirect timer
  if (screen4Timeout) {
    clearTimeout(screen4Timeout);
    screen4Timeout = null;
  }

  // Deactivate all screens by removing 'active' class
  const screens = document.querySelectorAll('.screen');
  screens.forEach(screen => {
    screen.classList.remove('active');
  });

  // Activate the target screen
  const targetScreen = document.getElementById(screenId);
  if (targetScreen) {
    targetScreen.classList.add('active');
  }

  // Handle page-specific entry actions
  if (screenId === 'screen-4') {
    // Kiosk rule: Screen 4 is displayed for exactly 5 seconds, then returns to Screen 1
    screen4Timeout = setTimeout(() => {
      showScreen('screen-1');
    }, 5000);
  } else if (screenId === 'screen-2') {
    // Reset user agreement scrollbar position to top when re-entering Screen 2
    const scrollContainer = document.querySelector('.scroll-container');
    if (scrollContainer) {
      scrollContainer.scrollTop = 0;
    }
  }
}

// Bind Kiosk Actions & Interactions
document.addEventListener('DOMContentLoaded', () => {
  // Ensure layout fits scale on DOMContentLoaded
  adjustScale();

  // Navigation: Screen 1 -> Screen 3 (Выдача перевода)
  const btnCashOut = document.getElementById('btn-cash-out');
  if (btnCashOut) {
    btnCashOut.addEventListener('click', () => {
      showScreen('screen-3');
    });
  }

  // Navigation: Screen 1 -> Screen 2 (Оферта пользователя)
  const linkOffer = document.getElementById('link-offer');
  if (linkOffer) {
    linkOffer.addEventListener('click', () => {
      showScreen('screen-2');
    });
  }

  // Navigation: Screen 2 -> Screen 1 (Close / X Button)
  const btnCloseOffer = document.getElementById('btn-close-offer');
  if (btnCloseOffer) {
    btnCloseOffer.addEventListener('click', () => {
      showScreen('screen-1');
    });
  }

  // Navigation: Screen 3 -> Screen 1 (Home Button)
  const btnHome = document.getElementById('btn-home');
  if (btnHome) {
    btnHome.addEventListener('click', () => {
      showScreen('screen-1');
    });
  }

  // Navigation: Screen 3 -> Screen 4 (Продолжить)
  const btnContinue = document.getElementById('btn-continue');
  if (btnContinue) {
    btnContinue.addEventListener('click', () => {
      showScreen('screen-4');
    });
  }
});
