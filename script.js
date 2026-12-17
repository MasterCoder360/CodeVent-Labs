document.addEventListener("DOMContentLoaded", () => {
  const navbar = document.getElementById("navbar");
  if (navbar) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
      } else {
        navbar.classList.remove("scrolled");
      }
    });
  }

  if (typeof lucide !== "undefined") {
    lucide.createIcons();
  }

  const svgObject = document.getElementById('progress-svg');
  if (!svgObject) return;

  let animationTriggered = false;

  function animateCounters(svgDoc) {
    const counters = [
      { id: 'count-xp', target: 340, delay: 450 },
      { id: 'count-streak', target: 12, delay: 650 },
      { id: 'count-gems', target: 520, delay: 850 }
    ];

    counters.forEach(counter => {
      setTimeout(() => {
        const el = svgDoc.getElementById(counter.id);
        if (!el) return;

        const duration = 1500;
        const startTime = performance.now();

        function update(currentTime) {
          const elapsed = currentTime - startTime;
          const progress = Math.min(elapsed / duration, 1);
          const ease = 1 - Math.pow(1 - progress, 4);
          const currentVal = Math.floor(ease * counter.target);

          el.textContent = currentVal;

          if (progress < 1) {
            requestAnimationFrame(update);
          } else {
            el.textContent = counter.target;
          }
        }
        requestAnimationFrame(update);
      }, counter.delay);
    });
  }

  function triggerAnimation() {
    if (animationTriggered) return;
    
    const svgDoc = svgObject.contentDocument;
    if (!svgDoc) return;

    const svgRoot = svgDoc.documentElement;
    if (!svgRoot) return;

    svgRoot.classList.add('is-visible');
    animateCounters(svgDoc);
    animationTriggered = true;
  }

  const checkLoad = setInterval(() => {
    if (svgObject.contentDocument) {
      clearInterval(checkLoad);
      
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            triggerAnimation();
            observer.disconnect();
          }
        });
      }, { threshold: 0.2 });

      observer.observe(svgObject);
    }
  }, 100);
});