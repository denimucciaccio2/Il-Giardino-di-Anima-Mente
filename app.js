const articles = [
 {title:"Socrate: conoscere se stessi attraverso il dialogo",category:"Filosofia e pensiero",description:"Il metodo socratico, la ricerca della verità e il valore delle domande.",body:["Socrate non ha lasciato opere scritte: il suo pensiero è conosciuto soprattutto attraverso testimonianze, in particolare i dialoghi di Platone. Per questo è importante distinguere il Socrate storico dalla figura letteraria costruita dai suoi discepoli.","Il dialogo socratico parte spesso da una domanda apparentemente semplice. Attraverso ulteriori domande, definizioni e obiezioni, l’interlocutore è invitato a riconoscere contraddizioni e a esaminare meglio ciò che crede di sapere.","La cosiddetta maieutica è tradizionalmente descritta come un’arte del far emergere le idee mediante il dialogo. Il suo valore educativo sta nel non consegnare risposte già pronte, ma nell’aiutare la persona a pensare con maggiore consapevolezza."]},
 {title:"Atena e Minerva: due volti della sapienza",category:"Mitologia e civiltà",description:"Confronto tra la dea greca e la divinità romana, tra guerra, sapere e città.",body:["Atena appartiene alla religione e alla mitologia greca; Minerva è la divinità romana con cui viene spesso identificata in seguito al processo di assimilazione culturale tra Roma e il mondo greco. Le due figure sono vicine, ma non nascono nello stesso contesto.","Atena è associata alla sapienza, alle arti tecniche, alla strategia militare e alla protezione della città. Il suo simbolismo comprende spesso la civetta, l’elmo e l’ulivo. Minerva assume progressivamente attributi analoghi, entrando nella triade capitolina insieme a Giove e Giunone.","I miti non sono cronache storiche: sono racconti religiosi e culturali che esprimono valori, paure e modelli delle società che li hanno tramandati."]},
 {title:"L’Odissea: il viaggio come ricerca di identità",category:"Letteratura",description:"Il poema attribuito a Omero e il lungo ritorno di Ulisse verso Itaca.",body:["L’Odissea è uno dei grandi poemi della tradizione greca antica ed è convenzionalmente attribuita a Omero. Racconta il difficile ritorno di Odisseo, chiamato Ulisse nella tradizione latina, dopo la guerra di Troia.","Il viaggio è fatto di incontri, prove, tentazioni e perdite. Ogni episodio mette alla prova l’intelligenza e la capacità di scelta dell’eroe, ma mostra anche i limiti umani: l’orgoglio, la nostalgia, la curiosità e il desiderio di tornare a casa.","Accanto all’avventura, il poema riflette sull’identità e sull’appartenenza. Itaca non è soltanto una destinazione geografica: rappresenta la casa, i legami e la possibilità di ritrovare il proprio posto nel mondo."]},
 {title:"La nascita della democrazia ateniese",category:"Storia e cultura",description:"Riforme, partecipazione civica e limiti della democrazia nell’Atene antica.",body:["La democrazia ateniese si sviluppò attraverso un processo storico graduale, con riforme importanti tra VI e V secolo a.C. Clistene è una figura centrale nella riorganizzazione politica tradizionalmente collegata alla nascita della democrazia ateniese.","La partecipazione riguardava i cittadini maschi adulti: donne, schiavi e stranieri residenti erano esclusi dalla cittadinanza politica. Per questo la democrazia antica non coincide con le democrazie rappresentative e inclusive contemporanee.","Studiare Atene significa osservare sia un’esperienza fondamentale della storia politica, sia i suoi limiti sociali. Il confronto storico aiuta a evitare idealizzazioni e anacronismi."]},
 {title:"Gossip Girl: identità, reputazione e potere sociale",category:"Cinema e serie TV",description:"Una lettura dei temi della serie: visibilità, appartenenza, segreti e gerarchie.",body:["Gossip Girl costruisce il proprio racconto intorno a un gruppo di adolescenti dell’alta società newyorkese, osservati e giudicati attraverso una voce anonima che diffonde indiscrezioni. La serie usa il melodramma e la commedia per mettere in scena il rapporto tra reputazione pubblica e vita privata.","La visibilità è una forma di potere: essere nominati, fotografati o esclusi dalla conversazione significa occupare una posizione nella gerarchia sociale. I personaggi cercano riconoscimento, ma spesso pagano un prezzo per mantenere l’immagine che gli altri si aspettano da loro.","Questa è una lettura tematica della finzione televisiva, non una descrizione sociologica automatica della vita reale. La serie può offrire spunti per discutere identità, pressione del gruppo e costruzione dell’immagine di sé."]},
 {title:"Horror e paura: perché ci affascinano le storie inquietanti",category:"Horror e mistero",description:"Il linguaggio dell’orrore tra suspense, immaginazione e cultura popolare.",body:["L’horror è un genere narrativo che mette in scena minacce, inquietudini e violazioni dell’ordine quotidiano. Può ricorrere al soprannaturale, al mostruoso, al perturbante psicologico o a paure profondamente concrete.","La suspense nasce anche dall’informazione incompleta: lo spettatore intuisce un pericolo, ma non ne conosce ancora la forma o le intenzioni. Suoni, silenzi, inquadrature e attese diventano strumenti narrativi importanti.","Le rappresentazioni di fantasmi, demoni e presenze sono elementi di tradizioni religiose, folklore e finzione. La loro presenza in un film non costituisce una prova dell’esistenza di fenomeni paranormali."]},
 {title:"Educare significa anche ascoltare",category:"Pedagogia e psicologia",description:"La relazione educativa come incontro, osservazione e riconoscimento dell’altro.",body:["La relazione educativa non si esaurisce nella trasmissione di contenuti. Richiede attenzione alla persona, ai suoi tempi, alle sue risorse e al contesto in cui cresce e apprende.","Ascoltare in ambito educativo significa osservare con cura, porre domande adeguate e non ridurre una persona a un comportamento o a una difficoltà. L’educatore progetta interventi intenzionali, ma resta disponibile a rivederli sulla base di ciò che emerge nella relazione.","Questa prospettiva non sostituisce competenze cliniche o valutazioni specialistiche. Ricorda, piuttosto, che ogni intervento educativo deve rispettare dignità, unicità e bisogni della persona."]},
 {title:"Angeli nella tradizione cristiana: fede, testi e rappresentazioni",category:"Spiritualità e anima",description:"Una panoramica tra riferimenti biblici, tradizione religiosa e iconografia.",body:["Nella tradizione cristiana gli angeli sono creature spirituali al servizio di Dio e messaggeri nella storia della salvezza. Il termine deriva dal greco angelos, cioè messaggero. Le rappresentazioni artistiche hanno assunto forme diverse nel corso dei secoli.","Nella Bibbia compaiono figure angeliche con funzioni e descrizioni differenti. Le classificazioni gerarchiche più articolate, come quelle associate a serafini e cherubini, si sviluppano anche attraverso la riflessione teologica e la tradizione successiva.","È utile distinguere il contenuto dei testi religiosi, l’interpretazione teologica, l’iconografia e le convinzioni personali. La spiritualità appartiene alla sfera della fede e dell’esperienza, e non va confusa con una dimostrazione scientifica."]}
];
const grid=document.getElementById("articleGrid"), search=document.getElementById("searchInput"), empty=document.getElementById("emptyState"), filters=[...document.querySelectorAll(".filter-chip")];
let active="Tutti";
function render(){const q=search.value.trim().toLocaleLowerCase("it");const shown=articles.filter(a=>(active==="Tutti"||a.category===active)&&[a.title,a.category,a.description,a.body.join(" ")].join(" ").toLocaleLowerCase("it").includes(q));grid.innerHTML=shown.map((a,i)=>'<article class="article-card"><span class="category">'+a.category+'</span><h3>'+a.title+'</h3><p>'+a.description+'</p><button type="button" data-article="'+articles.indexOf(a)+'">Leggi l’articolo <span>→</span></button></article>').join("");empty.hidden=shown.length>0;}
function setFilter(value){active=value;filters.forEach(b=>b.classList.toggle("active",b.dataset.filter===value));render();document.getElementById("articoli").scrollIntoView({behavior:"smooth"});}
filters.forEach(b=>b.addEventListener("click",()=>setFilter(b.dataset.filter)));
document.querySelectorAll(".library-card").forEach(b=>b.addEventListener("click",()=>{const match=filters.find(x=>x.dataset.filter===b.dataset.filter);if(match)setFilter(match.dataset.filter);}));
search.addEventListener("input",render);
grid.addEventListener("click",e=>{const btn=e.target.closest("[data-article]");if(!btn)return;const a=articles[Number(btn.dataset.article)];let modal=document.getElementById("articleModal");if(!modal){modal=document.createElement("div");modal.id="articleModal";modal.className="article-modal";modal.innerHTML='<div class="modal-panel" role="dialog" aria-modal="true" aria-labelledby="modalTitle"><button class="modal-close" aria-label="Chiudi">×</button><div class="modal-content"></div></div>';document.body.appendChild(modal);modal.addEventListener("click",ev=>{if(ev.target===modal||ev.target.closest(".modal-close"))modal.classList.remove("open");});document.addEventListener("keydown",ev=>{if(ev.key==="Escape")modal.classList.remove("open");});}modal.querySelector(".modal-content").innerHTML='<p class="modal-category">'+a.category+'</p><h2 id="modalTitle">'+a.title+'</h2><p><strong>'+a.description+'</strong></p>'+a.body.map(p=>'<p>'+p+'</p>').join("");modal.classList.add("open");});
const menu=document.getElementById("menuToggle"),nav=document.getElementById("mainNav");menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));});nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menu.setAttribute("aria-expanded","false");}));
document.getElementById("year").textContent=new Date().getFullYear();render();
/* Attività interattive del Giardino */
(function(){
 const panel=document.getElementById("activityPanel");
 const content=document.getElementById("activityContent");
 if(!panel||!content)return;
 const open=(markup)=>{content.innerHTML=markup;panel.hidden=false;panel.scrollIntoView({behavior:"smooth",block:"center"});};
 document.getElementById("closeActivity").addEventListener("click",()=>{panel.hidden=true;});
 const questions=[
  {q:"Quale filosofo è associato al metodo del dialogo e alla maieutica?",o:["Socrate","Epicuro","Seneca"],a:0,why:"Socrate utilizzava il dialogo e le domande per aiutare l’interlocutore a esaminare le proprie idee."},
  {q:"Quale civiltà è legata alla nascita della democrazia ateniese?",o:["Egizia","Greca","Etrusca"],a:1,why:"La democrazia ateniese si sviluppò nell’antica Grecia, attraverso un processo storico graduale."},
  {q:"Chi è l’eroe protagonista dell’Odissea?",o:["Enea","Achille","Odisseo"],a:2,why:"Odisseo, chiamato Ulisse nella tradizione latina, affronta il lungo viaggio di ritorno a Itaca."},
  {q:"A quale divinità romana è spesso accostata Atena?",o:["Minerva","Venere","Diana"],a:0,why:"Minerva è la divinità romana progressivamente assimilata ad Atena."},
  {q:"In pedagogia, ascoltare significa soprattutto…",o:["Dare subito consigli","Prestare attenzione alla persona e al contesto","Evitare le domande"],a:1,why:"L’ascolto educativo richiede osservazione, attenzione e rispetto dei tempi della persona."}
 ];
 document.getElementById("startQuiz").addEventListener("click",()=>{
  let index=0,score=0;
  function show(){
   const q=questions[index];
   open('<p class="eyebrow">Test di cultura · domanda '+(index+1)+' di '+questions.length+'</p><h3>'+q.q+'</h3><div class="activity-options">'+q.o.map((v,i)=>'<button type="button" data-answer="'+i+'">'+v+'</button>').join("")+'</div><div id="quizFeedback"></div>');
   content.querySelectorAll("[data-answer]").forEach(b=>b.addEventListener("click",()=>{
    content.querySelectorAll("[data-answer]").forEach(x=>x.disabled=true);
    const ok=Number(b.dataset.answer)===q.a;if(ok)score++;
    document.getElementById("quizFeedback").innerHTML='<p class="activity-feedback">'+(ok?"Risposta corretta. ":"Non proprio. ")+q.why+'</p><button class="activity-action" id="quizNext" type="button">'+(index===questions.length-1?"Vedi il risultato":"Prossima domanda →")+'</button>';
    document.getElementById("quizNext").addEventListener("click",()=>{
     index++;
     if(index<questions.length)show();
     else {
      open('<p class="eyebrow">Il tuo risultato</p><h3>'+score+' risposte corrette su '+questions.length+'</h3><p>'+(score===questions.length?"Hai risposto correttamente a tutte le domande.":"Ogni risposta è un’occasione per imparare qualcosa di nuovo.")+'</p><button class="activity-action" id="quizAgain" type="button">Riprova il test</button>');
      document.getElementById("quizAgain").addEventListener("click",()=>document.getElementById("startQuiz").click());
     }
    });
   }));
  }
  show();
 });
 const words=[
  {w:"CURIOSITÀ",hint:"Il desiderio di conoscere e fare domande."},
  {w:"EMPATIA",hint:"La capacità di comprendere il vissuto dell’altro."},
  {w:"ITACA",hint:"La meta del viaggio di ritorno di Ulisse."},
  {w:"SAPIENZA",hint:"Conoscenza unita alla capacità di giudizio."}
 ];
 document.getElementById("startWord").addEventListener("click",()=>{
  const item=words[Math.floor(Math.random()*words.length)];
  open('<p class="eyebrow">Gioco di parole</p><h3>Qual è la parola nascosta?</h3><p>Indizio: '+item.hint+'</p><input class="word-input" id="wordGuess" type="text" autocomplete="off" placeholder="Scrivi la tua risposta"><button class="activity-action" id="checkWord" type="button">Verifica</button><div id="wordFeedback"></div>');
  document.getElementById("checkWord").addEventListener("click",()=>{
   const guess=document.getElementById("wordGuess").value.trim().toLocaleUpperCase("it");
   document.getElementById("wordFeedback").innerHTML=guess===item.w?'<p class="activity-feedback">Esatto. Hai trovato la parola.</p>':'<p class="activity-feedback">Non è ancora quella. Rileggi l’indizio e riprova.</p>';
  });
 });
 let breathTimer=null;
 document.getElementById("startBreath").addEventListener("click",()=>{
  open('<p class="eyebrow">Pausa consapevole</p><h3>Un momento per rallentare</h3><p>Segui il ritmo del cerchio: inspira mentre si espande, espira mentre si restringe. Se il ritmo non ti è comodo, torna semplicemente al tuo respiro naturale.</p><div class="breath-orb" id="breathOrb">Respira</div><p id="breathStatus" style="text-align:center">Quando sei pronta/o, avvia la pausa.</p><div style="text-align:center"><button class="activity-action" id="breathStart" type="button">Avvia · 1 minuto</button> <button class="activity-action" id="breathStop" type="button">Ferma</button></div>');
  const orb=document.getElementById("breathOrb"),status=document.getElementById("breathStatus");
  document.getElementById("breathStart").addEventListener("click",()=>{
   if(breathTimer)clearInterval(breathTimer);
   let left=60;orb.classList.add("breathing");status.textContent="Inspira ed espira senza forzare · "+left+" secondi";
   breathTimer=setInterval(()=>{
    left--;status.textContent=left>0?"Prenditi questo minuto · "+left+" secondi":"La pausa è terminata. Torna con calma a ciò che stavi facendo.";
    if(left<=0){clearInterval(breathTimer);breathTimer=null;orb.classList.remove("breathing");}
   },1000);
  });
  document.getElementById("breathStop").addEventListener("click",()=>{
   if(breathTimer)clearInterval(breathTimer);breathTimer=null;orb.classList.remove("breathing");status.textContent="Pausa interrotta. Riprendi il tuo ritmo naturale.";
  });
 });
 document.getElementById("startJournal").addEventListener("click",()=>{
  open('<p class="eyebrow">Taccuino personale</p><h3>Che cosa desideri portare con te da oggi?</h3><p>Scrivi una riflessione, un pensiero o una piccola scoperta. Il testo resta salvato soltanto in questo browser.</p><textarea class="journal-input" id="journalText" placeholder="Oggi ho capito che…"></textarea><button class="activity-action" id="saveJournal" type="button">Salva nel mio browser</button><p id="journalFeedback" aria-live="polite"></p>');
  const field=document.getElementById("journalText");
  try{field.value=localStorage.getItem("giardino-taccuino")||"";}catch(e){}
  document.getElementById("saveJournal").addEventListener("click",()=>{
   try{localStorage.setItem("giardino-taccuino",field.value);document.getElementById("journalFeedback").textContent="La tua riflessione è stata salvata su questo dispositivo.";}
   catch(e){document.getElementById("journalFeedback").textContent="Il browser non consente il salvataggio: copia il testo prima di chiudere.";}
  });
 });
})();
