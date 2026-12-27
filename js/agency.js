/**
 * FOX Agency — Interactive Flagship Controller
 */
(function () {
  'use strict';

  const WA_INTL = '201558565832';

  const DIVISIONS = [
    {
      pill: 'FOX Systems — أنظمة FOX المتاحة',
      bg: 'linear-gradient(135deg,#0f172a 0%,#431407 100%)',
      svg: `<svg width="60" height="60" viewBox="0 0 64 64" fill="none"><rect x="8" y="10" width="48" height="34" rx="5" stroke="#9A3412" stroke-width="2.5" fill="rgba(234,88,12,0.14)"/><line x1="22" y1="52" x2="42" y2="52" stroke="#F8FAFC" stroke-width="3" stroke-linecap="round"/><line x1="32" y1="44" x2="32" y2="52" stroke="#94A3B8" stroke-width="2.5"/></svg>`,
      title: 'السيستمات الإدارية الخمسة الأوفلاين',
      desc: '5 أنظمة أوفلاين متخصصة (POS، Cafe، Dental، Mobile، Clinic) متاحة للتحميل التجريبي المباشر بكود مخصص لكل زائر بدون اشتراكات شهرية.',
      points: ['تعمل أوفلاين محلياً (+ مزامنة سحابية اختيارية Opt-in) بسرعة فائقة', 'مهيّأة لطباعة 80mm وقارئ الباركود (تُختبر مباشرة بالنسخة التجريبية)', 'تحميل مباشر من GitHub Releases — الدفع والكوبونات مقفولة صراحةً'],
      linkText: 'تصفح أنظمة FOX المتاحة',
      linkUrl: 'https://seka74.github.io/fox-systems/',
      quoteTopic: 'سيستم إداري (FOX Systems)'
    },
    {
      pill: 'FOX Commerce — E-Commerce',
      bg: 'linear-gradient(135deg,#0f172a 0%,#134e4a 100%)',
      svg: `<svg width="60" height="60" viewBox="0 0 64 64" fill="none"><path d="M12 16H20L25 42H48L53 22H22" stroke="#2DD4BF" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="27" cy="50" r="3.5" fill="#9A3412"/><circle cx="46" cy="50" r="3.5" fill="#9A3412"/></svg>`,
      title: 'المتاجر الإلكترونية المتكاملة',
      desc: 'متجر إلكتروني سريع ومتجاوب للموبايل مع لوحة تحكم للمنتجات والطلبات (الدفع الإلكتروني مقفول لحين اعتماد البوابة رسمياً).',
      points: ['تجهيز الدفع الإلكتروني مؤجل لحين اعتماد البوابة', 'ربط Meta Pixel & TikTok Pixel للتمويل', 'تجربة معاينة قبل التنفيذ'],
      linkText: 'معاينة Karto (ديمو)',
      linkUrl: 'https://seka74.github.io/karto-commerce/',
      quoteTopic: 'متجر إلكتروني'
    },
    {
      pill: 'Websites & Funnels',
      bg: 'linear-gradient(135deg,#0f172a 0%,#1e3a8a 100%)',
      svg: `<svg width="60" height="60" viewBox="0 0 64 64" fill="none"><rect x="10" y="12" width="44" height="40" rx="5" stroke="#60A5FA" stroke-width="2.5" fill="rgba(59,130,246,0.14)"/><line x1="10" y1="22" x2="54" y2="22" stroke="#F8FAFC" stroke-width="2"/><circle cx="17" cy="17" r="2" fill="#9A3412"/><circle cx="24" cy="17" r="2" fill="#34D399"/></svg>`,
      title: 'مواقع الشركات وصفحات الهبوط',
      desc: 'واجهات رسمية فخمة للشركات والعيادات والعقارات + صفحات هبوط عالية التحويل للإعلانات الممولة.',
      points: ['تصميم Anti-AI احترافي وسريع على الموبايل', 'تهيئة كاملة لمحركات البحث (SEO & Google Maps)', 'منيو إلكتروني QR وكروت NFC الذكية'],
      linkText: 'اطلب موقعك الآن',
      linkUrl: null,
      quoteTopic: 'موقع تعريفي / صفحة هبوط'
    },
    {
      pill: 'AI Automation & Bots',
      bg: 'linear-gradient(135deg,#1e1b4b 0%,#4c1d95 100%)',
      svg: `<svg width="60" height="60" viewBox="0 0 64 64" fill="none"><rect x="14" y="18" width="36" height="28" rx="8" stroke="#A78BFA" stroke-width="2.5" fill="rgba(167,139,250,0.16)"/><circle cx="25" cy="31" r="3" fill="#F8FAFC"/><circle cx="39" cy="31" r="3" fill="#F8FAFC"/><path d="M26 39H38" stroke="#9A3412" stroke-width="2.5" stroke-linecap="round"/></svg>`,
      title: 'بوتات الذكاء الاصطناعي والأوتوميشن (n8n)',
      desc: 'موظف مبيعات ذكي شغال 24 ساعة بيرد على رسائل وكومنتات عملاءك بالعامية المصرية ويسجل الطلبات تلقائياً.',
      points: ['رد فوري على ماسنجر + كومنتات فيسبوك + إنستجرام + واتساب', 'حفظ بيانات العميل والأوردر في Google Sheets / CRM', 'متابعة تلقائية وتذكير بالمواعيد والاشتراكات'],
      linkText: 'اطلب بوت لصفحتك',
      linkUrl: null,
      quoteTopic: 'بوت ذكاء اصطناعي وأوتوميشن'
    },
    {
      pill: 'Production & Ads',
      bg: 'linear-gradient(135deg,#0f172a 0%,#065f46 100%)',
      svg: `<svg width="60" height="60" viewBox="0 0 64 64" fill="none"><path d="M12 46L24 32L34 38L52 18" stroke="#34D399" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M42 18H52V28" stroke="#9A3412" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
      title: 'التصوير والموشن والماركتينج والتمويل',
      desc: 'من التصوير والمونتاج وكتابة المحتوى لحد إدارة حملات التمويل المربحة على Meta وTikTok.',
      points: ['فيديوهات إعلانية 16:9 وموشن جرافيك وتصميمات سوشيال', 'خطط محتوى شهرية واسكريبتات بيعية', 'إدارة حملات التمويل وتقليل تكلفة الرسالة ومضاعفة الـ ROAS'],
      linkText: 'ابدأ حملتك الإعلانية',
      linkUrl: null,
      quoteTopic: 'تصوير وماركتينج وتمويل'
    },
    {
      pill: 'FOX Online — 30 خدمة',
      bg: 'linear-gradient(135deg,#1e1b4b 0%,#7c2d12 100%)',
      svg: `<svg width="60" height="60" viewBox="0 0 64 64" fill="none"><circle cx="32" cy="32" r="20" stroke="#FB923C" stroke-width="2.5" fill="rgba(249,115,22,0.14)"/><ellipse cx="32" cy="32" rx="9" ry="20" stroke="#F8FAFC" stroke-width="2"/><line x1="12" y1="32" x2="52" y2="32" stroke="#F8FAFC" stroke-width="2"/></svg>`,
      title: 'بوابة FOX Online للخدمات الإلكترونية والألعاب',
      desc: 'منصة يومية فورية لخدمات التجنيد ومصر الرقمية والطلاب وتذاكر القطارات والفواتير وشحن الألعاب.',
      points: ['30 خدمة إلكترونية بأسعار شاملة واضحة وطابور مباشر', 'طرق الدفع مؤجلة لحين اعتماد البوابة', 'متابعة فورية على واتساب لحين استلام الإيصال'],
      linkText: 'افتح بوابة FOX Online',
      linkUrl: '#review-mode',
      quoteTopic: null
    }
  ];

  const FOX_PUBLISHED_SYSTEMS = [
    ['FOX POS (v4.1.1)', 'المحلات والسوبر ماركت والتجزئة', 'https://github.com/Seka74/fox-pos/releases/download/v4.1.1/FOX_POS_Setup_v4.1.1.exe'],
    ['FOX Cafe (v2.1.0)', 'الكافيهات والمطاعم', 'https://github.com/Seka74/fox-cafe/releases/download/v2.1.0/FOX_Cafe_Setup_v2.1.0.exe'],
    ['FOX Dental (v2.1.0)', 'عيادات ومراكز الأسنان', 'https://github.com/Seka74/fox-dental/releases/download/v2.1.0/FOX_Dental_Setup_v2.1.0.exe'],
    ['FOX Mobile (v2.1.0)', 'محلات وصيانة الموبايل', 'https://github.com/Seka74/fox-mobile/releases/download/v2.1.0/FOX_Mobile_Setup_v2.1.0.exe'],
    ['FOX Clinic (v2.1.0)', 'العيادات والمراكز الطبية', 'https://github.com/Seka74/fox-clinic/releases/download/v2.1.0/FOX_Clinic_Setup_v2.1.0.exe'],
  ];

  window.toggleTheme = function () {
    const html = document.documentElement;
    const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    localStorage.setItem('fox_agency_theme', next);
  };
  document.documentElement.setAttribute('data-theme', localStorage.getItem('fox_agency_theme') || 'dark');

  function renderDivisions() {
    document.getElementById('divisions-grid').innerHTML = DIVISIONS.map(d => `
      <article class="div-card">
        <div class="div-banner" style="background:${d.bg};">
          <div>
            <span class="div-pill">${d.pill}</span>
            <div style="font-size: 12px;color:#CBD5E1;margin-top:6px;font-weight:700;">FOX Agency Division</div>
          </div>
          <div>${d.svg}</div>
        </div>
        <div class="div-body">
          <h3>${d.title}</h3>
          <p>${d.desc}</p>
          <ul class="div-points">${d.points.map(p => `<li>${p}</li>`).join('')}</ul>
          <div class="div-foot">
            ${d.linkUrl
              ? `<a href="${d.linkUrl}" target="_blank" class="btn btn-primary" style="flex:1;">${d.linkText}</a>`
              : `<button type="button" class="btn btn-primary" style="flex:1;" onclick="openQuoteModal('${d.quoteTopic}')">${d.linkText}</button>`}
            ${d.quoteTopic && d.linkUrl
              ? `<button type="button" class="btn btn-ghost" onclick="openQuoteModal('${d.quoteTopic}')">عرض سعر</button>`
              : ''}
          </div>
        </div>
      </article>
    `).join('');
  }

  function renderSystemsStrip() {
    document.getElementById('systems-strip').innerHTML = FOX_PUBLISHED_SYSTEMS.map(([name, ar, url]) => `
      <a href="${url}" target="_blank" class="sys-chip">
        <div>
          <strong>${name}</strong>
          <div style="margin-top:2px;"><span>${ar}</span></div>
        </div>
        <small>تحميل وعرض تعريفي بعد المراجعة والموافقة ←</small>
      </a>
    `).join('');
  }

  window.runBusinessAudit = function (e) {
    e.preventDefault();
    const name = document.getElementById('au-name').value.trim();
    const sector = document.getElementById('au-sector').value;
    const pain = document.getElementById('au-pain').value;

    const sysMap = {
      retail: 'FOX POS v4.1.1 (تجربة 7 أيام — تحميل تجريبي متاح)',
      food: 'FOX Cafe v2.1.0 (تجربة 7 أيام — تحميل تجريبي متاح)',
      medical: 'FOX Clinic / FOX Dental v2.1.0 (تجربة 7 أيام — تحميل تجريبي متاح)',
      services: 'FOX Mobile v2.1.0 (تجربة 7 أيام — تحميل تجريبي متاح)',
      corporate: 'موقع شركة رسمي + بوت ذكاء اصطناعي'
    };
    const recSystem = sysMap[sector] || 'FOX POS';
    const stack = [
      `النظام الإداري المقترح: ${recSystem}`,
      pain === 'sales' || pain === 'all' ? 'متجر إلكتروني (الدفع الإلكتروني مؤجل لحين اعتماد البوابة) + Meta Pixel' : 'صفحة هبوط سريعة + توثيق Google Maps',
      pain === 'messages' || pain === 'all' ? 'بوت ذكاء اصطناعي (n8n + AI) للرد الفوري 24/7 على ماسنجر والكومنتات وواتساب' : 'تحميل النسخة التجريبية واختبارها محلياً على جهازك'
    ];

    const waMsg = `السلام عليكم م/ السيد علام، عملت الفحص الرقمي المجاني على موقع FOX Agency لمشروعي:\n\nاسم المشروع: ${name}\nالتوصية المقترحة:\n• ${stack.join('\n• ')}\n\nحابب أحجز معاينة مجانية باسم مشروعي!`;
    const waUrl = `https://wa.me/${WA_INTL}?text=${encodeURIComponent(waMsg)}`;

    document.getElementById('audit-output').innerHTML = `
      <div style="color:var(--success);font-weight:800;font-size:13px;margin-bottom:6px;">✅ تم تجهيز خطة النمو لمشروع «${name}»</div>
      <h3 style="font-size:18px;margin-bottom:10px;">المنظومة المثالية المقترحة لك:</h3>
      <ul class="pkg-list" style="margin-bottom:16px;">${stack.map(x => `<li>${x}</li>`).join('')}</ul>
      <div style="font-size:12.5px;color:var(--text-muted);margin-bottom:14px;">
        ⏱️ <strong>مدة التنفيذ المتوقعة:</strong> من <span class="num">3</span> إلى <span class="num">5</span> أيام عمل فقط مع معاينة مجانية قبل البدء.
      </div>
      <a href="${waUrl}" target="_blank" class="btn btn-wa" style="width:100%;padding:12px;font-size:14.5px;">
        <i data-lucide="message-circle" width="17" height="17"></i>
        <span>احجز المعاينة المجانية على واتساب الآن</span>
      </a>
    `;
    try { if (window.lucide) window.lucide.createIcons(); } catch {}
  };

  window.openQuoteModal = function (preselect) {
    document.querySelectorAll('#q-checks input[type="checkbox"]').forEach(cb => {
      cb.checked = preselect ? cb.value.includes(preselect) || preselect.includes(cb.value) : false;
    });
    if (preselect && ![...document.querySelectorAll('#q-checks input:checked')].length) {
      document.getElementById('q-notes').value = 'مهتم بـ: ' + preselect;
    }
    document.getElementById('quote-modal').classList.add('open');
  };
  window.closeQuoteModal = function () { document.getElementById('quote-modal').classList.remove('open'); };

  window.submitQuoteForm = function (e) {
    e.preventDefault();
    const name = document.getElementById('q-name').value.trim();
    const phone = document.getElementById('q-phone').value.trim();
    const picked = [...document.querySelectorAll('#q-checks input:checked')].map(c => c.value);
    const notes = document.getElementById('q-notes').value.trim();
    const msg = `طلب عرض سعر جديد من موقع FOX Agency 🦊\n\nالاسم/المشروع: ${name}\nالواتساب: ${phone}\nالخدمات المطلوبة: ${picked.length ? picked.join(' + ') : 'استشارة شاملة'}\n${notes ? 'تفاصيل: ' + notes : ''}`;
    window.open(`https://wa.me/${WA_INTL}?text=${encodeURIComponent(msg)}`, '_blank');
    closeQuoteModal();
  };

  renderDivisions();
  renderSystemsStrip();
  try { if (window.lucide) window.lucide.createIcons(); } catch {}
})();
