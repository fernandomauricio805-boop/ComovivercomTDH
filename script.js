// script.js - interação simples (menu + aplicar definições)
document.addEventListener('DOMContentLoaded', function(){
  // Menu toggle (mobile)
  const btn = document.querySelector('.menu-toggle');
  const menu = document.querySelector('.menu');
  if(btn && menu){
    btn.addEventListener('click', ()=> {
      menu.classList.toggle('show');
      menu.style.display = menu.style.display === 'flex' ? 'none' : 'flex';
    });
  }

  // Ano no rodapé
  const y = document.getElementById('year');
  if(y) y.textContent = new Date().getFullYear();

  // aplicar definições guardadas (tema + fontsize)
  try{
    const settings = JSON.parse(localStorage.getItem('vctdh_settings')||'{}');
    if(settings.theme === 'light'){
      document.documentElement.style.setProperty('--bg','#f3f7fb');
      document.documentElement.style.setProperty('--surface','#fff');
      document.documentElement.style.setProperty('--card','#fff');
      document.documentElement.style.setProperty('--text','#0f1724');
    } else if(settings.theme === 'dark'){
      // default already dark
    }
    if(settings.fontSize) document.documentElement.style.fontSize = settings.fontSize + 'px';
  }catch(e){}
});