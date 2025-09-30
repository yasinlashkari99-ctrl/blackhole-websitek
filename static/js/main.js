document.addEventListener('DOMContentLoaded', function(){
  const imgs = document.querySelectorAll('.gallery img');
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightbox-img');
  const closeBtn = document.querySelector('.lightbox-close');

  imgs.forEach(img=>{
    img.addEventListener('click', ()=>{
      lbImg.src = img.src;
      lightbox.classList.add('visible');
      lightbox.setAttribute('aria-hidden','false');
    });
  });

  closeBtn.addEventListener('click', ()=>{
    lightbox.classList.remove('visible');
    lightbox.setAttribute('aria-hidden','true');
  });

  lightbox.addEventListener('click', e=>{
    if(e.target === lightbox) {
      lightbox.classList.remove('visible');
      lightbox.setAttribute('aria-hidden','true');
    }
  });
});