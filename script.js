
// Show topbar when mouse is near top (y <= 30) or when user scrolls up quickly
(function(){
  const topbar = document.getElementById('topbar');
  let lastY = window.scrollY;
  let visible = false;
  function show() {
    if(!visible){ topbar.classList.add('show'); visible = true; }
  }
  function hide() {
    if(visible){ topbar.classList.remove('show'); visible = false; }
  }

  // mouse move
  window.addEventListener('mousemove', (e) => {
    if(e.clientY <= 30) show();
    else if(window.scrollY > 120) {
      // hide unless mouse is at top
      hide();
    }
  });

  // show on touch at very top (mobile)
  window.addEventListener('touchstart', (e)=> {
    if(e.touches && e.touches[0] && e.touches[0].clientY <= 30) show();
  });

  // show when user scrolls up rapidly
  window.addEventListener('scroll', ()=> {
    const y = window.scrollY;
    if(y < 60) { show(); return; }
    if(y < lastY) { show(); } else { hide(); }
    lastY = y;
  });

  // initial show if near top
  if(window.scrollY < 60) show();

})();
