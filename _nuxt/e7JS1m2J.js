//# allFunctionsCalledOnLoad
import{t as e}from"./DsUYkG0X.js";function t(e){return e.replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e])}function n(n,r,i){return`
    <div class="flex-start" style="color:var(--main-text1)">
      ${n(`baseTokenPool`)}
      <span class="text-12px ml-5px">
        ${e(r||0)}
        <span class="text-11px ml-4px">
          ${t(String(i??``))}
        </span>
      </span>
    </div>
  `}function r(e,t,n){return t!==`main`&&t!==`rwa`?``:`<div style="color: var(--secondary-text1); font-size: 11px; line-height: 16px; ${n?`margin-top: 4px;`:``} display: flex; align-items: center;">
        <img src="https://www.iconaves.com/address_portrait/KOL_V.png" style="width: 14px; height: 14px; margin-right: 4px; border-radius: 50%; vertical-align: middle;">${e(t===`rwa`?`quoteTagVerifiedRwa`:`quoteTagMainstream`)}
      </div>`}function i(e,t,n=``){return!e&&!t&&!n?``:`
    <div style="margin-bottom: 10px;margin-top: 4px">
      ${e?`<div style="margin-bottom: 4px;">${e}</div>`:``}
      ${t}
      ${n}
    </div>
  `}export{i as n,r,n as t};