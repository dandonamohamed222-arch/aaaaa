// وظيفة الرجوع للصفحة السابقة
    function goBack() {
      event.preventDefault();
      window.history.back();
    }

    // تأثيرات تفاعلية محسنة وأخف
    document.addEventListener('DOMContentLoaded', function() {
      // 1. تأثير التمرير السلس
      document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
          const href = this.getAttribute('href');
          if (href.startsWith('#')) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
              target.scrollIntoView({ behavior: 'smooth' });
            }
          }
        });
      });

      // 2. تأثير التوهج للكروت
      const cards = document.querySelectorAll('.glass');
      cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
          card.style.transform = 'translateY(-3px)';
        });
        card.addEventListener('mouseleave', () => {
          card.style.transform = 'translateY(0)';
        });
      });

      // 3. تأثير الرجوع للأعلى
      const scrollTop = () => {
        const scrollTopBtn = document.createElement('button');
        scrollTopBtn.innerHTML = '<i class="fas fa-chevron-up"></i>';
        scrollTopBtn.className = 'fixed bottom-6 right-6 w-10 h-10 rounded-full bg-gradient-to-r from-[#8b5e3c] to-[#D4AF37] text-white shadow-md hover:shadow-lg transition-all duration-300 hidden z-40';
        document.body.appendChild(scrollTopBtn);

        scrollTopBtn.addEventListener('click', () => {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });

        window.addEventListener('scroll', () => {
          if (window.scrollY > 300) {
            scrollTopBtn.classList.remove('hidden');
          } else {
            scrollTopBtn.classList.add('hidden');
          }
        });
      };

      scrollTop();

      // 4. تأثير تغيير لون الهيدر عند التمرير
      const header = document.querySelector('header');
      window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
          header.classList.add('shadow-md', 'bg-white/95');
        } else {
          header.classList.remove('shadow-md', 'bg-white/95');
        }
      });

      // 5. مؤشر التمرير المبسط
      const progressBar = document.createElement('div');
      progressBar.className = 'fixed top-0 left-0 h-1 bg-gradient-to-r from-[#8b5e3c] to-[#D4AF37] z-40';
      progressBar.style.width = '0%';
      document.body.appendChild(progressBar);

      window.addEventListener('scroll', () => {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        progressBar.style.width = scrolled + '%';
      });

      // 6. تأثير الصوت عند النقر (مبسط)
      const buttons = document.querySelectorAll('button, .ripple');
      buttons.forEach(button => {
        button.addEventListener('click', function(e) {
          // تأثير بسيط بدون إنشاء عناصر إضافية
          this.style.transform = 'scale(0.98)';
          setTimeout(() => {
            this.style.transform = '';
          }, 150);
        });
      });

      // 7. تحسين الأداء - إيقاف الأنيميشن عندما لا تكون الصفحة مرئية
      let ticking = false;
      window.addEventListener('scroll', () => {
        if (!ticking) {
          window.requestAnimationFrame(() => {
            // إيقاف الأنيميشن عندما تكون الصفحة بعيدة
            const lightSpots = document.querySelectorAll('.light-spot');
            const isNearTop = window.scrollY < window.innerHeight;
            
            lightSpots.forEach(spot => {
              if (isNearTop) {
                spot.style.animationPlayState = 'running';
              } else {
                spot.style.animationPlayState = 'paused';
              }
            });
            
            ticking = false;
          });
          ticking = true;
        }
      });
    });