import { ref, onMounted, onUnmounted } from 'vue';

export function useScrollDirection({ topOffset = 10, threshold = 8 } = {}) {
  const isVisible = ref(true);
  let lastY = 0;
  let ticking = false;

  const update = () => {
    const y = Math.max(window.scrollY, 0); // ignore iOS rubber-band negatives

    if (y <= topOffset) {
      isVisible.value = true;            // always show at the very top
    } else {
      const delta = y - lastY;
      if (Math.abs(delta) >= threshold) { // ignore tiny jitters
        isVisible.value = delta < 0;      // up = show, down = hide
      }
    }

    lastY = y;
    ticking = false;
  };

  const onScroll = () => {
    if (!ticking) {
      requestAnimationFrame(update);
      ticking = true;
    }
  };

  onMounted(() => {
    lastY = window.scrollY;
    window.addEventListener('scroll', onScroll, { passive: true });
  });

  onUnmounted(() => window.removeEventListener('scroll', onScroll));

  return { isVisible };
}