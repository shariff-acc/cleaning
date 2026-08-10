/**
 * Cleananada Before & After Comparison Slider Module
 * Uses CSS --slider-pos variable and clip-path for zero image distortion.
 */

export function initBeforeAfterSliders() {
  const containers = document.querySelectorAll('.ba-slider-container');

  containers.forEach((container) => {
    let isDragging = false;

    // Set initial position at 50%
    setSliderPosition(container, 50);

    const startDrag = (e) => {
      isDragging = true;
      updateSliderPosition(e, container);
    };

    const stopDrag = () => {
      isDragging = false;
    };

    const onDrag = (e) => {
      if (!isDragging) return;
      updateSliderPosition(e, container);
    };

    // Pointer events (handles touch & mouse seamlessly)
    container.addEventListener('pointerdown', (e) => {
      startDrag(e);
      container.setPointerCapture(e.pointerId);
    });

    container.addEventListener('pointermove', (e) => {
      onDrag(e);
    });

    container.addEventListener('pointerup', (e) => {
      stopDrag();
      try {
        container.releasePointerCapture(e.pointerId);
      } catch (err) {
        // Pointer capture released automatically
      }
    });

    container.addEventListener('pointercancel', stopDrag);

    // Keyboard navigation (ArrowLeft & ArrowRight)
    container.setAttribute('tabindex', '0');
    container.addEventListener('keydown', (e) => {
      let currentPos = parseFloat(container.style.getPropertyValue('--slider-pos')) || 50;

      if (e.key === 'ArrowLeft') {
        currentPos = Math.max(5, currentPos - 5);
        setSliderPosition(container, currentPos);
        e.preventDefault();
      } else if (e.key === 'ArrowRight') {
        currentPos = Math.min(95, currentPos + 5);
        setSliderPosition(container, currentPos);
        e.preventDefault();
      }
    });
  });
}

function updateSliderPosition(e, container) {
  const rect = container.getBoundingClientRect();
  const pageX = e.clientX || (e.touches && e.touches[0].clientX);
  let offsetX = pageX - rect.left;

  if (offsetX < 0) offsetX = 0;
  if (offsetX > rect.width) offsetX = rect.width;

  const percentage = (offsetX / rect.width) * 100;
  setSliderPosition(container, percentage);
}

function setSliderPosition(container, percentage) {
  container.style.setProperty('--slider-pos', `${percentage}%`);
}
