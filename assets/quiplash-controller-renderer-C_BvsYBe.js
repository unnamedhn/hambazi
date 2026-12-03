import{c as X,t as p,e as b,f as Y}from"./utils-CZsXTXcM.js";import{b as M,c as q}from"./theme-registry-DwhR3uxj.js";import{r as y,a as z}from"./ui-components-I0W9Nx_U.js";import{Q as r,a as k}from"./quiplash-constants-D7iRJw8n.js";const C=new Map,A=new Map,I=new Map;let L=null,m=null,g=null,$=null,E=null,R=null,w=null,O=null;const N="صفحهٔ اصلی رو ببین",F="رتبهٔ تو";function cn(n,t,o,i){var e;switch(w=n,O=((e=t.currentPrompt)==null?void 0:e.id)||null,["reveal","reaction"].includes(n)||(g=null),n){case"prompt":J(t,i);break;case"write-answer":Z(t,o,i);break;case"vote":nn(t,o,i);break;case"reveal":case"reaction":tn(t,o,i);break;case"game-end":on(t,o,i);break;case"lobby":break;default:console.warn(`Unknown phase for Quiplash controller renderer: ${n}`)}}function J(n,t){v(),V(t),P(n,t,r.PROMPT),t.challengeInfo.textContent=r.PROMPT_HINT,t.challengeQuestion.innerHTML=x(n),t.optionsContainer.innerHTML=h(r.PROMPT_WAITING)}function Z(n,t,o){var i,e;V(o),P(n,o,r.WRITE_ANSWER),o.challengeInfo.textContent=r.WRITE_HINT,o.challengeQuestion.innerHTML=x(n);const s=((i=n.currentPrompt)==null?void 0:i.id)||"none";if(!!!n.answers[t]){v(),o.optionsContainer.innerHTML=h(r.WAITING);return}if(!!((e=n.answers[t])!=null&&e.submitted)||E===s){v(),o.optionsContainer.innerHTML=h(r.SUBMITTED);return}W(n,t,o)}function nn(n,t,o){var i;if(V(o),P(n,o,r.VOTE),o.challengeInfo.textContent=r.VOTE_HINT,o.challengeQuestion.innerHTML=x(n),!!!n.answers[t]){v(),o.optionsContainer.innerHTML=h(r.WAITING);return}const s=((i=n.currentPrompt)==null?void 0:i.id)||"none";if(!!n.votes[t]||R===s){v(),o.optionsContainer.innerHTML=h(r.VOTED);return}U(n,t,o)}function tn(n,t,o){var i;const e=JSON.stringify([n.phase,(i=n.currentPrompt)==null?void 0:i.id,t,n.resultVersion,n.currentRoundResult,n.options,n.reactionContinueOwnerId,n.reactionContinueEnabled]);if(g===e&&$===o.myResult&&o.myResult.childElementCount>0)return;g=e,$=o.myResult,v(),D(o,r.REVEAL);const s=n.currentRoundResult,u=s==null?void 0:s.voteResults.find(d=>d.playerId===t),a=s==null?void 0:s.answerResults.find(d=>d.playerId===t),l=n.options.find(d=>d.id===(u==null?void 0:u.votedOptionId)),T=((u==null?void 0:u.coinsEarned)||0)+((a==null?void 0:a.coinsEarned)||0);if(o.myResult.innerHTML=y({cue:N,title:r.REVEAL,summary:(l==null?void 0:l.text)||r.NO_VOTE,tone:u!=null&&u.votedDecoy?"default":"success",reward:{value:`+${p(T.toString())}`,label:r.POINTS},body:a?`
      <div class="hb-result-detail-stack">
        <div>
          <span>${r.YOUR_ANSWER}</span>
          <strong>${b(a.text)}</strong>
          <small>${p(a.votes.toString())} ${r.ANSWER_VOTES}</small>
        </div>
      </div>
    `:""}),n.phase!=="reaction")return;const S=n.reactionContinueOwnerId===t?`<button type="button" class="hb-primary-button qp-reaction-continue" ${n.reactionContinueEnabled?"":"disabled"}>${n.reactionContinueEnabled?r.CONTINUE:r.CONTINUE_WAIT}</button>`:`<p class="hb-result-cue">${r.CONTINUE_OTHERS}</p>`;o.myResult.insertAdjacentHTML("beforeend",S);const c=o.myResult.querySelector(".qp-reaction-continue");if(c&&n.reactionContinueEnabled&&n.currentPrompt){const d=H=>{var _;if(H.preventDefault(),c.hasAttribute("disabled"))return;c.setAttribute("disabled","");const K=M.sendGameEvent("QP_RESULT_CONTINUE",{playerId:t,promptId:(_=n.currentPrompt)==null?void 0:_.id,actionId:q("qp-result")});Promise.resolve(K).then(j=>{j===!1&&g===e&&c.isConnected&&c.removeAttribute("disabled")})};c.addEventListener("click",d),c.addEventListener("touchstart",d,{passive:!1}),C.set(c,d)}}function on(n,t,o){var i;v(),D(o,r.GAME_OVER);const e=Object.values(n.scores).sort((a,l)=>l.totalCoins-a.totalCoins),s=n.scores[t],u=s?X(e.map(a=>a.totalCoins),s.totalCoins):Math.max(1,e.length);o.myResult.innerHTML=y({cue:N,title:`${F}: ${p(u.toString())}`,summary:r.RESULTS,tone:u===1&&((i=s==null?void 0:s.totalCoins)!=null?i:0)>0?"success":"default",reward:s?{value:p(s.totalCoins.toString()),label:r.POINTS}:void 0,body:s?`
      <div class="hb-km-stat-grid">
        <div>${r.ANSWER_VOTES}<strong>${p(s.answerVotes.toString())}</strong></div>
        <div>${r.HUMAN_VOTES}<strong>${p(s.humanVotes.toString())}</strong></div>
      </div>
    `:""})}function P(n,t,o){const i=n.currentPromptIndex+1;Q(t,`${p(i.toString())}/${p(n.totalPrompts.toString())}`,o),t.timer.textContent=Y(n.timeRemaining/1e3),t.challengeInfo.textContent=""}function x(n){var t;return`
    <div class="hb-km-question">${b(((t=n.currentPrompt)==null?void 0:t.text)||"")}</div>
  `}function W(n,t,o){var i;const e=((i=n.currentPrompt)==null?void 0:i.id)||"none",s=`${e}:write`;if(L===s&&o.optionsContainer.querySelector(".quiplash-answer-input"))return;v(),L=s,m=null,g=null,$=null;const u=A.get(e)||"";o.optionsContainer.innerHTML=`
    <div class="hb-text-entry">
      <textarea
        class="quiplash-answer-input hb-textarea"
        rows="4"
        maxlength="${k.MAX_ANSWER_LENGTH}"
        dir="auto"
        inputmode="text"
        placeholder="${b(r.PLACEHOLDER)}"
      >${b(u)}</textarea>
      <div class="hb-input-meta">
        <span>${r.CHARACTER_LIMIT} ${p(k.MAX_ANSWER_LENGTH.toString())}</span>
        <span class="quiplash-char-count">${p(u.length.toString())}</span>
      </div>
      <button
        class="quiplash-submit-button hb-primary-button disabled:opacity-40"
        ${u.trim()?"":"disabled"}
      >
        ${r.SUBMIT}
      </button>
    </div>
  `;const a=o.optionsContainer.querySelector(".quiplash-answer-input"),l=o.optionsContainer.querySelector(".quiplash-submit-button"),T=o.optionsContainer.querySelector(".quiplash-char-count");if(a){const f=()=>{A.set(e,a.value),T&&(T.textContent=p(a.value.length.toString())),l&&(l.disabled=a.value.trim().length===0)};a.addEventListener("input",f),C.set(a,f)}if(l&&a){const f=S=>{if(S.preventDefault(),E===e)return;const c=a.value.trim();if(!c)return;const d=rn(e,t);E=e,l.disabled=!0,A.set(e,c);const H=M.sendGameEvent("QP_SUBMIT_ANSWER",{playerId:t,promptId:e,text:c,optionToken:d});o.optionsContainer.innerHTML=h(r.SUBMITTED),Promise.resolve(H).then(_=>{_!==!1||E!==e||w!=="write-answer"||O!==e||(E=null,L=null,W(n,t,o))})};l.addEventListener("click",f),l.addEventListener("touchstart",f),C.set(l,f)}}function U(n,t,o){var i;const e=((i=n.currentPrompt)==null?void 0:i.id)||"none",s=`${e}:vote:${n.options.map(a=>a.id).join("|")}`;if(m===s&&o.optionsContainer.querySelector(".quiplash-vote-button"))return;v(),m=s,L=null;const u=B(e,t);o.optionsContainer.innerHTML=n.options.map(a=>en(a,u)).join(""),o.optionsContainer.querySelectorAll(".quiplash-vote-button").forEach(a=>{if(a.hasAttribute("disabled"))return;const l=a.getAttribute("data-option-id")||"",T=f=>{if(f.preventDefault(),!l||R===e)return;R=e;const S=M.sendGameEvent("QP_VOTE",{playerId:t,promptId:e,optionId:l});o.optionsContainer.innerHTML=h(r.VOTED),Promise.resolve(S).then(c=>{c!==!1||R!==e||w!=="vote"||O!==e||(R=null,m=null,U(n,t,o))})};a.addEventListener("click",T),a.addEventListener("touchstart",T),C.set(a,T)})}function en(n,t){const o=!!(t&&n.id===`answer-${t}`);return`
    <button
      class="quiplash-vote-button hb-vote-option disabled:opacity-45"
      data-option-id="${b(n.id)}"
      ${o?"disabled":""}
    >
      <div>${b(n.text)}</div>
      ${o?`<div class="mt-2 text-sm opacity-75">${r.CANNOT_VOTE_OWN_ANSWER}</div>`:""}

    </button>
  `}function rn(n,t){const o=B(n,t);if(o)return o;const i=q("quiplash-option");return I.set(n,i),window.sessionStorage.setItem(G(n,t),i),i}function B(n,t){return I.get(n)||window.sessionStorage.getItem(G(n,t))}function G(n,t){return`hambazi:funny-option:${n}:${t}`}function h(n){return z({cue:N,title:n})}function Q(n,t,o=""){n.phaseText.innerHTML=`
    <div class="hb-minigame-cue">
      <span class="hb-minigame-title">${b(t)}</span>
    </div>
    ${o?`<div class="hb-minigame-instruction">${b(o)}</div>`:""}
  `}function V(n){var t;(t=n.challengeContainer)==null||t.classList.remove("hidden"),n.myResult.classList.add("hidden")}function D(n,t){var o;(o=n.challengeContainer)==null||o.classList.add("hidden"),n.myResult.classList.add("hb-result-surface"),n.myResult.classList.remove("hidden"),Q(n,r.GAME_NAME,t),n.timer.textContent="",n.challengeInfo.textContent="",n.challengeQuestion.innerHTML="",n.optionsContainer.innerHTML=""}function v(){C.forEach((n,t)=>{t.removeEventListener("click",n),t.removeEventListener("touchstart",n),t.removeEventListener("input",n)}),C.clear()}function dn(){v(),A.clear(),I.clear(),L=null,m=null,g=null,$=null,E=null,R=null,w=null,O=null}export{dn as cleanupHandlers,cn as renderPhase};
