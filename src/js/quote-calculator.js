/**
 * Cleananada Quote Calculator & Form Handler
 */

export function initQuoteCalculator() {
  const form = document.getElementById('quote-form');
  const serviceSelect = document.getElementById('service-type');
  const propertySizeRange = document.getElementById('property-size');
  const sqftDisplay = document.getElementById('sqft-display');
  const estimatedPriceDisplay = document.getElementById('estimated-price');
  const modalOverlay = document.getElementById('quote-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');

  if (!form || !estimatedPriceDisplay) return;

  // Base pricing tiers
  const serviceRates = {
    residential: 0.10, // $ per sq ft base
    commercial: 0.12,
    deep: 0.15,
    move: 0.14
  };

  const calculateEstimate = () => {
    const sqft = parseInt(propertySizeRange.value, 10) || 1200;
    const serviceType = serviceSelect.value || 'residential';
    const rate = serviceRates[serviceType] || 0.10;
    
    // Base formula with minimum starting prices
    let price = Math.round(sqft * rate);
    const minPrice = serviceType === 'deep' ? 149 : (serviceType === 'commercial' ? 179 : 99);
    if (price < minPrice) price = minPrice;

    sqftDisplay.textContent = `${sqft.toLocaleString()} sq ft`;
    estimatedPriceDisplay.textContent = `$${price}`;
  };

  // Event Listeners for live price update
  if (propertySizeRange) {
    propertySizeRange.addEventListener('input', calculateEstimate);
  }
  if (serviceSelect) {
    serviceSelect.addEventListener('change', calculateEstimate);
  }

  // Initial calculation
  calculateEstimate();

  // Form submission handler
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Validate required fields
    const nameInput = document.getElementById('full-name');
    const emailInput = document.getElementById('email-address');

    if (!nameInput.value.trim() || !emailInput.value.trim()) {
      alert('Please fill in all required fields (Name and Email).');
      return;
    }

    // Show custom success modal dialog
    if (modalOverlay) {
      modalOverlay.classList.add('active');
    }
  });

  // Modal close action
  if (modalCloseBtn && modalOverlay) {
    modalCloseBtn.addEventListener('click', () => {
      modalOverlay.classList.remove('active');
      form.reset();
      calculateEstimate();
    });

    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) {
        modalOverlay.classList.remove('active');
        form.reset();
        calculateEstimate();
      }
    });
  }
}
