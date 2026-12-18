// ===== 1) زر القائمة في الجوال =====
const menuToggle = document.getElementById('menuToggle');   // نجيب الزر من الصفحة
const mainNav = document.getElementById('mainNav');         // نجيب القائمة

if (menuToggle && mainNav) {                                 // نتأكد أن العنصرين موجودين
  menuToggle.addEventListener('click', function () {         // عند الضغط على الزر
    const isOpen = mainNav.classList.toggle('open');         // نفتح القائمة أو نسكرها
    menuToggle.setAttribute('aria-expanded', isOpen);        // نخبر قارئ الشاشة بالحالة
  });
}

// ===== 2) التحقق من نموذج التواصل =====
const form = document.getElementById('contactForm');         // نجيب النموذج (موجود فقط بصفحة التواصل)

// دالة تعرض رسالة خطأ تحت الحقل
function showError(id, text) {
  document.getElementById(id + 'Error').textContent = text;  // نكتب نص الخطأ بالفقرة المخصصة
}

if (form) {                                                  // إذا الصفحة فيها نموذج
  form.addEventListener('submit', function (event) {         // عند الضغط على إرسال
    event.preventDefault();                                  // نمنع إرسال الصفحة لحد ما نتحقق
    let valid = true;                                        // نفترض أن كل شي صحيح

    const name = form.name.value.trim();                     // قيمة الاسم بدون فراغات
    const email = form.email.value.trim();                   // قيمة البريد
    const subject = form.subject.value.trim();               // قيمة الموضوع
    const message = form.message.value.trim();               // قيمة الرسالة

    // نمسح الأخطاء القديمة قبل الفحص
    ['name', 'email', 'subject', 'message'].forEach(function (id) { showError(id, ''); });
    document.getElementById('formSuccess').textContent = ''; // نمسح رسالة النجاح القديمة

    if (name.length < 3) {                                   // الاسم أقل من 3 حروف
      showError('name', 'اكتبي اسمك (3 أحرف على الأقل).');
      valid = false;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;        // شكل البريد الصحيح
    if (!emailPattern.test(email)) {                         // البريد لا يطابق الشكل
      showError('email', 'اكتبي بريدًا صحيحًا مثل name@example.com.');
      valid = false;
    }
    if (subject.length < 3) {                                // الموضوع فارغ أو قصير
      showError('subject', 'اكتبي موضوع الرسالة.');
      valid = false;
    }
    if (message.length < 10) {                               // الرسالة قصيرة
      showError('message', 'اكتبي رسالتك (10 أحرف على الأقل).');
      valid = false;
    }

    if (valid) {                                             // إذا كل الحقول صحيحة
      document.getElementById('formSuccess').textContent = 'تم استلام رسالتك. سنتواصل معك قريبًا.';
      form.reset();                                          // نفرغ الحقول
    }
  });
}

// ===== 3) مؤشر مقارنة قبل وبعد =====
const range = document.getElementById('compareRange');       // شريط التمرير
const compare = document.getElementById('compare');          // صندوق الصورتين

if (range && compare) {                                      // موجودان فقط بصفحة من نحن
  range.addEventListener('input', function () {              // كلما تحرك المؤشر
    compare.style.setProperty('--pos', range.value + '%');   // نغير متغير CSS الذي يقص الصورة
  });
}
