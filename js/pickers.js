import { state, set } from './state.js';

// Deterministic scene thumb per option: wall/floor tones from the name,
// so every card reads as a scene, not a text row. Real photos can drop
// in later by giving an option a thumb URL.
const PALETTES = [
  ['#f3e2b3','#d9b45c'],['#dfeccf','#9fbf7e'],['#f6dfe8','#d9a7bd'],
  ['#d7e6f5','#93b4d4'],['#f5ddc8','#d29a6b'],['#e6ddf2','#a78fc4'],
  ['#fdeec9','#e8b34b'],['#d9efe9','#7fb8a6'],['#f2d7d5','#c47b74'],
  ['#e8e2d5','#b3a284'],['#2c3550','#55628c'],['#5b1f2e','#9c4258'],
];
function hash(s){let h=0;for(const ch of s)h=(h*31+ch.charCodeAt(0))>>>0;return h;}
export function thumbStyle(name){
  const [a,b]=PALETTES[hash(name)%PALETTES.length];
  return `background:linear-gradient(180deg,${a} 0 64%,${b} 64% 100%)`;
}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const norm=o=>typeof o==='string'?{value:o,label:o,detail:''}:{value:o.id??o.name,label:o.name,detail:o.note||o.mood||o.detail||''};

// Space pattern: label + Suggested badge, thumb button, expanding
// panel with count, search and a 2-col card grid.
export function photoPicker(el, field, options, onChange, tag=''){
  const opts=options.map(norm);
  const cur=opts.find(o=>o.value===state[field])||opts[0];
  const suggested=!state.locked.has(field);
  el.innerHTML=`
    <div class="picker-label">${esc(el.dataset.label||field)}
      ${suggested?'<span class="badge">Suggested</span>':''}</div>
    <button type="button" class="picker-btn" aria-expanded="false">
      <span class="picker-thumb"><span class="scene" style="${thumbStyle(cur.label)}"></span></span>
      <span class="picker-main"><b>${esc(cur.label)}</b><span>${esc(cur.detail||tag)}</span></span>
      <span class="chev">&#8964;</span>
    </button>
    <div class="picker-panel" hidden>
      <div class="picker-tools"><span class="count">${opts.length} options</span>
      <input type="text" placeholder="Search" aria-label="Search options"></div>
      <div class="picker-grid"></div>
    </div>`;
  const btn=el.querySelector('.picker-btn'), panel=el.querySelector('.picker-panel'),
        grid=el.querySelector('.picker-grid'), search=el.querySelector('input');
  const draw=q=>{
    grid.innerHTML='';
    for(const o of opts.filter(o=>o.label.toLowerCase().includes(q))){
      const card=document.createElement('button');
      card.type='button'; card.className='opt-card'+(o.value===state[field]?' on':'');
      card.innerHTML=`<div class="opt-img"><span class="scene" style="${thumbStyle(o.label)}"></span>
        ${tag?`<span class="opt-tag">${esc(tag)}</span>`:''}<span class="opt-check">&#10003;</span></div>
        <div class="opt-name">${esc(o.label)}</div>
        ${o.detail?`<div class="opt-detail">${esc(o.detail)}</div>`:''}`;
      card.onclick=()=>{set(field,o.value);onChange();};
      grid.append(card);
    }
    if(!grid.children.length)grid.innerHTML='<p class="note">No match.</p>';
  };
  draw('');
  btn.onclick=()=>{panel.hidden=!panel.hidden;btn.setAttribute('aria-expanded',String(!panel.hidden));};
  search.oninput=()=>draw(search.value.trim().toLowerCase());
}

export function chipGroup(el, field, options, onChange){
  el.innerHTML='';
  for(const opt of options){
    const o=norm(opt), b=document.createElement('button');
    b.type='button'; b.className='chip'+(state[field]===o.value?' chip-on':'');
    b.textContent=o.label; b.setAttribute('aria-pressed',String(state[field]===o.value));
    b.onclick=()=>{set(field,o.value);onChange();};
    el.append(b);
  }
}
export function toggleGroup(el, field, options, onChange){
  el.innerHTML='';
  for(const opt of options){
    const b=document.createElement('button'), on=state[field].includes(opt);
    b.type='button'; b.className='chip'+(on?' chip-on':''); b.textContent=opt;
    b.setAttribute('aria-pressed',String(on));
    b.onclick=()=>{state[field]=on?state[field].filter(x=>x!==opt):[...state[field],opt];onChange();};
    el.append(b);
  }
}
export function selectField(el, field, options, onChange){
  el.innerHTML='';
  for(const opt of options){
    const o=norm(opt), el2=document.createElement('option');
    el2.value=o.value; el2.textContent=o.label; el.append(el2);
  }
  el.value=state[field];
  el.onchange=()=>{set(field,el.value);onChange();};
}
