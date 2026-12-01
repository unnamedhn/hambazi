import{c as W,t as d,e as g,f as Y}from"./utils-DiF0ODwB.js";import{b as I}from"./theme-registry-BRsLM60o.js";import{r as x,a as A}from"./ui-components-CbcJvyF8.js";import{W as r,a as _}from"./wavelength-constants-DEdgYFIj.js";const E=new Map,T=new Map,y=new Map;let L=null,$=null,p=null,R=null;const m="صفحهٔ اصلی رو ببین",q="رتبهٔ تو";function rn(n,t,e,i){switch(R=`${n}:${H(t)}`,n){case"intro":P(t,e,i);break;case"psychic-clue":F(t,e,i);break;case"guessing":Q(t,e,i);break;case"reveal":X(t,e,i);break;case"game-end":j(t,e,i);break;case"lobby":break;default:console.warn(`Unknown phase for Wavelength controller renderer: ${n}`)}}function P(n,t,e){h(),U(e),w(e,r.INTRO),e.timer.textContent="";const i=n.psychicId===t;e.challengeInfo.textContent=i?r.YOU_ARE_PSYCHIC:`${n.psychicName||r.PSYCHIC} راهنماست`,e.challengeQuestion.innerHTML=J(n),e.optionsContainer.innerHTML=A({title:i?"جای نقطهٔ مخفی رو ببین؛ بعد یه سرنخ بده.":"بعد از سرنخ، جای نقطه رو روی طیف حدس بزن."})}function F(n,t,e){if(U(e),V(n,e,r.PSYCHIC_CLUE),e.challengeQuestion.innerHTML="",n.psychicId!==t){h(),e.optionsContainer.innerHTML=C(r.WAITING_FOR_PSYCHIC);return}N(n,t,e)}function Q(n,t,e){var i;if(U(e),V(n,e,r.GUESSING),e.challengeQuestion.innerHTML=`
    <div class="wavelength-guess-context">
      <div class="wavelength-clue-line">
        <span>${r.CLUE}</span>
        <strong>${g(n.clue||r.NO_CLUE)}</strong>
      </div>
    </div>
  `,n.psychicId===t){h(),e.optionsContainer.innerHTML=C(r.WAITING_FOR_GUESSERS);return}if(!!!n.guesses[t]){h(),e.optionsContainer.innerHTML=C(r.WAITING);return}const o=H(n);if((i=n.guesses[t])!=null&&i.submitted||p===`guess:${o}`){h(),e.optionsContainer.innerHTML=C(r.GUESSED);return}O(n,t,e)}function X(n,t,e){var i,a,o,s,l;h(),B(e,r.REVEAL);const c=n.currentRoundResult,u=c==null?void 0:c.guessResults.find(b=>b.playerId===t),f=(c==null?void 0:c.psychicId)===t,v=f?(c==null?void 0:c.psychicCoinsEarned)||0:(u==null?void 0:u.coinsEarned)||0,S=(a=(i=c==null?void 0:c.targetValue)!=null?i:n.targetValue)!=null?a:0;e.myResult.innerHTML=x({cue:m,title:`${r.TARGET}: ${d(S.toString())}`,summary:f?r.PSYCHIC_BONUS:`${r.DISTANCE}: ${d(((o=u==null?void 0:u.distance)!=null?o:0).toString())}`,tone:v>0?"success":"default",reward:{value:`+${d(v.toString())}`,label:f?r.PSYCHIC_BONUS:r.COINS},body:k(n,(s=u==null?void 0:u.guessValue)!=null?s:null,(l=c==null?void 0:c.averageGuess)!=null?l:null)})}function j(n,t,e){var i;h(),B(e,r.GAME_OVER);const a=Object.values(n.scores).sort((l,c)=>c.totalCoins-l.totalCoins),o=n.scores[t],s=o?W(a.map(l=>l.totalCoins),o.totalCoins):Math.max(1,a.length);e.myResult.innerHTML=x({cue:m,title:`${q}: ${d(s.toString())}`,summary:r.RESULTS,tone:s===1&&((i=o==null?void 0:o.totalCoins)!=null?i:0)>0?"success":"default",reward:o?{value:d(o.totalCoins.toString()),label:r.COINS}:void 0,body:o?`
      <div class="hb-km-stat-grid">
        <div>${r.CLOSE_GUESSES}<strong>${d(o.closeGuesses.toString())}</strong></div>
        <div>${r.PERFECT_GUESSES}<strong>${d(o.perfectGuesses.toString())}</strong></div>
        <div>${r.PSYCHIC_BONUS}<strong>${d(o.psychicBonuses.toString())}</strong></div>
      </div>
    `:""})}function N(n,t,e){const i=H(n),a=`clue:${i}`;if(p===a||n.clue){h(),e.optionsContainer.innerHTML=C(r.SUBMITTED);return}if(L===a&&e.optionsContainer.querySelector(".wavelength-clue-input")){z(n,e);return}h(),L=a,$=null;const o=T.get(i)||"";e.optionsContainer.innerHTML=`
    <div class="hb-text-entry wavelength-clue-entry">
      <div class="wavelength-private-target">
        <span>${r.TARGET}</span>
        <strong class="wavelength-target-value">
          ${n.psychicTargetValue===null?"...":d(n.psychicTargetValue.toString())}
        </strong>
      </div>
      ${k(n,null,null,n.psychicTargetValue)}
      <textarea
        class="wavelength-clue-input hb-textarea"
        rows="2"
        maxlength="${_.MAX_CLUE_LENGTH}"
        dir="auto"
        inputmode="text"
        placeholder="${g(r.PLACEHOLDER)}"
      >${g(o)}</textarea>
      <div class="hb-input-meta">
        <span>${r.CHARACTER_LIMIT} ${d(_.MAX_CLUE_LENGTH.toString())}</span>
        <span class="wavelength-char-count">${d(o.length.toString())}</span>
      </div>
      <button
        class="wavelength-submit-clue hb-primary-button disabled:opacity-40"
        ${o.trim()?"":"disabled"}
      >
        ${r.SUBMIT_CLUE}
      </button>
    </div>
  `;const s=e.optionsContainer.querySelector(".wavelength-clue-input"),l=e.optionsContainer.querySelector(".wavelength-submit-clue"),c=e.optionsContainer.querySelector(".wavelength-char-count");if(s){const u=()=>{T.set(i,s.value),c&&(c.textContent=d(s.value.length.toString())),l&&(l.disabled=s.value.trim().length===0)};s.addEventListener("input",u),E.set(s,u)}if(l&&s){const u=f=>{if(f.preventDefault(),p===a)return;const v=s.value.trim();if(!v)return;p=a,T.set(i,v),l.disabled=!0;const S=I.sendGameEvent("WL_SUBMIT_CLUE",{playerId:t,roundId:i,clue:v});e.optionsContainer.innerHTML=C(r.SUBMITTED),Promise.resolve(S).then(b=>{b!==!1||p!==a||R!==`psychic-clue:${i}`||(p=null,L=null,N(n,t,e))})};l.addEventListener("click",u),l.addEventListener("touchstart",u),E.set(l,u)}}function z(n,t){const e=t.optionsContainer.querySelector(".wavelength-target-value");e&&(e.textContent=n.psychicTargetValue===null?"...":d(n.psychicTargetValue.toString()))}function O(n,t,e){var i,a,o;const s=H(n),l=`guess:${s}`;if($===l&&e.optionsContainer.querySelector(".wavelength-guess-slider"))return;h(),$=l,L=null;const c=(i=y.get(s))!=null?i:50;e.optionsContainer.innerHTML=`
    <div class="hb-text-entry wavelength-guess-entry">
      <div class="wavelength-private-target">
        <span>${r.YOUR_GUESS}</span>
        <strong class="wavelength-guess-value">${d(c.toString())}</strong>
      </div>
      <input
        class="wavelength-guess-slider hb-range-slider"
        type="range"
        min="${_.MIN_VALUE}"
        max="${_.MAX_VALUE}"
        value="${c}"
      />
      <div class="flex justify-between gap-3 text-sm font-bold">
        <span>${g(((a=n.currentSpectrum)==null?void 0:a.leftLabel)||"")}</span>
        <span>${g(((o=n.currentSpectrum)==null?void 0:o.rightLabel)||"")}</span>
      </div>
      <button class="wavelength-submit-guess hb-primary-button">
        ${r.SUBMIT_GUESS}
      </button>
    </div>
  `;const u=e.optionsContainer.querySelector(".wavelength-guess-slider"),f=e.optionsContainer.querySelector(".wavelength-guess-value"),v=e.optionsContainer.querySelector(".wavelength-submit-guess");if(u){const S=()=>{const b=Number(u.value);y.set(s,b),f&&(f.textContent=d(b.toString()))};u.addEventListener("input",S),E.set(u,S)}if(v&&u){const S=b=>{if(b.preventDefault(),p===l)return;const G=Number(u.value);p=l,y.set(s,G),v.disabled=!0;const D=I.sendGameEvent("WL_SUBMIT_GUESS",{playerId:t,roundId:s,value:G});e.optionsContainer.innerHTML=C(r.GUESSED),Promise.resolve(D).then(K=>{K!==!1||p!==l||R!==`guessing:${s}`||(p=null,$=null,O(n,t,e))})};v.addEventListener("click",S),v.addEventListener("touchstart",S),E.set(v,S)}}function V(n,t,e){const i=n.currentRoundIndex+1;w(t,`${r.ROUND} ${d(i.toString())}/${d(n.totalRounds.toString())}`,e),t.timer.textContent=Y(n.timeRemaining/1e3),t.challengeInfo.textContent=""}function J(n){var t,e;return`
    <div class="text-center">
      <div class="grid grid-cols-2 gap-3 text-lg font-bold">
        <div class="hb-spectrum-end">${g(((t=n.currentSpectrum)==null?void 0:t.leftLabel)||"")}</div>
        <div class="hb-spectrum-end">${g(((e=n.currentSpectrum)==null?void 0:e.rightLabel)||"")}</div>
      </div>
    </div>
  `}function k(n,t,e,i=n.targetValue){var a,o;return`
    <div class="hb-mini-spectrum">
      <div class="relative h-5 rounded-full bg-gradient-to-r from-sky-500 via-purple-500 to-pink-500">
        ${typeof i=="number"?M(i,"bg-white",r.TARGET):""}
        ${typeof t=="number"?M(t,"bg-yellow-300",r.YOUR_GUESS):""}
        ${typeof e=="number"?M(e,"bg-green-300",r.AVERAGE):""}
      </div>
      <div class="mt-3 flex justify-between text-xs font-bold">
        <span>${g(((a=n.currentSpectrum)==null?void 0:a.leftLabel)||"")}</span>
        <span>${g(((o=n.currentSpectrum)==null?void 0:o.rightLabel)||"")}</span>
      </div>
    </div>
  `}function M(n,t,e){const i=Math.max(0,Math.min(100,n));return`
    <div class="absolute top-1/2 h-8 w-1 -translate-y-1/2 ${t}" style="left: ${i}%" title="${g(e)}"></div>
  `}function C(n){return A({cue:m,title:n})}function w(n,t,e=""){n.phaseText.innerHTML=`
    <div class="hb-minigame-cue">
      <span class="hb-minigame-title">${g(t)}</span>
    </div>
    ${e?`<div class="hb-minigame-instruction">${g(e)}</div>`:""}
  `}function H(n){var t;return`${n.currentRoundIndex}:${((t=n.currentSpectrum)==null?void 0:t.id)||"none"}`}function U(n){var t;(t=n.challengeContainer)==null||t.classList.remove("hidden"),n.myResult.classList.add("hidden")}function B(n,t){var e;(e=n.challengeContainer)==null||e.classList.add("hidden"),n.myResult.classList.add("hb-result-surface"),n.myResult.classList.remove("hidden"),w(n,r.GAME_NAME,t),n.timer.textContent="",n.challengeInfo.textContent="",n.challengeQuestion.innerHTML="",n.optionsContainer.innerHTML=""}function h(){E.forEach((n,t)=>{t.removeEventListener("click",n),t.removeEventListener("touchstart",n),t.removeEventListener("input",n)}),E.clear()}function on(){h(),T.clear(),y.clear(),L=null,$=null,p=null,R=null}export{on as cleanupHandlers,rn as renderPhase};
