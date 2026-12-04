import{b as v,c as b,d as f}from"./ui-components-DUDqE5D-.js";import{t as a,c as p,e as l,f as E}from"./utils-DjNOMXO4.js";import{K as t}from"./know-me-constants-C8aUSyyD.js";import"./theme-registry-Dnn9KiHg.js";function N(n,e,o,r){switch(n){case"intro":R(e,o,r);break;case"subject-answering":w(e,r);break;case"void-no-subject-answer":I(e,r);break;case"guessing":j(e,o,r);break;case"reveal":S(e,o,r);break;case"reaction":O(e,o,r);break;case"game-end":x(e,o,r);break;default:console.warn(`Unknown phase for Know Me host renderer: ${n}`)}}function U(n,e,o){N(n.phase,n,e,o)}function R(n,e,o){u("challenge",o),o.challengeTitle.textContent=t.INTRO,o.challengeTimer.classList.remove("is-count-circle"),o.challengeTimer.textContent="",o.challengeProgress.textContent=`${a(n.totalQuestions.toString())} ${t.QUESTION}`;const r=h(e,n.subjectId);o.challengeContent.innerHTML=`
    <div class="hb-host-game-panel">
      <div class="hb-host-meta-label">${t.SUBJECT}</div>
      <div class="hb-host-focus-card hb-host-player-focus">
        ${r?f(r):""}
        <div class="hb-host-player-focus-name">${l(n.subjectName||"")}</div>
      </div>
    </div>
  `}function w(n,e){u("challenge",e),$(n,e,t.ANSWERING),e.challengeContent.innerHTML=`
    ${T(n)}
    <div class="hb-host-meta-row">
      <span class="hb-host-status-chip">${n.subjectName} ${t.ANSWERING}</span>
    </div>
  `}function j(n,e,o){u("challenge",o),$(n,o,t.GUESSING);const r=e.filter(s=>s.id!==n.subjectId),i=Object.keys(n.guesses).length;o.challengeContent.innerHTML=`
    ${T(n,!0)}
    <div class="hb-host-meta-row">
      <span class="hb-host-status-chip">
        ${a(i.toString())}/${a(r.length.toString())}
        نفر جواب دادند
      </span>
    </div>
    <div class="hb-host-player-chip-row">
      ${r.map(s=>{const c=!!n.guesses[s.id];return`
          <div class="hb-host-status-chip ${c?"is-done":""}">
            ${f(s)}
            <span>${l(s.name)}</span>
            <span>${c?t.ANSWERED:t.WAITING}</span>
          </div>
        `}).join("")}
    </div>
  `}function I(n,e){var o;u("challenge",e),e.challengeTitle.textContent=t.NO_ANSWER,e.challengeTimer.textContent="",e.challengeProgress.textContent="",e.challengeContent.innerHTML=`
    <div class="hb-host-game-panel">
      <div class="hb-host-question-text">${l(((o=n.currentQuestion)==null?void 0:o.text)||"")}</div>
      <p class="board-result-narrator">${l(t.VOID_NO_SUBJECT_ANSWER)}</p>
    </div>`}function S(n,e,o){var r;u("results",o);const i=n.currentQuestion,s=i&&n.subjectAnswer!==null?i.options[n.subjectAnswer]:t.NO_ANSWER,c=[...n.revealResults].sort((g,C)=>C.pointsEarned-g.pointsEarned),d=typeof((r=n.revealFact)==null?void 0:r.value)=="string"?n.revealFact.value:"";o.resultsContainer.innerHTML=v({eyebrow:n.phase==="reaction"?t.REACTION:t.REVEAL,title:(i==null?void 0:i.text)||"",highlight:s,rows:[_(n,e),...c.map(g=>A(g,e,n)),d?`<p class="board-result-narrator">${l(d)}</p>`:""].join("")})}function O(n,e,o){S(n,e,o)}function x(n,e,o){u("results",o);const r=Object.values(n.scores).sort((s,c)=>c.score-s.score),i=r.map(s=>s.score);o.resultsContainer.innerHTML=v({eyebrow:t.GAME_OVER,title:n.noContest?t.NO_CONTEST:t.FINAL_RESULTS,rows:r.map(s=>{const c=h(e,s.playerId)||{id:s.playerId,name:s.playerName,color:"#64748b"},d=[`${t.CORRECT} ${a(s.correctGuesses.toString())}`,`${t.SUBJECT_BONUS} ${a(s.subjectBonuses.toString())}`].join(" | ");return b({player:c,rank:p(i,s.score),detail:d,reward:`${a(s.score.toString())} ${t.POINTS}`,tone:p(i,s.score)===1&&s.score>0?"winner":"default"})}).join("")})}function $(n,e,o){const r=n.currentQuestionIndex+1;e.challengeTitle.textContent=o,e.challengeTimer.classList.add("is-count-circle"),e.challengeTimer.textContent=E(n.timeRemaining/1e3),e.challengeProgress.textContent=`${t.QUESTION} ${a(r.toString())} ${t.OF} ${a(n.totalQuestions.toString())}`}function T(n,e=!1){const o=n.currentQuestion;return o?`
    <div class="hb-host-question-layout${e?" is-compact":""}">
      <div class="hb-host-question-text">${l(o.text)}</div>
      <div class="hb-host-options-grid">
        ${o.options.map((r,i)=>`
          <div class="hb-host-option-card">
            <span class="hb-host-option-index">${a((i+1).toString())}</span>
            <span>${l(r)}</span>
          </div>
        `).join("")}
      </div>
    </div>
  `:""}function A(n,e,o){const r=h(e,n.playerId)||{id:n.playerId,name:n.playerId,color:"#64748b"},i=o.currentQuestion,c=[i&&n.answerIndex!==null?i.options[n.answerIndex]:t.NO_ANSWER,n.correct?t.CORRECT:t.WRONG].filter(Boolean).join(" | ");return b({player:r,detail:c,reward:`+${a(n.pointsEarned.toString())} ${t.POINTS}`,tone:n.correct?"good":"muted"})}function _(n,e){const o=h(e,n.subjectId);return o?b({player:o,detail:t.SUBJECT_PICKED,reward:`+${a(n.subjectBonusEarned.toString())} ${t.SUBJECT_BONUS}`,tone:n.subjectBonusEarned>0?"good":"default"}):""}function h(n,e){return e&&n.find(o=>o.id===e)||null}function u(n,e){e.challengeContainer.classList.toggle("hidden",n!=="challenge"),e.resultsContainer.classList.toggle("hidden",n!=="results"),n==="challenge"&&(e.challengeContent.className="board-host-game-content"),e.finalResults!==e.resultsContainer&&e.finalResults.classList.add("hidden")}function k(){}export{k as cleanupHandlers,U as renderGameScreen,N as renderPhase};
