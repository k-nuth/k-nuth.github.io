// Sweep a short pulse through the visible navigation wordmark.
(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let timer, spark, glow;

  function schedule() {
    clearTimeout(timer);
    glow?.cancel();
    glow = null;
    spark?.remove();
    spark = null;
    if (!document.hidden && !reduced.matches) {
      timer = setTimeout(flash, 6000 + Math.random() * 9000);
    }
  }

  function flash() {
    const logo = document.querySelector(
      '#initial-menu:not(.hidden-menu) .nav-brand img, #floating-navbar.show #navbar-logo, .scrolled .navbar-logo'
    );
    if (!logo?.offsetWidth || !logo.naturalWidth) return schedule();

    // A sibling shares the image's positioning context and follows the menu on scroll.
    spark = document.createElement('span');
    spark.className = 'logo-spark';
    spark.setAttribute('aria-hidden', 'true');
    const {width, height} = logo.getBoundingClientRect();
    Object.assign(spark.style, {
      position: 'absolute', pointerEvents: 'none',
      left: logo.offsetLeft + 'px', top: logo.offsetTop + 'px',
      width: width + 'px', height: height + 'px',
      mask: 'url("' + logo.currentSrc + '") center / contain no-repeat',
      background: 'linear-gradient(112deg, transparent 37%, #a67bfc 47%, #f6edff 50%, #ac72ff 53%, transparent 62%) 100% 0 / 300% 100% no-repeat'
    });
    logo.after(spark);
    spark.animate([
      {backgroundPosition: '100% 0'},
      {backgroundPosition: '0% 0'}
    ], 720);
    glow = logo.animate([
      {filter: 'drop-shadow(0 0 0 transparent)'},
      {filter: 'drop-shadow(0 0 5px #ac72ffcc)', offset: 0.44},
      {filter: 'drop-shadow(0 0 0 transparent)'}
    ], {duration: 720, composite: 'add'});
    timer = setTimeout(schedule, 720);
  }

  document.addEventListener('visibilitychange', schedule);
  reduced.addEventListener('change', schedule);
  schedule();
})();
