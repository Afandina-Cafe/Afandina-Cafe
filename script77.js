// الهامبرجر
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
hamburger.addEventListener('click', () => {
  navMenu.classList.toggle('active');
});

// فتح وغلق الأقسام في المنيو
const circleCards = document.querySelectorAll('.circle-card');
const menuItemsContainer = document.getElementById('menu-items');

const menuData = {
  "مشروبات ساخنة": ["شاي: 20","شاي براد: 28","شاي نكهات: 25"],
  "القهوة": ["قهوة تركي: 30","قهوة بندق: 40"],
  "آيس كوفي": ["آيس لاتيه: 52","آيس كابتشينو: 52"],
  "فرابيه": ["فرابيه كلاسيك:52","فرابيه كراميل:57"],
  "ميلك شيك": ["أوريو:55","لوتس:55"],
  "مشروبات غازية": ["بيبسي:33","سفن:33"],
  "عصائر": ["مانجو:55","فراولة:45"],
  "كوكتيلات": ["فلوريدا:62","مانجو بيري:58"],
  "مشروبات مثلجة": ["آيس تشوكليت:52","آيس لاتييه:45"],
  "حلويات": ["مولتن كيك:80","تشيز كيك:65"],
  "إضافات": ["مياه معدنية:10","إضافة حليب:15"]
};

circleCards.forEach(card => {
  card.addEventListener('click', () => {
    const section = card.getAttribute('data-items');
    const items = menuData[section];
    let html = `<h3>${section}</h3>`;
    html += '<ul>';
    items.forEach(i => {
      html += `<li>${i}</li>`;
    });
    html += '</ul>';
    menuItemsContainer.innerHTML = html;
  });
});

// إرسال التعليقات عبر EmailJS
const form = document.getElementById('comment-form');
const message = document.getElementById('comment-message');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value;
  const comment = document.getElementById('comment').value;
  
  emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', {name, comment})
    .then(() => {
      message.textContent = 'تم إرسال تعليقك للادارة';
      form.reset();
    })
    .catch(err => {
      message.textContent = 'حدث خطأ، حاول مرة اخرى';
      console.error(err);
    });
});