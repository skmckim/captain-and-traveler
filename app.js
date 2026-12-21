function launch(catalog){
const trips=[],groups={'All journeys':[]},zones={}
function safe(x){return String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')}
for(const row of catalog){
 const id=row.id
 if(!Number.isInteger(id)||id<0||trips[id]||!(row.note?/^https:\/\//.test(row.source):/^[a-zA-Z0-9_-]{11}$/.test(row.source)))throw Error('Check row '+id)
 trips[id]=[row.title,row.place,row.type,row.source,row.note].map(safe)
 zones[id]=row.zone
 groups['All journeys'].push(id)
 for(const label of row.collections)(groups[safe(label)]??=[]).push(id)
}
function tick(){
 document.querySelectorAll('time[data-zone]').forEach(el=>el.textContent=new Date().toLocaleString('en-US',{weekday:'short',hour:'numeric',minute:'2-digit',timeZone:el.dataset.zone})+' local time')
}
setInterval(tick,15000)
let collection="All journeys"
let data={Gail:{f:[],v:{}},Glenn:{f:[],v:{}},name:'Gail'},ok=true
try{data=JSON.parse(localStorage.voyages1||'null')||data;localStorage.voyages1=JSON.stringify(data)}catch{ok=false}
const main=document.querySelector('main'),nav=document.querySelector('nav'),note=document.querySelector('dialog'),who=()=>data[data.name]
if(!data.camUpdate){for(let person of [data.Gail,data.Glenn]){person.f=person.f.filter(id=>id!==8);delete person.v[8]}data.camUpdate=true;save()}
function restore(){collection=Object.hasOwn(groups,who().last)?who().last:'All journeys'}
const ticket = new URL(location.href)
const profile = ticket.searchParams.get('profile')
if (profile === 'Gail' || profile === 'Glenn') {
  data.name = profile
  save()
  ticket.searchParams.delete('profile')
  history.replaceState(null, '', ticket.href)
}
restore()
function save(){try{localStorage.voyages1=JSON.stringify(data)}catch{ok=false}}
function go(p){
 if(p==='Explore' && ['#Favorites','#Passport','#Explore',''].includes(location.hash)){
   collection='All journeys'
   who().last=collection
   save()
   if(!location.hash || location.hash==='#Explore'){render();scrollTo(0,0);return}
 }
 location.hash=p
}
function fav(i){let f=who().f;if(f.includes(i))f.splice(f.indexOf(i),1);else f.push(i);save();render()}
function stamp(i){who().v[i]=new Date().toLocaleDateString();save();render()}
function photo(i){
if(zones[i]){
const scene=({8:1,35:3,36:1,37:3,38:1,39:3,40:0,41:0,42:2,32:4})[i]??0
return '<span class="cam">'+photo(scene)+'<span class="tag">◉ LIVE CAM</span>'+trips[i][1]+'<time data-zone="'+safe(zones[i])+'"></time></span>'
}
if(i>=6)return '<span class="scene"><img loading="lazy" alt="" src="https://i.ytimg.com/vi/'+trips[i][3]+'/hqdefault.jpg" onerror="this.remove()"></span>'
return '<span class="photo" style="--x:'+i%2*100+'%;--y:'+Math.floor(i/2)*50+'%"></span>'}
function render(){
let p=location.hash.slice(1)||'Explore',i=Number(p),u=who(),n=data.name
nav.innerHTML=['Explore','Favorites','Passport'].map(x=>'<button aria-pressed="'+(x===p)+'" onclick="go(this.textContent)">'+x+'</button>').join('')
let s='<div class=row><label>For <select onchange="data.name=this.value;restore();save();render()"><option '+(n=='Gail'?'selected':'')+'>Gail</option><option '+(n=='Glenn'?'selected':'')+'>Glenn</option></select></label><button onclick="note.showModal()">Christmas card</button></div>'
if(trips[i]){
let [title,place,desc,q,info]=trips[i],f=u.f.includes(i)
s+='<p><button onclick="go(\'Explore\')">← Back to collection</button></p><article>'+photo(i)+'<div class=pad><small style="color:#805215">'+place+'</small><h1>'+title+'</h1><p>'+(info||desc)+'</p><div class=row><a class=gold target=_blank rel=noopener href="'+(info?q:'https://www.youtube.com/watch?v='+encodeURIComponent(q))+'">'+(i===41?'Check Skyline camera':info?'Open live camera':'Watch on YouTube')+' ↗</a>'+(i===41?'<a class=dark href="#13">Inside Notre-Dame · Recorded tour</a>':'')+'<button onclick="fav('+i+')">'+(f?'♥ Remove favorite':'♡ Add favorite')+'</button></div><hr>'+(u.v[i]?'<p>Stamped '+u.v[i]+' · <button onclick="go(\'Passport\')">View passport</button></p>':'<button class=dark onclick="stamp('+i+')">Stamp '+n+'’s passport</button>')+'</div></article>'
}else{
let pass=p=='Passport',home=!pass&&p!='Favorites',ids=home?(n=='Gail'?[...new Set([40,0,41,42,2,7,6,...groups[collection]])]:[...new Set([8,39,1,6,12,...groups[collection]])]).filter(j=>groups[collection].includes(j)):pass?Object.keys(u.v).map(Number):u.f
s+='<h1>'+(home?'Where to, '+n+'?':n+'’s '+p)+'</h1>'+(home?'<div class=row><select aria-label="Collection" onchange="filterCards(this.value)">'+Object.keys(groups).map(k=>'<option '+(collection===k?'selected':'')+'>'+k+'</option>').join('')+'</select><button class=gold onclick="surprise()">Surprise me</button></div>':pass?ids.length+' of '+trips.length+' journeys stamped':'')
if(!ids.length)s+='<p>'+(pass?'Open a journey and tap the passport button to collect your first stamp.':'Open a journey and tap Add favorite to save it here.')+'</p><button onclick="go(\'Explore\')">Explore journeys</button>'
s+='<div class=grid>'+ids.filter(j=>trips[j]).map(j=>'<article data-id="'+j+'"><button onclick="go('+j+')">'+photo(j)+'<b>'+(u.f.includes(j)?'<span class=heart>♥</span>':'')+'<small>'+trips[j][1]+' · '+trips[j][2]+'</small>'+trips[j][0]+'</b>'+(pass?'<span class=stamp>VISITED<br>'+u.v[j]+'</span>':'')+'</button></article>').join('')+'</div>'
}
main.innerHTML=s+'<footer>'+(ok?'Favorites and stamps stay in this browser.':'Saving unavailable. Changes last until you close or reload this page.')+' Video previews and playback require internet access. Camera artwork is illustrative.</footer>';tick()
}
function filterCards(v){collection=v;who().last=v;save();render()}
function surprise(){let cards=document.querySelectorAll('article:not([hidden]) button');cards[Math.floor(Math.random()*cards.length)].click()}
Object.assign(window,{go,fav,stamp,restore,save,render,filterCards,surprise,note,nav,data})
note.addEventListener('close',()=>{data.greeted=true;save()})
onhashchange=()=>{render();scrollTo(0,0)};render()

if(!data.greeted)note.showModal()
}
fetch('./catalog.json',{cache:'no-store'}).then(r=>r.json()).then(launch).catch(()=>{document.querySelector('main').textContent='Journeys could not load. Check your connection and reload.'})