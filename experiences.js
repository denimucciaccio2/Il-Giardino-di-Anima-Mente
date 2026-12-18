(() => {
"use strict";
if (window.__gardenExperiencesRepair) return;
window.__gardenExperiencesRepair = true;
const panel = document.getElementById("activityPanel");
const content = document.getElementById("activityContent");
if (!panel || !content) return;
let timer = null;
const esc = value => String(value).replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
const show = markup => { content.innerHTML = markup; panel.hidden = false; panel.scrollIntoView({behavior:"smooth",block:"center"}); };
const stop = () => { if (timer !== null) { clearInterval(timer); timer = null; } };
const quizzes = {
 startQuiz: [
  ["Chi presenta il Demiurgo nel Timeo?",["Platone","Aristotele","Epicuro"],0,"Platone."],
  ["Che cosa significa demiurgo?",["Artigiano o artefice","Guerriero","Poeta"],0,"Il termine richiama l'idea di artefice."],
  ["Chi scrisse la Divina Commedia?",["Dante","Petrarca","Boccaccio"],0,"Dante Alighieri."]
 ],
 startMicrobiota: [
  ["Le fibre possono essere utilizzate da alcuni microrganismi intestinali.",["Vero","Falso"],0,"Alcune fibre vengono fermentate dal microbiota."],
  ["Tutti gli alimenti fermentati sono automaticamente probiotici.",["Vero","Falso"],1,"Il termine probiotico richiede un beneficio dimostrato."],
  ["I legumi apportano fibre.",["Vero","Falso"],0,"Ceci, fagioli e lenticchie sono fonti di fibre."]
 ]
};
function runQuiz(id) {
 const qs = quizzes[id]; let n = 0, score = 0;
 function draw() {
  const q = qs[n];
  show('<p class="eyebrow">Domanda '+(n+1)+' di '+qs.length+'</p><h3>'+esc(q[0])+'</h3><div class="activity-options">'+q[1].map((v,i)=>'<button type="button" data-choice="'+i+'">'+esc(v)+'</button>').join("")+'</div><div id="expFeedback"></div>');
  content.querySelectorAll("[data-choice]").forEach(button => button.addEventListener("click", () => {
   content.querySelectorAll("[data-choice]").forEach(x => x.disabled = true);
   const correct = Number(button.dataset.choice) === q[2]; if (correct) score++;
   document.getElementById("expFeedback").innerHTML = '<p class="activity-feedback">'+(correct?"Corretto. ":"Da rivedere. ")+esc(q[3])+'</p><button class="activity-action" id="expNext">Continua</button>';
   document.getElementById("expNext").addEventListener("click", () => { n++; if (n < qs.length) draw(); else show('<h3>Risultato: '+score+' su '+qs.length+'</h3><p>La curiosità cresce con ogni domanda.</p><button class="activity-action" id="expAgain">Riprova</button>'); const again=document.getElementById("expAgain"); if(again)again.addEventListener("click",()=>runQuiz(id)); });
  }));
 }
 draw();
}
function launch(id) {
 stop();
 if (id === "startQuiz" || id === "startMicrobiota") return runQuiz(id);
 if (id === "startWord") {
  const items=[["DEMIURGO","Artefice che, nel Timeo, dà ordine al cosmo."],["FILOSOFIA","Amore per la sapienza."],["PEDAGOGIA","Studio dei processi educativi."]];
  const item=items[Math.floor(Math.random()*items.length)];
  show('<p class="eyebrow">Gioco di parole</p><h3>La parola nascosta</h3><p>'+item[1]+'</p><input class="word-input" id="expWord" aria-label="Parola nascosta"><button class="activity-action" id="expCheck">Verifica</button><p id="expResult"></p>');
  document.getElementById("expCheck").addEventListener("click",()=>document.getElementById("expResult").textContent=document.getElementById("expWord").value.trim().toUpperCase()===item[0]?"Esatto!":"Riprova, puoi farcela."); return;
 }
 if (id === "startBreath") {
  show('<p class="eyebrow">Pausa consapevole</p><h3>Un minuto per rallentare</h3><p>Respira naturalmente, senza forzare.</p><div class="breath-orb" id="expOrb">Respira</div><p id="expStatus">Quando vuoi, inizia.</p><button class="activity-action" id="expGo">Avvia</button> <button class="activity-action" id="expStop">Ferma</button>');
  document.getElementById("expGo").addEventListener("click",()=>{stop();let left=60;document.getElementById("expOrb").classList.add("breathing");timer=setInterval(()=>{left--;const status=document.getElementById("expStatus");if(status)status.textContent=left?left+" secondi":"Pausa terminata.";if(left<=0){stop();document.getElementById("expOrb")?.classList.remove("breathing");}},1000);});
  document.getElementById("expStop").addEventListener("click",()=>{stop();document.getElementById("expOrb").classList.remove("breathing");document.getElementById("expStatus").textContent="Pausa interrotta.";}); return;
 }
 if (id === "startJournal") {
  let saved="";try{saved=localStorage.getItem("giardino-taccuino")||"";}catch(e){}
  show('<p class="eyebrow">Taccuino personale</p><h3>Che cosa desideri ricordare di oggi?</h3><textarea class="journal-input" id="expJournal" placeholder="Oggi ho capito che…">'+esc(saved)+'</textarea><button class="activity-action" id="expSave">Salva</button><p id="expResult"></p>');
  document.getElementById("expSave").addEventListener("click",()=>{try{localStorage.setItem("giardino-taccuino",document.getElementById("expJournal").value);document.getElementById("expResult").textContent="Riflessione salvata su questo dispositivo.";}catch(e){document.getElementById("expResult").textContent="Salvataggio non disponibile.";}});return;
 }
 if (id === "startPlate") {
  const groups=[["Verdure",["Verdure crude","Verdure cotte"]],["Carboidrati",["Pane integrale","Pasta o riso","Patate"]],["Proteine",["Ceci o fagioli","Lenticchie","Uova","Pesce"]],["Altri alimenti",["Frutta","Frutta a guscio","Olio extravergine"]]];
  show('<p class="eyebrow">Laboratorio alimentare</p><h3>Componi un pasto vario</h3><p>Seleziona gli alimenti. È un esercizio educativo, non un piano individuale.</p>'+groups.map(g=>'<fieldset class="food-group"><legend>'+g[0]+'</legend>'+g[1].map(v=>'<label><input type="checkbox" name="food" value="'+esc(v)+'"> '+esc(v)+'</label>').join("")+'</fieldset>').join("")+'<button class="activity-action" id="expPlate">Riepilogo</button><p id="expResult"></p>');
  document.getElementById("expPlate").addEventListener("click",()=>{const chosen=[...content.querySelectorAll('input[name="food"]:checked')].map(x=>x.value);document.getElementById("expResult").textContent=chosen.length?"Hai scelto: "+chosen.join(", "):"Non hai ancora selezionato alimenti.";});return;
 }
 if (id === "startWellbeing") {
  const qs=["Ho avuto momenti sufficienti per riposare.","Ho trovato occasioni di movimento adatte a me.","Ho mangiato con regolarità e varietà.","Ho avuto un momento di relazione o ascolto.","Ho dedicato tempo a un'attività piacevole."];
  show('<p class="eyebrow">Bussola personale</p><h3>Come stanno le tue abitudini?</h3><p>Non è un test clinico: scegli gli aspetti che riconosci nella tua settimana.</p>'+qs.map(q=>'<label class="wellbeing-item"><input type="checkbox" name="well"> '+q+'</label>').join("")+'<button class="activity-action" id="expReview">Rifletti</button><p id="expResult"></p>');
  document.getElementById("expReview").addEventListener("click",()=>document.getElementById("expResult").textContent="Hai riconosciuto "+content.querySelectorAll('input[name="well"]:checked').length+" aspetti presenti. Quale piccola abitudine vuoi coltivare?");return;
 }
 if (id === "startCharacterQuiz") {
  const qs=[["In un gruppo nuovo?",["Prendo iniziativa","Osservo con attenzione","Mi occupo degli altri","Seguo la curiosità"]],["Davanti a una difficoltà?",["Pianifico","Ascolto","Resisto","Immagino possibilità"]],["Cosa conta di più?",["Ambizione","Lealtà","Responsabilità","Libertà"]]];
  let n=0,score=[0,0,0,0];function draw(){const q=qs[n];show('<p class="eyebrow">Quiz narrativo · '+(n+1)+' di '+qs.length+'</p><h3>'+q[0]+'</h3><div class="activity-options">'+q[1].map((v,i)=>'<button data-c="'+i+'">'+v+'</button>').join("")+'</div>');content.querySelectorAll("[data-c]").forEach(b=>b.addEventListener("click",()=>{score[Number(b.dataset.c)]++;n++;if(n<qs.length)draw();else{const names=["Blair Waldorf","Elena Gilbert","Lynette Scavo","Bastian Balthazar Bux"];show('<p class="eyebrow">Il tuo risultato</p><h3>'+names[score.indexOf(Math.max(...score))]+'</h3><p>È un gioco narrativo, non un test psicologico.</p><button class="activity-action" id="expAgain">Riprova</button>');document.getElementById("expAgain").addEventListener("click",()=>launch(id));}}));}draw();return;
 }
}
const actions=["startQuiz","startWord","startBreath","startJournal","startPlate","startMicrobiota","startWellbeing","startCharacterQuiz"];
document.addEventListener("click",event=>{const button=event.target.closest("button");if(!button||!actions.includes(button.id))return;event.preventDefault();event.stopImmediatePropagation();launch(button.id);},true);
document.getElementById("closeActivity")?.addEventListener("click",()=>{stop();panel.hidden=true;});
})();