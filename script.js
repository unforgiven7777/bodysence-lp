/* ============================================
   ボディセンス LP - Q&A アコーディオン
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  const qaItems = document.querySelectorAll('.qa-item');

  qaItems.forEach((item) => {
    const questionBtn = item.querySelector('.qa-question');
    const answerEl = item.querySelector('.qa-answer');

    questionBtn.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');

      // 他のアイテムを閉じる（アコーディオン方式）
      qaItems.forEach((otherItem) => {
        if (otherItem !== item && otherItem.classList.contains('is-open')) {
          closeItem(otherItem);
        }
      });

      // トグル
      if (isOpen) {
        closeItem(item);
      } else {
        openItem(item);
      }
    });
  });

  function openItem(item) {
    const answerEl = item.querySelector('.qa-answer');
    const btn = item.querySelector('.qa-question');

    item.classList.add('is-open');
    btn.setAttribute('aria-expanded', 'true');

    // 高さを計算してセット
    answerEl.style.maxHeight = answerEl.scrollHeight + 'px';

    // スムーズスクロール（モバイルで見切れないように）
    setTimeout(() => {
      const rect = item.getBoundingClientRect();
      const offset = 20;
      if (rect.top < offset) {
        window.scrollBy({
          top: rect.top - offset,
          behavior: 'smooth',
        });
      }
    }, 200);
  }

  function closeItem(item) {
    const answerEl = item.querySelector('.qa-answer');
    const btn = item.querySelector('.qa-question');

    item.classList.remove('is-open');
    btn.setAttribute('aria-expanded', 'false');
    answerEl.style.maxHeight = '0';
  }

  // --- スクロールアニメーション（Intersection Observer） ---
  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -60px 0px',
    threshold: 0.1,
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Q&Aアイテムにフェードイン
  qaItems.forEach((item, index) => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(20px)';
    item.style.transition = `opacity 0.5s ease ${index * 0.08}s, transform 0.5s ease ${index * 0.08}s, border-color 0.3s ease, box-shadow 0.3s ease, background 0.3s ease`;

    observer.observe(item);
  });

  // CTAブロックにフェードイン
  const ctaBlock = document.querySelector('.cta-block');
  if (ctaBlock) {
    ctaBlock.style.opacity = '0';
    ctaBlock.style.transform = 'translateY(20px)';
    ctaBlock.style.transition = 'opacity 0.6s ease 0.3s, transform 0.6s ease 0.3s';
    observer.observe(ctaBlock);
  }

  // セクションヘッダーにフェードイン
  const sectionHeader = document.querySelector('.section-header');
  if (sectionHeader) {
    sectionHeader.style.opacity = '0';
    sectionHeader.style.transform = 'translateY(16px)';
    sectionHeader.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(sectionHeader);
  }

  // is-visible でアニメーション実行
  const style = document.createElement('style');
  style.textContent = `
    .is-visible {
      opacity: 1 !important;
      transform: translateY(0) !important;
    }
  `;
  document.head.appendChild(style);
});
