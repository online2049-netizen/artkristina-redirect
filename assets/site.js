// Показываем e-mail только после нажатия посетителя.
const reveal = document.getElementById('reveal-email');
const emailLink = document.getElementById('email-address');
if (reveal && emailLink) {
  reveal.addEventListener('click', () => {
    const address = ['lovelogic','yandex.ru'].join(String.fromCharCode(64));
    emailLink.textContent = address;
    emailLink.href = 'mailto:' + address;
    emailLink.hidden = false;
    reveal.setAttribute('aria-expanded','true');
    reveal.hidden = true;
    emailLink.focus();
  }, {once:true});
}
// При открытии HTML локально существующие картинки могут быть только на сайте.
if (location.protocol === 'file:') {
  document.querySelectorAll('img[data-existing]').forEach(img => {
    const fallback = () => {
      if (img.dataset.fallbackUsed) return;
      img.dataset.fallbackUsed = 'true';
      img.src = 'https://www.artkristina.ru/' + img.dataset.existing;
    };
    img.addEventListener('error', fallback);
    if (img.complete && !img.naturalWidth) fallback();
  });
}
// Старый якорь /#about продолжает работать из сохранённых ссылок.
if (document.body.classList.contains('home-page') && location.hash === '#about') {
  location.replace('about.html');
}
// Существующий счётчик Яндекс.Метрики, только на основном домене, не в локальном просмотре.
if (['artkristina.ru','www.artkristina.ru'].includes(location.hostname)) {
  (function(m,e,t,r,i,k,a){
    m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
    m[i].l=1*new Date();
    for(var j=0;j<document.scripts.length;j++){if(document.scripts[j].src===r){return;}}
    k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a);
  })(window,document,'script','https://mc.yandex.ru/metrika/tag.js?id=115669455','ym');
  ym(115669455,'init',{ssr:true,webvisor:true,clickmap:true,ecommerce:'dataLayer',referrer:document.referrer,url:location.href,accurateTrackBounce:true,trackLinks:true});
}
