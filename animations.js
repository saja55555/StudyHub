
// دالة تشغيل المؤثرات البصرية والنصوص المتحركة
function initSpotlightsAndTypewriters() {
  /* تحديد البطاقات التي تحتوي على تأثير الإضاءة */document.querySelectorAll('[data-spotlight]').forEach(card => {
     /* تشغيل الإضاءة عند مرور الفأر */
 card.addEventListener('mouseenter', event => {
      const rect = card.getBoundingClientRect();
      card.classList.add('purple-hover-active');
      card.style.setProperty('--mouse-x', `${event.clientX - rect.left}px`);
      card.style.setProperty('--mouse-y', `${event.clientY - rect.top}px`);
      card.style.setProperty('--wash-angle', '0deg');
      card.style.setProperty('--wash-scale-x', '1');
      card.style.setProperty('--wash-scale-y', '1');
    });
// تحريك الإضاءة مع حركة الفأرة
    card.addEventListener('mousemove', event => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mouse-x', `${event.clientX - rect.left}px`);
      card.style.setProperty('--mouse-y', `${event.clientY - rect.top}px`);
    });
  // إزالة الإضاءة عند خروج الفأرة
    card.addEventListener('mouseleave', () => {
      card.classList.remove('purple-hover-active');
      card.style.setProperty('--mouse-x', '-500px');
      card.style.setProperty('--mouse-y', '-500px');
    });
  });
// تحديد العناصر التي تحتوي على نصوص متحركة

  document.querySelectorAll('.typing-text').forEach(element => {
    let phrases = [];

    try {
     // يقرا  كلمات التي تظهر في النص المتحرك
 phrases = JSON.parse(
        element.getAttribute('data-phrases') || '[]'
      );
    } catch (error) {
      phrases = [];
    }

    if (!phrases.length) return;

    let phraseIndex = 0;
    let characterIndex = 0;
    let deleting = false;
//دالة كتابة النص حرف يروحه ه
    function typeLoop() {
      const current = phrases[phraseIndex];

      if (deleting) {
        characterIndex--;
        element.textContent = current.substring(0, characterIndex);
      } else {
        element.textContent = current.substring(0, characterIndex + 1);
        characterIndex++;
      }

      let delay = deleting ? 45 : 90;

      if (!deleting && characterIndex === current.length) {
        delay = 1800;
        deleting = true;
      } else if (deleting && characterIndex === 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        delay = 350;
      }
  // تكرار تأثير الكتابة تلقائياً

      window.setTimeout(typeLoop, delay);
    }

    typeLoop();
  });
}