import{a as p,S as m,i as n}from"./assets/vendor-CFFvTae-.js";(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))a(e);new MutationObserver(e=>{for(const t of e)if(t.type==="childList")for(const s of t.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&a(s)}).observe(document,{childList:!0,subtree:!0});function i(e){const t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?t.credentials="include":e.crossOrigin==="anonymous"?t.credentials="omit":t.credentials="same-origin",t}function a(e){if(e.ep)return;e.ep=!0;const t=i(e);fetch(e.href,t)}})();const d="56857703-f84f39356c5aa97145c5e1f6b";async function g(o){return(await p.get(`https://pixabay.com/api/?key=${d}&q=${o}&image_type=photo&orientation=horizontal&safesearch=true&per_page=40&page=1`)).data}const c=document.querySelector(".gallery"),l=document.querySelector(".loader");let y=new m(".gallery a",{captionsData:"alt"});function h(o){const r=o.map(({webformatURL:i,largeImageURL:a,tags:e,likes:t,views:s,comments:u,downloads:f})=>`<a href="${a}" class="galleryItem">
      <img src="${i}" alt="${e}" title="${e}" loading="lazy" />
      <div class="info">
        <p class="info-item">
          <b>Likes</b>
          ${t}
        </p>
        <p class="info-item">
          <b>Views</b>
          ${s}
        </p>
        <p class="info-item">
          <b>Comments</b>
          ${u}
        </p>
        <p class="info-item">
          <b>Downloads</b>
          ${f}
        </p>
      </div>
    </a>`).join("");c.innerHTML=r,y.refresh()}function b(){c.innerHTML=""}function L(){l.classList.add("active")}function $(){l.classList.remove("active")}const S=document.querySelector(".form");S.addEventListener("submit",o=>{o.preventDefault();const r=o.target.elements["search-text"].value.trim();if(r===""){n.error({title:"Sorry, there are no images matching your search query. Please try again!",position:"topRight"});return}b(),L(),g(r).then(i=>{if(i.hits.length===0){n.error({title:"Sorry, there are no images matching your search query. Please try again!",position:"topRight"});return}h(i.hits)}).catch(()=>{n.error({title:"Something went wrong. Please try again!",position:"topRight"})}).finally(()=>{$()}),o.target.reset()});
//# sourceMappingURL=index.js.map
