import{c as m,t as d,e as u,f as R}from"./utils-2YPNCZzL.js";import{b as $,c as T,d as x}from"./ui-components-DSLk-rgW.js";import{Q as s}from"./quiplash-constants-BN55fO7_.js";function h(t,n,e,r){const a=e.filter(o=>!o.isHost);switch(t){case"prompt":_(n,r);break;case"write-answer":C(n,a,r);break;case"vote":P(n,a,r);break;case"reveal":case"reaction":w(n,a,r);break;case"game-end":H(n,a,r);break;default:console.warn(`Unknown phase for Quiplash host renderer: ${t}`)}}function S(t,n,e){h(t.phase,t,n.filter(r=>!r.isHost),e)}function _(t,n){var e;v("challenge",n),g(t,n,s.PROMPT),n.challengeContent.innerHTML=`
    <div class="text-center hb-host-content-stack">
      <div class="hb-host-prompt">${u(((e=t.currentPrompt)==null?void 0:e.text)||"")}</div>
      <p class="text-lg opacity-80">${s.PROMPT_HINT}</p>
    </div>
  `}function C(t,n,e){var r;v("challenge",e),g(t,e,s.WRITE_ANSWER);const a=Object.keys(t.answers),o=n.filter(c=>a.includes(c.id)),l=a.filter(c=>{var p;return(p=t.answers[c])==null?void 0:p.submitted}).length,i=a.length||n.length;e.challengeContent.innerHTML=`
    <div class="text-center hb-host-content-stack">
      <div class="hb-host-prompt">${u(((r=t.currentPrompt)==null?void 0:r.text)||"")}</div>
        <p class="text-lg opacity-80">${s.HOST_WRITE_HINT}</p>
      <div class="text-xl opacity-80 mb-5">
        ${d(l.toString())}/${d(i.toString())}
        ${s.SUBMITTED}
      </div>
      <div class="flex flex-wrap justify-center gap-3">
        ${o.map(c=>{var p;const b=!!((p=t.answers[c.id])!=null&&p.submitted);return`
            <div class="hb-host-status-chip ${b?"is-done":""}">
              ${x(c)}
              <span>${u(c.name)}</span>
              <span>${b?s.SUBMITTED:s.WAITING}</span>
            </div>
          `}).join("")}
      </div>
    </div>
  `}function P(t,n,e){var r;v("challenge",e),g(t,e,s.VOTE);const a=Object.keys(t.votes).length,o=Object.keys(t.answers).length||n.length;e.challengeContent.innerHTML=`
    <div class="text-center hb-host-content-stack hb-host-compact-stack">
      <div class="hb-host-prompt">${u(((r=t.currentPrompt)==null?void 0:r.text)||"")}</div>
      <div class="grid grid-cols-2 gap-4 text-xl mb-6">
        ${t.options.map(l=>O(l)).join("")}
      </div>
      <p class="text-lg opacity-80">${s.HOST_VOTE_HINT}</p>
      <div class="text-xl opacity-80">
        ${d(a.toString())}/${d(o.toString())}
        ${s.VOTED}
      </div>
    </div>
  `}function w(t,n,e){var r;v("results",e);const a=t.currentRoundResult,o=[...(a==null?void 0:a.answerResults)||[]].sort((i,c)=>c.votes-i.votes),l=I(o,(a==null?void 0:a.voteResults)||[],n);e.resultsContainer.innerHTML=$({eyebrow:s.REVEAL,title:((r=t.currentPrompt)==null?void 0:r.text)||"",rows:`${o.map(i=>E(i,n)).join("")}
      <p class="board-result-narrator">${u(l)}</p>`})}function H(t,n,e){v("results",e);const r=Object.values(t.scores).sort((o,l)=>l.totalCoins-o.totalCoins),a=r.map(o=>o.totalCoins);e.resultsContainer.innerHTML=$({eyebrow:s.GAME_OVER,title:s.RESULTS,rows:r.map(o=>{const l=f(n,o.playerId)||{id:o.playerId,name:o.playerName,color:"#64748b"};return T({player:l,rank:m(a,o.totalCoins),detail:[`${s.ANSWER_VOTES}: ${d(o.answerVotes.toString())}`,`${s.HUMAN_VOTES}: ${d(o.humanVotes.toString())}`].join(" | "),reward:`${d(o.totalCoins.toString())} ${s.POINTS}`,tone:m(a,o.totalCoins)===1&&o.totalCoins>0?"winner":"default"})}).join("")})}function g(t,n,e){const r=t.currentPromptIndex+1;n.challengeTitle.textContent=e,n.challengeTimer.textContent=R(t.timeRemaining/1e3),n.challengeProgress.textContent=`${d(r.toString())}/${d(t.totalPrompts.toString())}`}function O(t){return`
    <div class="hb-host-option-card">
      ${u(t.text)}
    </div>
  `}function E(t,n){const r=f(n,t.playerId)||{id:t.playerId,name:t.playerId,color:"#64748b"};return T({player:r,detail:t.text,reward:`${d(t.votes.toString())} ${s.ANSWER_VOTES}`})}function I(t,n,e){const r=Math.max(0,...t.map(i=>i.votes)),a=t.filter(i=>i.votes===r&&r>0),o=a.map(i=>{var c;return((c=f(e,i.playerId))==null?void 0:c.name)||i.playerId}).join(" و "),l=n.filter(i=>i.votedDecoy).length;return a.length>1?`${o} رأی جمع را تقسیم کردند؛ اتاق هنوز داور نهایی ندارد.`:a.length===1&&l>0?`${o} برد؛ جواب‌های کمکی هم ${d(l.toString())} رأی دزدیدند.`:a.length===1?`${o} این موقعیت را بامزه‌تر از بقیه تمام کرد.`:"این دور رأی برنده نداشت؛ موقعیت بعدی فرصت جبران است."}function f(t,n){return n&&t.find(e=>e.id===n)||null}function v(t,n){n.challengeContainer.classList.toggle("hidden",t!=="challenge"),n.resultsContainer.classList.toggle("hidden",t!=="results"),n.finalResults!==n.resultsContainer&&n.finalResults.classList.add("hidden")}function y(){}const V=Object.freeze(Object.defineProperty({__proto__:null,cleanupHandlers:y,renderGameScreen:S,renderPhase:h},Symbol.toStringTag,{value:"Module"})),N=Object.freeze(Object.defineProperty({__proto__:null,cleanupHandlers:y,renderGameScreen:S,renderPhase:h},Symbol.toStringTag,{value:"Module"}));export{V as q,N as s};
