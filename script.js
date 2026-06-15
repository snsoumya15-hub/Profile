const obs = new IntersectionObserver(es => es.forEach(e => {
    if(e.isIntersecting){e.target.classList.add('visible');obs.unobserve(e.target)}
  }),{threshold:0.08});
  document.querySelectorAll('.reveal').forEach(r => obs.observe(r));

  function toggleCap(id,btn){
    const el=document.getElementById(id);
    if(!el.dataset.exp){el.style.webkitLineClamp='unset';el.style.overflow='visible';el.style.display='block';btn.textContent='Show less';el.dataset.exp='1'}
    else{el.style.webkitLineClamp='4';el.style.overflow='hidden';el.style.display='-webkit-box';btn.textContent='Read more';delete el.dataset.exp}
  }