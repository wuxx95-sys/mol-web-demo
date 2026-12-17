(()=>{const L=window.LINKS||{},$=s=>[...document.querySelectorAll(s)],D=document.querySelector('.film'),V=D.querySelector('video');
// 雛型：帶著「從哪一段離開」過去，雛型的返回按鈕就能回到同一段
$('[data-go]').forEach(a=>{const [k,h]=a.dataset.go.split('#');if(!L[k]){a.addEventListener('click',()=>D.open&&D.close());return}a.href=L[k]+(L[k].includes('?')?'&':'?')+'from=intro&at='+a.dataset.at+(h?'#'+h:'');a.querySelector('small')?.remove()});
// 影片：在本頁播放，播完接到介紹或雛型；網址結尾 #film 會直接打開影片
if(L.film){V.src=L.film;D.classList.add('has');$('[data-film] small').forEach(e=>e.remove())}
const open=()=>{D.classList.remove('done');D.showModal();if(L.film){V.currentTime=L.filmStart||0;V.play().catch(()=>{})}};
$('[data-film]').forEach(b=>b.onclick=open);const fin=()=>{V.pause();document.fullscreenElement&&document.exitFullscreen();D.classList.add('done')};V.onended=fin;V.ontimeupdate=()=>{if(L.filmEnd&&V.currentTime>=L.filmEnd)fin()};V.onplay=()=>D.classList.remove('done');
D.querySelector('.fx').onclick=()=>D.close();D.onclick=e=>{if(e.target===D)D.close()};D.addEventListener('close',()=>V.pause());
D.querySelector('[data-intro]').onclick=()=>{D.close();document.querySelector('#concept').scrollIntoView()};
if(location.hash==='#film')open()})();
