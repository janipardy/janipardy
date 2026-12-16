(() => {
  const $ = selector => document.querySelector(selector);
  const key = 'janipardy-game-v1';
  const sample = {
    title: 'De grote quiz', categories: [
      {name:'De wereld rond', clues:[['In deze stad staat de Eiffeltoren.','Parijs'],['De grootste oceaan op aarde.','De Stille Oceaan'],['Dit land heeft de vorm van een laars.','Italië'],['De langste rivier van Zuid-Amerika.','De Amazone'],['Het kleinste land ter wereld.','Vaticaanstad']]},
      {name:'Eten en drinken', clues:[['Het hoofdingrediënt van guacamole.','Avocado'],['Dit Italiaanse gerecht bestaat uit lagen pasta.','Lasagne'],['De vrucht die traditioneel in een tarte Tatin gaat.','Appel'],['Deze specerij komt van een krokusbloem.','Saffraan'],['Het Japanse woord voor geroosterde kipspiesjes.','Yakitori']]},
      {name:'Popcultuur', clues:[['De toverschool waar Harry Potter naartoe gaat.','Zweinstein'],['De speelgoedcowboy uit Toy Story.','Woody'],['Deze zangeres staat bekend als de koningin van de pop.','Madonna'],['Het fictieve Afrikaanse land uit Black Panther.','Wakanda'],['De band achter het album Abbey Road.','The Beatles']]},
      {name:'Wilde dieren', clues:[['Het hoogste dier ter wereld.','Giraffe'],['Zo heet een groep leeuwen.','Een troep'],['Het enige zoogdier dat echt kan vliegen.','Vleermuis'],['Dit dier heeft drie harten.','Octopus'],['De grootste pinguïnsoort.','Keizerspinguïn']]},
      {name:'Wetenschap', clues:[['De planeet die bekendstaat als de rode planeet.','Mars'],['Bij deze temperatuur in Celsius bevriest water.','Nul graden'],['Het scheikundige symbool voor goud.','Au'],['De energiecentrale van de cel.','Mitochondriën'],['Het meest voorkomende gas in de aardatmosfeer.','Stikstof']]}
    ].map(c=>({...c,clues:c.clues.map((a,i)=>({value:(i+1)*200,clue:a[0],answer:a[1]}))}))
  };
  const copy = x => JSON.parse(JSON.stringify(x));
  const valid = g => g && typeof g.title === 'string' && Array.isArray(g.categories) && g.categories.length > 0 && g.categories.length <= 8 && g.categories.every(c => c && typeof c.name === 'string' && Array.isArray(c.clues) && c.clues.length > 0 && c.clues.length <= 10 && c.clues.every(q => q && Number.isFinite(q.value) && q.value > 0 && typeof q.clue === 'string' && typeof q.answer === 'string'));
  let game; try { const saved=JSON.parse(localStorage.getItem(key)); game=valid(saved)?saved:copy(sample); } catch { game=copy(sample); }
  let selected=0, played=new Set(), teams=[{name:'Team 1',score:0},{name:'Team 2',score:0}], current=null;
  const save=()=>{try{localStorage.setItem(key,JSON.stringify(game));}catch{}};
  const el=(tag, text, cls)=>{const e=document.createElement(tag); if(text!==undefined)e.textContent=text; if(cls)e.className=cls; return e;};
  function field(label, value, callback, multiline=false) { const wrap=el('div',undefined,'field'); const l=el('label',label); const input=document.createElement(multiline?'textarea':'input'); input.value=value; input.addEventListener('input',()=>{callback(input.value);save();}); wrap.append(l,input); return wrap; }
  function renderEditor(){
    $('#title').value=game.title; const cats=$('#categories'); cats.replaceChildren(); const tabs=el('div',undefined,'category-tabs'); game.categories.forEach((c,i)=>{const b=el('button',c.name||`Categorie ${i+1}`,i===selected?'selected':''); b.onclick=()=>{selected=i;renderEditor();};tabs.append(b);});cats.append(tabs);
    const category=game.categories[selected], panel=el('div',undefined,'clue-panel'), line=el('div',undefined,'category-line');
    line.append(field('CATEGORIENAAM',category.name,v=>{category.name=v;tabs.children[selected].textContent=v||`Categorie ${selected+1}`;}));
    if(game.categories.length>1){const del=el('button','Categorie verwijderen','delete');del.onclick=()=>{if(confirm('Deze categorie en de vragen verwijderen?')){game.categories.splice(selected,1);selected=0;save();renderEditor();}};line.append(del);} panel.append(line);
    category.clues.forEach((q,i)=>{const row=el('div',undefined,'clue-row');row.append(el('div',String(q.value),'value'));row.append(field('VRAAG',q.clue,v=>q.clue=v,true),field('ANTWOORD',q.answer,v=>q.answer=v,true));if(category.clues.length>1){const del=el('button','×','delete');del.setAttribute('aria-label',`Vraag ${i+1} verwijderen`);del.onclick=()=>{category.clues.splice(i,1);save();renderEditor();};row.append(del);}panel.append(row);});
    if(category.clues.length<10){const add=el('button','+ Vraag toevoegen','text-button');add.onclick=()=>{category.clues.push({value:(category.clues.length+1)*200,clue:'',answer:''});save();renderEditor();};panel.append(add);} $('#clue-editor').replaceChildren(panel);
    $('#add-category').hidden=game.categories.length>=8;
  }
  function switchView(view){$('header').hidden=view==='play';$('.intro').hidden=view==='play';$('#editor').hidden=view!=='edit';$('#play').hidden=view!=='play';document.querySelectorAll('.tabs button').forEach(b=>b.classList.toggle('active',b.dataset.view===view));if(view==='play')renderPlay();}
  function renderPlay(){
    $('#play-title').textContent=game.title||'Quiz zonder naam';const teamBox=$('#teams');teamBox.replaceChildren();teams.forEach((team,i)=>{const box=el('div',undefined,'team'),name=el('input');name.value=team.name;name.setAttribute('aria-label',`Naam van team ${i+1}`);name.oninput=()=>team.name=name.value;const score=el('strong',String(team.score));const minus=el('button','−');minus.setAttribute('aria-label',`100 punten aftrekken van team ${i+1}`);minus.onclick=()=>{team.score-=100;renderPlay();};const plus=el('button','+');plus.setAttribute('aria-label',`100 punten toevoegen aan team ${i+1}`);plus.onclick=()=>{team.score+=100;renderPlay();};box.append(name,score,minus,plus);if(teams.length>1){const del=el('button','×');del.setAttribute('aria-label',`Team ${i+1} verwijderen`);del.onclick=()=>{teams.splice(i,1);renderPlay();};box.append(del);}teamBox.append(box);});
    const board=$('#board');board.replaceChildren();board.style.gridTemplateColumns=`repeat(${game.categories.length}, minmax(110px, 1fr))`;game.categories.forEach(c=>board.append(el('div',c.name||'Zonder naam','heading')));const rows=Math.max(...game.categories.map(c=>c.clues.length));for(let r=0;r<rows;r++)game.categories.forEach((c,ci)=>{const q=c.clues[r];if(!q){board.append(el('div'));return;}const b=el('button',String(q.value),'tile');b.disabled=played.has(`${ci}:${r}`);b.setAttribute('aria-label',`${c.name}, ${q.value} punten${b.disabled?', gespeeld':''}`);b.onclick=()=>openClue(ci,r);board.append(b);});
  }
  function openClue(ci,qi){current={ci,qi};const c=game.categories[ci],q=c.clues[qi];$('#dialog-category').textContent=c.name;$('#dialog-value').textContent=q.value+' PUNTEN';$('#dialog-clue').textContent=q.clue||'Geen vraag ingevuld.';$('#answer-text').textContent=q.answer||'Geen antwoord ingevuld.';$('#answer').hidden=true;$('#award').hidden=true;$('#reveal').hidden=false;$('#clue-dialog').showModal();}
  function finish(team){if(team!==null)teams[team].score+=game.categories[current.ci].clues[current.qi].value;played.add(`${current.ci}:${current.qi}`);$('#clue-dialog').close();renderPlay();}
  $('#title').oninput=e=>{game.title=e.target.value;save();};
  $('#add-category').onclick=()=>{game.categories.push({name:'Nieuwe categorie',clues:Array.from({length:5},(_,i)=>({value:(i+1)*200,clue:'',answer:''}))});selected=game.categories.length-1;save();renderEditor();};
  document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>switchView(b.dataset.view));$('#start').onclick=()=>switchView('play');
  $('#add-team').onclick=()=>{if(teams.length<8){teams.push({name:`Team ${teams.length+1}`,score:0});renderPlay();}};
  $('#reset').onclick=()=>{if(confirm('Een nieuw spel starten en alle scores en gespeelde vragen resetten?')){played=new Set();teams.forEach(t=>t.score=0);renderPlay();}};
  $('#close-dialog').onclick=()=>$('#clue-dialog').close();$('#reveal').onclick=()=>{$('#answer').hidden=false;$('#reveal').hidden=true;$('#award').hidden=false;const box=$('#award-teams');box.replaceChildren();teams.forEach((t,i)=>{const b=el('button',t.name||`Team ${i+1}`,'award-button');b.onclick=()=>finish(i);box.append(b);});};$('#no-award').onclick=()=>finish(null);
  $('#export').onclick=()=>{const url=URL.createObjectURL(new Blob([JSON.stringify(game,null,2)],{type:'application/json'}));const a=el('a');a.href=url;a.download='janipardy-quiz.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};
  $('#import').onchange=async e=>{const file=e.target.files[0];if(!file)return;try{const data=JSON.parse(await file.text());if(!valid(data))throw Error();if(confirm('De huidige quiz vervangen door de geïmporteerde quiz?')){game=data;selected=0;played=new Set();teams.forEach(t=>t.score=0);save();renderEditor();}}catch{alert('Dit bestand is geen geldige Janipardy-quiz.');}e.target.value='';};
  renderEditor();
})();
