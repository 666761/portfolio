// All results are in the HTML so the portfolio also works offline without JavaScript.
document.querySelectorAll('[data-mode]').forEach(group => {
  const buttons = [...group.querySelectorAll('button')];
  const panel = group.closest('.panel');
  function show(value) {
    buttons.forEach(b => b.setAttribute('aria-pressed',String(b.dataset.value===value)));
    if (group.dataset.mode==='round') {
      panel.querySelectorAll('[data-round]').forEach(el=>el.hidden=el.dataset.round!==value);
      return;
    }
    let yes=0, all=0;
    panel.querySelectorAll('.rankgrid > div').forEach(col=>{
      let selected=0;
      col.querySelectorAll('li').forEach((li,i)=>{
        li.hidden=i>=Number(value);
        if(!li.hidden){
          all++;
          if(li.classList.contains('vote0')) selected++;
        }
      });
      col.querySelector('h3 span').textContent=selected+'/'+value;
      yes+=selected;
    });
    panel.querySelector('#total').textContent=(value==='12'?'全部候选':('每组前 '+value+' 名'))+'中有 '+yes+' / '+all+' 条值得选';
  }
  buttons.forEach(b=>b.addEventListener('click',()=>show(b.dataset.value)));
  show(group.dataset.mode==='round'?'2':'5');
  group.hidden=false;
});
