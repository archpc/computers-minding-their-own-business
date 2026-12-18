(() => {
 const rows = [...document.querySelectorAll('details')];
 const search = document.querySelector('input'), status = document.querySelector('select');
 function update(){
   const words = search.value.toLowerCase().trim().split(/\s+/);
   let visible = 0;
   for(const row of rows){
     const text = row.textContent.toLowerCase();
     row.hidden = (status.value !== 'all' && status.value !== row.dataset.status) || !words.every(w => text.includes(w));
     if(!row.hidden) visible++;
   }
   document.querySelector('output').textContent = visible ? visible+' of '+rows.length : 'No matches';
 }
 function reveal(){
   const row = rows.find(r=>'#'+r.id===location.hash);
   if(row){ search.value='';status.value='all';update();row.open=true;row.scrollIntoView(); }
 }
 search.addEventListener('input',update);status.addEventListener('change',update);
 window.addEventListener('hashchange',reveal);update();reveal();
})();
