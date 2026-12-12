(() => {
 const mode = document.body.dataset.mode;
 if (!['round','challenge'].includes(mode)) return;
 const tasks = window.BLUFF_TASKS;
 const card = document.getElementById('task');
 const draw = document.getElementById('draw');
 const another = document.getElementById('another');
 let level = 1;
 const history = new Map();
 const el = (tag,content,cls) => { const n=document.createElement(tag); n.textContent=content; if(cls)n.className=cls; return n; };
 function detail(label,content){const d=el('div','','detail'); d.append(el('b',label),el('p',content)); return d;}
 function deck(){return mode==='round'?tasks.rounds:tasks.challenges[level];}
 function reset(){card.replaceChildren(el('div','✦  '+(mode==='round'?'RAUNDA KĀRTS':level+'. LĪMENIS'),'eyebrow'),el('h2','Viss sākas ar vienu kārti.'),el('p','Nospied pogu, lai izlozētu uzdevumu.'));another.disabled=true;}
 function next(){const key=mode==='round'?'round':String(level), list=deck(); if(!list?.length){card.replaceChildren(el('p','Šajā komplektā vēl nav uzdevumu.'));return;} let state=history.get(key)||{used:new Set(),last:null}; let available=list.filter(t=>!state.used.has(t.id)); if(!available.length){state.used.clear();available=list.filter(t=>t.id!==state.last);if(!available.length)available=list;} const item=available[Math.floor(Math.random()*available.length)];state.used.add(item.id);state.last=item.id;history.set(key,state);card.replaceChildren(el('div','✦  '+(mode==='round'?item.category:level+'. LĪMENIS'),'eyebrow'),el('h2',item.title),el('p',item.description),detail('KĀ IZPILDĪT',item.instructions));if(item.winner)card.append(detail('KĀ NOSAKA UZVARĒTĀJU',item.winner));another.disabled=false;}
 document.querySelectorAll('.level').forEach(b=>b.addEventListener('click',()=>{level=Number(b.dataset.level);document.querySelectorAll('.level').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));reset();}));draw.addEventListener('click',next);another.addEventListener('click',next);reset();
})();
