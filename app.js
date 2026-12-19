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
  const festivalQuiz = {
    "title": "2026 Part 1",
    "categories": [
      {
        "name": "Niels gaat naar festivals",
        "clues": [
          {
            "value": 100,
            "clue": "Britse band die bij het grote publiek doorbrak met 'Papillon' en in 2010 Rock Werchter geschiedenis schreef met No Sound But The Wind",
            "answer": "Editors",
            "video": "https://youtu.be/naJnkck3Nbw"
          },
          {
            "value": 200,
            "clue": "Belgische rockgroep aangevoerd door de Dewaele broers en Stefaan Van Leuven. Staan bekend om hun remixes van nummers van onder andere David Bowie, Rolling Stones, Robbie Williams en Muse. Hadden ook een eigen radio station in Grand Theft Auto V.",
            "answer": "Soulwax",
            "video": "https://youtu.be/3gjmYByPeTQ"
          },
          {
            "value": 300,
            "clue": "Virtuele band opgericht in 1998 met 2-D, Noodle, Russel en Murdoc als leden. Wordt in de echte wereld geleid door Blur-frontman Damon Albarn",
            "answer": "Gorillaz",
            "video": "https://youtu.be/xLiVdlWmkfk"
          },
          {
            "value": 400,
            "clue": "Psychedelische indie rock band onder leiding van Joachim Liebens. Won in 2021 Studio Brussel's \"De Nieuwe Lichting\" wedstrijd. Brachten afgelopen mei hun tweede album \"Boys Cry Too\" uit wiens titel verwijst naar \"Boys Don't Cry\" van The Cure.",
            "answer": "The Haunted Youth",
            "video": "https://youtu.be/2PC82UdK_lA"
          },
          {
            "value": 500,
            "clue": "Amerikaanse rockband wiens vierde album \"Never Enough\" eerder dit jaar werd bekroond met een Grammy.",
            "answer": "Turnstile",
            "video": "https://youtu.be/AYMFUV4WEDk"
          }
        ],
        "type": "video"
      },
      {
        "name": "Bekende Apen",
        "clues": [
          {
            "value": 100,
            "clue": "Chimpansee met matrozenpakje. Werd door een koning in ballingschap in Thailand geschonken aan Jommeke en zijn vrienden.",
            "answer": "Choco"
          },
          {
            "value": 200,
            "clue": "Makaak-aapje dat verstoten was door zijn soortgenoten en zijn troost dan maar zocht in een knuffel.",
            "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzLyiJYWT3RT7s8yk_L3eq8ADdbKh2hp3FkYOdHMc6tLTtPUNb7rOcPBjDEYJgvglVc-PPvMmQzZ-R_NJOyABJfwUdefGqIVZSkKwJFGs",
            "answer": "Punch"
          },
          {
            "value": 300,
            "clue": "43-jarige chimpanzee die volgens zijn huidige verzorgers zeer cameraschuw is. Dit is vreemd, aangezien hij vaak samen in beeld kwam met zijn vorige eigenaar, Michael Jackson.",
            "answer": "Bubbles"
          },
          {
            "value": 400,
            "clue": "Aartsvijand van The Powerpuff Girls. Heeft zelfs ook een boel aapachtige handlangers zoals Baboon Kaboom, Bonzo Bango en Pappy Wappy.",
            "image": "https://static.wikia.nocookie.net/powerpuff/images/3/34/Mojo_Jojo.png/revision/latest?cb=20250920111216",
            "answer": "Mojo Jojo"
          },
          {
            "value": 500,
            "clue": "Acteur die de Chimpanzee Caesar vorm gaf in de \"Planet of the Apes\"-trilogie die liep van 2011 tot 2017. Werd wereldberoemd als Gollum uit de Lord of the Rings films",
            "answer": "Andy Serkis"
          }
        ]
      },
      {
        "name": "Jimmy's",
        "clues": [
          {
            "value": 100,
            "clue": "Diersoort waartoe \"Jimothy\" behoort, die viraal ging nadat een filmpje van hem opdook terwijl hij rondliep in Seattle.",
            "image": "https://keiththecat.org/wp-content/uploads/2026/07/Jimothy.png",
            "answer": "Wasbeer"
          },
          {
            "value": 200,
            "clue": "Typetje van komiek Chris Van de Durpel. Scoorde in de jaren '90 ook in de Vlaamse hitlijsten met nummers als \"Ik ben een vent!\" en \"Zo macho!\"",
            "image": "https://i.discogs.com/1HWaK5NIRpjKEYB6nFIs2o34AnZLce3k7BfuJQ3tNE4/rs:fit/g:sm/q:90/h:449/w:491/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9BLTI3NjAz/My0xMTg4MTU4MDIz/LmpwZWc.jpeg",
            "answer": "Jimmy B"
          },
          {
            "value": 300,
            "clue": "Talkshowhost wiens programma door de Trump-regering tijdelijk werd stilgelegd omwille van een monoloog over Charlie Kirk",
            "image": "https://media.cnn.com/api/v1/images/stellar/prod/gettyimages-2309538355.jpg",
            "answer": "Jimmy Kimmel"
          },
          {
            "value": 400,
            "clue": "Naam die Jimmy Donaldson aan zijn social media kanalen gaf. Zijn video's staan bekend om extreme challenges waarbij deelnemers grote hoeveelheden geld kunnen winnen.",
            "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/MrBeast_in_2026.png/330px-MrBeast_in_2026.png",
            "answer": "Mr Beast"
          },
          {
            "value": 500,
            "clue": "Gitarist bij Led Zeppelin en The Yardbirds. Legde de basis voor Hard Rock en Metal riffs.",
            "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzg-kpYEtN0-Hrj1j0429zlSNyvx6aFjQFs_cGuRFMHpJLwdqVb8q9-DgV-M6ShdAPeBxwrvydEIwF5TcL-Ud-nDRXxglSW9H4pdIl8A",
            "answer": "Jimmy Page"
          }
        ]
      },
      {
        "name": "Star Wars?",
        "clues": [
          {
            "value": 100,
            "clue": "Mandaloriaanse strijder, graffiti artiest en Jedi-leerling die deel uitmaakte van de bemanning het de \"Ghost\"...Of was het de bekendste weervrouw van VRT?",
            "image": "https://lumiere-a.akamaihd.net/v1/images/sabine-wren-main_be6cc30d.jpeg",
            "answer": "Sabine Wren/Sabine Hagedoren"
          },
          {
            "value": 200,
            "clue": "Smokkelaar en vriend van Han Solo...of misschien een Brits-Belgische Formule 1 piloot die in 2025 wereldkampioen werd voor McLaren?",
            "image": "https://bi.org/wp-content/uploads/2020/11/featured-bi-character-lando-calrissian.jpg",
            "answer": "Lando Calrissian/Lando Norris"
          },
          {
            "value": 300,
            "clue": "Eén van de bekendste piloten langs de kant van de Rebellen. Overleefde aanvallen op beide Death Stars. Of hadden we het over een grote eilandengroep in de Caraïbische Zee waarin onder andere Cuba, Jamaica, Puerto Rico en de ABC-eilanden gelegen zijn?",
            "image": "https://static.wikia.nocookie.net/starwars/images/6/62/WedgeMissionAccomplished.jpg",
            "answer": "Wedge Antilles/Antillen"
          },
          {
            "value": 400,
            "clue": "Achternaam van een premiejager en diens kloon. Die laatste werd door Luke Skywalker in de Sarlacc-put gegooid. Of gaat het over de voormalige naam van de Billie Jean King Cup, één van de belangrijkste toernooien voor vrouwelijke tennissters?",
            "image": "https://upload.wikimedia.org/wikipedia/en/3/3e/FettbobaJB.png",
            "answer": "Boba en Jango Fett/Fed(eration) Cup"
          },
          {
            "value": 500,
            "clue": "Officier aan boord van de Death Star die de vloot aanvoerde. Of ging het over een krijger gespeeld door Arnold Schwarzenegger in een gelijknamige film uit 1982?",
            "image": "https://static.wikia.nocookie.net/starwars/images/b/b6/Admiral_Motti.png",
            "answer": "Conan Motti/Conan the Barbarian"
          }
        ]
      },
      {
        "name": "De Slimste Mens podiumplekken",
        "clues": [
          {
            "value": 100,
            "clue": "Wetenschapscommunicator en \"Neveneffect\" die het in 2008 niet tot in de top drie schopte, maar in 2019 de oorkonde wel in ontvangst mocht nemen.",
            "answer": "Lieven Scheire"
          },
          {
            "value": 200,
            "clue": "Allereerste winnaar van het spel. Belgisch journalist, maar vooral bekend als broer van Walter. Een groepslid van zijn broer, Ben Crabbé, werd trouwens tweede in dat eerste seizoen",
            "answer": "Alain Grootaers"
          },
          {
            "value": 300,
            "clue": "Eerste Nederlander die de finale wist te bereiken. Heeft roots in Suriname en is bij de noorderburen vooral bekend als columnist, acteur en radio- en televisiemaker",
            "image": "https://image.volkskrant.nl/112144395/feature-crop/1200/1200/prem-radhakishun-screenshot-dwdd",
            "answer": "Prem Radhakishun"
          },
          {
            "value": 400,
            "clue": "Bekendste mol uit het gelijknamige programma kon in 2016 Eva De Roo en Olga Leyers verslaan",
            "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKT01pwNS19ZHH9_rBeQG9Qq0QTIE5Z7s-yKMokxA1pQryIMh4uyXIGbFg7F02AjZ9bRhicpMny6r7tORgSy61ntQ6D8LPX1I_TNisbDQ&s=10",
            "answer": "Gilles Van Bouwel"
          },
          {
            "value": 500,
            "clue": "Enige onbekende vlaming die ooit een podiumplaats wist te bemachtigen. In 2012 moest ze in Tomas Van Den Spiegel haar meerdere bekennen",
            "image": "https://prod-img.standaard.be/public/nieuws/ba1jno-6ce632e2-2dc7-11e2-8857-3e0a08ea06c0-original.jpg/alternates/THREE_TWO_1620/6ce632e2-2dc7-11e2-8857-3e0a08ea06c0_original.jpg",
            "answer": "Magali Cobbaert."
          }
        ]
      }
    ]
  };
  const partTwoQuiz = {
    "title": "2026 Part 2",
    "categories": [
      {
        "name": "We didn't start the fire",
        "clues": [
          {
            "value": 100,
            "clue": "Amerikaanse zanger die de King of Rock and Roll wordt genoemd. Overleed op 42-jarige leeftijd op zijn landgoed Graceland",
            "answer": "Elvis Presley"
          },
          {
            "value": 200,
            "clue": "Voormalige Belgische kolonie waarin ernstige misdaden tegen de mensenrechten plaatsvonden onder het bewind van koning Leopold II",
            "answer": "Congo"
          },
          {
            "value": 300,
            "clue": "Historisch epos uit 1959 die 11 Oscars kon winnen. Het hoofdpersonage (waarnaar de film is vernoemd) wordt vertolkt door Charlton Heston. Hij speelt een Joodse prins die verraden wordt en vast komt te zitten als galeislaaf op een Romeins schip.",
            "answer": "Ben-Hur"
          },
          {
            "value": 400,
            "clue": "Gefaalde poging van het Amerikaans leger om Cuba binnen te dringen om de regering van Fidel Castro te doen vallen. De troepen zouden hun missie beginnen op de  Bahía de Cochinos, maar werden al snel overmeesterd door het Cubaanse leger.",
            "answer": "Varkensbaai/Bay of Pigs invasie"
          },
          {
            "value": 500,
            "clue": "Eerste secretaris van de Communistische Partij van de Sovjet-Unie van 7 september 1953 tot 14 oktober 1964. Leidde de 'de-Stalinizatie' van het land en begon de ruimterace met de VS.",
            "answer": "Nikita Chroesjtsjov"
          }
        ]
      },
      {
        "name": "Belgische tunnels",
        "clues": [
          {
            "value": 100,
            "clue": "Spook dat vaak opduikt in \"Suske en Wiske\" verhalen. Hij is de over-over-overgrootvader van Suske en leidt de spoken van de Zwarte Madam",
            "image": "https://blog.wavin.com/hs-fs/hubfs/Imported_Blog_Media/dd324333-48c4-45c5-b7c1-7db03abecafe_antigoontunnel_werknemer_476x308_web-4-1.jpg?width=1072&height=1072&name=dd324333-48c4-45c5-b7c1-7db03abecafe_antigoontunnel_werknemer_476x308_web-4-1.jpg",
            "answer": "Antigoon"
          },
          {
            "value": 200,
            "clue": "Speelgoed waarmee met kan jongleren. Bestaat uit twee komvormige delen die met hun bodem aan elkaar zijn verbonden. Er zijn ook twee stokjes die met een touw zijn verbonden. Hierbij kan het voorwerp aan het tollen worden gebracht zodat die in balans blijft, in de lucht kan worden gegooid en weer opgevangen.",
            "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/Diabolo_project_tunnel_under_Brussels_airport.jpg/1280px-Diabolo_project_tunnel_under_Brussels_airport.jpg",
            "answer": "Diabolo"
          },
          {
            "value": 300,
            "clue": "Stad in namen. In de Notre-Dame de Saint-Rémy abdij wordt het gelijknamige trappistenbier gebrouwen. In de buurt liggen ook de grotten van Han en het Gallo-Romeinse archeopark Malagne.",
            "image": "https://upload.wikimedia.org/wikipedia/commons/8/80/Tunnel_de_Rochefort_-_Ligne_150_-_septembre_2018.jpg",
            "answer": "Rochefort"
          },
          {
            "value": 400,
            "clue": "Aankomstplek van de \"In Flanders Fields\" voorjaarsklassieker. Werd dit jaar gewonnen door Jasper Philipsen. Combineert open vlaktes, kasseistroken, plugstreets en hellingen rond het Heuvelland",
            "image": "https://www.verkeerscentrum.be/sites/default/files/styles/full_width_md/public/2021-07/wevelgemtunnel.jpg",
            "answer": "Wevelgem"
          },
          {
            "value": 500,
            "clue": "Bijnaam van Serge Régnier die er in slaagde 31 keer vader te worden. De gemeente waar zijn bijnaam naar verwijst ligt maakt deel uit van Charlerloi en is vooral berucht omwille van de zaak-Dutroux.",
            "image": "https://www.dhnet.be/resizer/v2/UQN6H7HFONDNZJYNLBFGXWLZQA.jpg?auth=9fa634b72ebdd1316ba10b3bf83022985b5fbed2aa1743122d636c0f4e37017b&width=1200&height=800&quality=85&focal=492%2C332",
            "answer": "(De stier van) Marcinelle"
          }
        ]
      },
      {
        "name": "CycLogo's",
        "clues": [
          {
            "value": 100,
            "clue": "Sportwinkelketen met eigen merken (zoals Quechua, Kalenji, Domyos, Kipsta en Van Rysel) en een ruim aanbod aan sportkleding, schoenen en materiaal voor meer dan 70 sporten",
            "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREZtW-qKVIDB1wVfYv-MLMcHa7Ai6rLwCxX_Z_2q7IChiqWDd-WvqUF24&s=10",
            "answer": "Decathlon"
          },
          {
            "value": 200,
            "clue": "Vliegt vanuit Europese markten op vakantiebestemmingen met een sterke focus op Turkije en het Middellandse Zeegebied.",
            "image": "https://s3-eu-west-1.amazonaws.com/tpd/logos/5bc3289e6ada9e0001aeba58/0x0.png",
            "answer": "Corendon"
          },
          {
            "value": 300,
            "clue": "Belgische coöperatieve bank-verzekeraar met hoofdzetel in Anderlecht, gericht op particulieren, zelfstandigen en lokale ondernemers",
            "image": "https://play-lh.googleusercontent.com/TxGgh6t7YK2gxW8JgokPLn7VWjREmyBLSB5mZ2uRPR7V6wecjdIZdlvx0cEviY4krSXRKrk9HhSNA3_eK68ZKv4",
            "answer": "Crelan"
          },
          {
            "value": 400,
            "clue": "Zwitserse holding met zetel in Basel, waarvan de werkmaatschappijen actief zijn in het bank- en verzekeringswezen",
            "image": "https://media.licdn.com/dms/image/v2/D4E0BAQFk8UuDtovSEQ/company-logo_200_200/company-logo_200_200/0/1666853778547/baloise_be_logo?e=2147483647&v=beta&t=TKs8jov2TrAzvrvfl-VPa0s-cxSMcZHe65e7VKE1ta0",
            "answer": "Baloise"
          },
          {
            "value": 500,
            "clue": "Belgische leverancier van bouwkranen uit Geel (Antwerpen). Het bedrijf richt zich op professionele aannemers en zelfbouwers voor de verhuur en verkoop van snelmontagekranen en torenkranen",
            "image": "https://media.licdn.com/dms/image/v2/C4E0BAQHPPmVLywwpuw/company-logo_200_200/company-logo_200_200/0/1630653290859/de_ceuster_nv_bouwkranen_logo?e=2147483647&v=beta&t=8Y41CvodIYR_mPm4YdMZuZPXClFW5kNr3UgEBMuCSKI",
            "answer": "De Ceuster"
          }
        ]
      },
      {
        "name": "De grote gokronde",
        "clues": [
          {
            "value": 100,
            "clue": "Aantal winaars van de hoofdprijs in de Vlaamse versie van het programma \"Wie wordt Multimiljonair?\"",
            "answer": "1"
          },
          {
            "value": 200,
            "clue": "Aantal afleveringen van de reeks 'Mr. Bean (1990-1995)'",
            "answer": "14"
          },
          {
            "value": 300,
            "clue": "Aantal waterdiersoorten ontdekt door de Nippon Foundation–Nekton Ocean Census tussen april 2025 en maart 2026",
            "answer": "1.121"
          },
          {
            "value": 400,
            "clue": "Aantal mensen met een betaald politiek mandaat in België",
            "answer": "31.800"
          },
          {
            "value": 500,
            "clue": "Kostprijs Patriot-raket (in dollar), gebruikt als luchtverdedigingswapensysteem",
            "answer": "4 miljoen"
          }
        ]
      },
      {
        "name": "De wereld rond met ChatGPT",
        "clues": [
          {
            "value": 100,
            "clue": "Welk land zie je op de afbeelding?",
            "image": "images/2026-part-2/wereld-rond-100.webp",
            "answer": "Mexico (Frida Kahlo, a mariachi musician with a guitar, pyramids inspired by Teotihuacan and Chichén Itzá, colonial architecture, a jaguar, a monarch butterfly, a sugar skull, agave, marigolds, mountains and a tropical coast)"
          },
          {
            "value": 200,
            "clue": "Welk land zie je op de afbeelding?",
            "image": "images/2026-part-2/wereld-rond-200.webp",
            "answer": "Canada (Joni Mitchell with a guitar, a hockey player, the CN Tower, Château Frontenac, Niagara Falls, the Rocky Mountains, a lake and canoe, northern lights, a moose, a polar bear, a beaver, maple leaves and wildflowers)"
          },
          {
            "value": 300,
            "clue": "Welk land zie je op de afbeelding?",
            "image": "images/2026-part-2/wereld-rond-300.webp",
            "answer": "Monaco (\tGrace Kelly, the Monte Carlo Casino, the Prince’s Palace, Port Hercules and its yachts, the Oceanographic Museum, a racing car on a hairpin turn, hillside buildings, the Mediterranean coast, palm trees and bougainvillea)"
          },
          {
            "value": 400,
            "clue": "Welk land zie je op de afbeelding?",
            "image": "images/2026-part-2/wereld-rond-400.webp",
            "answer": "Zuid-Korea (Bong Joon-ho, a K-pop dancer, N Seoul Tower, Gyeongbokgung Palace, traditional hanok houses, Jeju Island’s volcanic landscape and stone statues, a tiger, a magpie, bibimbap, a traditional drum and cherry blossoms)"
          },
          {
            "value": 500,
            "clue": "Welk land zie je op de afbeelding?",
            "image": "images/2026-part-2/wereld-rond-500.webp",
            "answer": "Barbados (Rihanna, a steelpan musician, Bridgetown’s Parliament Buildings, a striped lighthouse, Bathsheba-inspired coastal rocks, a flying fish, a sea turtle, sugar cane, hibiscus, palm trees and a Caribbean beach)"
          }
        ]
      }
    ]
  };
  const savedKey='janipardy-saved-quizzes-v1';
  const copy = x => JSON.parse(JSON.stringify(x));
  const valid = g => g && typeof g.title === 'string' && Array.isArray(g.categories) && g.categories.length > 0 && g.categories.length <= 8 && g.categories.every(c => c && typeof c.name === 'string' && (c.type === undefined || c.type === 'standard' || c.type === 'video') && Array.isArray(c.clues) && c.clues.length > 0 && c.clues.length <= 10 && c.clues.every(q => q && Number.isFinite(q.value) && q.value > 0 && typeof q.clue === 'string' && typeof q.answer === 'string' && (q.video === undefined || typeof q.video === 'string') && (q.image === undefined || typeof q.image === 'string')));
  let game; try { const saved=JSON.parse(localStorage.getItem(key)); game=valid(saved)?saved:copy(sample); } catch { game=copy(sample); }
  let selected=0, played=new Set(), wrongAnswers=new Map(), teams=[{name:'Team 1',score:0},{name:'Team 2',score:0}], current=null;
  const save=()=>{try{localStorage.setItem(key,JSON.stringify(game));return true;}catch{return false;}};
  const el=(tag, text, cls)=>{const e=document.createElement(tag); if(text!==undefined)e.textContent=text; if(cls)e.className=cls; return e;};
  function field(label, value, callback, multiline=false) { const wrap=el('div',undefined,'field'); const l=el('label',label); const input=document.createElement(multiline?'textarea':'input'); input.value=value; input.addEventListener('input',()=>{callback(input.value);save();}); wrap.append(l,input); return wrap; }
  function renderEditor(){
    $('#title').value=game.title; const cats=$('#categories'); cats.replaceChildren(); const tabs=el('div',undefined,'category-tabs'); game.categories.forEach((c,i)=>{const b=el('button',c.name||`Categorie ${i+1}`,i===selected?'selected':''); b.onclick=()=>{selected=i;renderEditor();};tabs.append(b);});cats.append(tabs);
    const category=game.categories[selected], panel=el('div',undefined,'clue-panel'), line=el('div',undefined,'category-line');
    line.append(field('CATEGORIENAAM',category.name,v=>{category.name=v;tabs.children[selected].textContent=v||`Categorie ${selected+1}`;}));
    if(game.categories.length>1){const del=el('button','Categorie verwijderen','delete');del.onclick=()=>{if(confirm('Deze categorie en de vragen verwijderen?')){game.categories.splice(selected,1);selected=0;save();renderEditor();}};line.append(del);} panel.append(line);
    const typeField=el('div',undefined,'field category-type'), typeLabel=el('label','CATEGORIETYPE'), typeSelect=el('select'); typeLabel.htmlFor='category-type'; typeSelect.id='category-type'; [['standard','Standaard'],['video','Video vóór de vraag']].forEach(([value,label])=>{const option=el('option',label);option.value=value;typeSelect.append(option);});typeSelect.value=category.type||'standard';typeSelect.onchange=()=>{category.type=typeSelect.value;save();renderEditor();};typeField.append(typeLabel,typeSelect);panel.append(typeField);
    category.clues.forEach((q,i)=>{const row=el('div',undefined,category.type==='video'?'clue-row video-clue-row':'clue-row');row.append(el('div',String(q.value),'value'));if(category.type==='video')row.append(field('VIDEO-URL',q.video||'',v=>q.video=v));row.append(field('VRAAG',q.clue,v=>q.clue=v,true),field('ANTWOORD',q.answer,v=>q.answer=v,true));const imageField=field('AFBEELDINGS-URL (OPTIONEEL)',q.image||'',v=>q.image=v);imageField.classList.add('image-field');const uploadLabel=el('label','Of kies een afbeelding','image-upload'), upload=el('input');upload.type='file';upload.accept='image/*';upload.addEventListener('change',()=>{const file=upload.files[0];if(!file)return;if(!file.type.startsWith('image/')){alert('Kies een afbeeldingsbestand.');upload.value='';return;}const reader=new FileReader();reader.onload=()=>{const previous=q.image;q.image=reader.result;if(!save()){q.image=previous;alert('De afbeelding kon niet worden opgeslagen. Kies een kleinere afbeelding of gebruik een URL.');}renderEditor();};reader.onerror=()=>alert('De afbeelding kon niet worden gelezen.');reader.readAsDataURL(file);});uploadLabel.append(upload);imageField.append(uploadLabel);row.append(imageField);if(category.clues.length>1){const del=el('button','×','delete');del.setAttribute('aria-label',`Vraag ${i+1} verwijderen`);del.onclick=()=>{category.clues.splice(i,1);save();renderEditor();};row.append(del);}panel.append(row);});
    if(category.clues.length<10){const add=el('button','+ Vraag toevoegen','text-button');add.onclick=()=>{category.clues.push({value:(category.clues.length+1)*200,clue:'',answer:''});save();renderEditor();};panel.append(add);} $('#clue-editor').replaceChildren(panel);
    $('#add-category').hidden=game.categories.length>=8;
  }
  function savedQuizzes(){try{const data=JSON.parse(localStorage.getItem(savedKey));return Array.isArray(data)?data.filter(valid):[];}catch{return [];}}
  function renderSaved(){const list=$('#saved-list');list.replaceChildren();const entries=[{quiz:festivalQuiz,preset:true},{quiz:partTwoQuiz,preset:true},...savedQuizzes().map(quiz=>({quiz,preset:false}))];entries.forEach(({quiz,preset},index)=>{const card=el('div',undefined,'saved-card'), details=el('div'), title=el('h3',quiz.title||'Quiz zonder naam'), description=el('p',preset?`Voorbeeldquiz · ${quiz.categories.length} categorieën · ${quiz.categories.reduce((total, category) => total + category.clues.length, 0)} vragen`:`${quiz.categories.length} categorieën`), load=el('button','Open quiz','primary');details.append(title,description);load.onclick=()=>{if(!confirm('Deze quiz openen? Sla de huidige quiz eerst op als je die wilt bewaren.'))return;game=copy(quiz);selected=0;played=new Set();wrongAnswers.clear();teams.forEach(t=>t.score=0);save();renderEditor();switchView('edit');};card.append(details,load);if(!preset){const remove=el('button','Verwijderen','secondary');remove.onclick=()=>{if(!confirm('Deze opgeslagen quiz verwijderen?'))return;const all=savedQuizzes();all.splice(index-2,1);try{localStorage.setItem(savedKey,JSON.stringify(all));renderSaved();}catch{alert('De quiz kon niet worden verwijderd.');}};card.append(remove);}list.append(card);});}
  $('#save-quiz').onclick=()=>{const all=savedQuizzes();all.push(copy(game));try{localStorage.setItem(savedKey,JSON.stringify(all));renderSaved();}catch{alert('De quiz kon niet worden opgeslagen in deze browser.');}};
  function switchView(view){$('header').hidden=view==='play';$('.intro').hidden=view==='play';$('#editor').hidden=view!=='edit';$('#play').hidden=view!=='play';$('#saved').hidden=view!=='saved';document.querySelectorAll('.tabs button').forEach(b=>b.classList.toggle('active',b.dataset.view===view));if(view==='play')renderPlay();if(view==='saved')renderSaved();}
  function renderPlay(){
    $('#play-title').textContent=game.title||'Quiz zonder naam';const teamBox=$('#teams');teamBox.replaceChildren();teams.forEach((team,i)=>{const box=el('div',undefined,'team'),name=el('input');name.value=team.name;name.setAttribute('aria-label',`Naam van team ${i+1}`);name.oninput=()=>team.name=name.value;const score=el('strong',String(team.score));const minus=el('button','−');minus.setAttribute('aria-label',`100 punten aftrekken van team ${i+1}`);minus.onclick=()=>{team.score-=100;renderPlay();};const plus=el('button','+');plus.setAttribute('aria-label',`100 punten toevoegen aan team ${i+1}`);plus.onclick=()=>{team.score+=100;renderPlay();};box.append(name,score,minus,plus);if(teams.length>1){const del=el('button','×');del.setAttribute('aria-label',`Team ${i+1} verwijderen`);del.onclick=()=>{teams.splice(i,1);renderPlay();};box.append(del);}teamBox.append(box);});
    const board=$('#board');board.replaceChildren();board.style.gridTemplateColumns=`repeat(${game.categories.length}, minmax(110px, 1fr))`;game.categories.forEach(c=>board.append(el('div',c.name||'Zonder naam','heading')));const rows=Math.max(...game.categories.map(c=>c.clues.length));for(let r=0;r<rows;r++)game.categories.forEach((c,ci)=>{const q=c.clues[r];if(!q){board.append(el('div'));return;}const b=el('button',String(q.value),'tile');b.disabled=played.has(`${ci}:${r}`);b.setAttribute('aria-label',`${c.name}, ${q.value} punten${b.disabled?', gespeeld':''}`);b.onclick=()=>openClue(ci,r);board.append(b);});
  }
  function youtubeEmbed(url){try{const u=new URL(url), host=u.hostname.toLowerCase();let id;if(host==='youtu.be')id=u.pathname.slice(1);else if(['youtube.com','www.youtube.com','m.youtube.com'].includes(host))id=u.pathname==='/watch'?u.searchParams.get('v'):u.pathname.match(/^\/(?:embed|shorts)\/([^/]+)/)?.[1];if(!id||!/^[\w-]{11}$/.test(id))return null;const params=new URLSearchParams();for(const key of ['start','end']){const value=u.searchParams.get(key);if(value && /^\d+$/.test(value))params.set(key,value);}return 'https://www.youtube-nocookie.com/embed/'+id+(params.toString()?'?'+params:'');}catch{return null;}}
  function openClue(ci,qi){current={ci,qi};const c=game.categories[ci],q=c.clues[qi];$('#dialog-category').textContent=c.name;$('#dialog-value').textContent=q.value+' PUNTEN';$('#dialog-clue').textContent=q.clue||'Geen vraag ingevuld.';$('#answer-text').textContent=q.answer||'Geen antwoord ingevuld.';const image=$('#dialog-image');image.hidden=!q.image;if(q.image)image.src=q.image;else image.removeAttribute('src');$('#answer').hidden=true;$('#award').hidden=true;$('#wrong-answers').hidden=false;renderWrongAnswers();const videoFirst=c.type==='video';$('#video-stage').hidden=!videoFirst;$('#question-stage').hidden=videoFirst;$('#reveal').hidden=false;const video=$('#clue-video'), frame=$('#youtube-video'), embed=videoFirst && q.video?youtubeEmbed(q.video):null;video.pause();video.removeAttribute('src');frame.removeAttribute('src');video.hidden=!!embed || !q.video;$('#youtube-player').hidden=!embed;if(embed)frame.src=embed;else if(videoFirst && q.video){video.src=q.video;video.load();}$('#video-missing').hidden=!!q.video;$('#clue-dialog').showModal();}
  function renderWrongAnswers(){const id=`${current.ci}:${current.qi}`, wrong=wrongAnswers.get(id)||new Set(), box=$('#wrong-teams');box.replaceChildren();teams.forEach((team,i)=>{if(wrong.has(team))return;const b=el('button',team.name||`Team ${i+1}`,'wrong-button');b.onclick=()=>{team.score-=game.categories[current.ci].clues[current.qi].value;wrong.add(team);wrongAnswers.set(id,wrong);renderWrongAnswers();renderPlay();};box.append(b);});}
  function finish(team){if(team!==null)teams[team].score+=game.categories[current.ci].clues[current.qi].value;played.add(`${current.ci}:${current.qi}`);$('#clue-dialog').close();renderPlay();}
  $('#title').oninput=e=>{game.title=e.target.value;save();};
  $('#add-category').onclick=()=>{game.categories.push({name:'Nieuwe categorie',clues:Array.from({length:5},(_,i)=>({value:(i+1)*200,clue:'',answer:''}))});selected=game.categories.length-1;save();renderEditor();};
  document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>switchView(b.dataset.view));$('#start').onclick=()=>switchView('play');
  $('#add-team').onclick=()=>{if(teams.length<8){teams.push({name:`Team ${teams.length+1}`,score:0});renderPlay();}};
  $('#reset').onclick=()=>{if(confirm('Een nieuw spel starten en alle scores en gespeelde vragen resetten?')){played=new Set();wrongAnswers.clear();teams.forEach(t=>t.score=0);renderPlay();}};
  $('#close-dialog').onclick=()=>$('#clue-dialog').close();$('#clue-dialog').addEventListener('close',()=>{const video=$('#clue-video');video.pause();video.removeAttribute('src');video.load();$('#youtube-video').removeAttribute('src');});$('#show-question').onclick=()=>{$('#clue-video').pause();$('#youtube-video').removeAttribute('src');$('#video-stage').hidden=true;$('#question-stage').hidden=false;};$('#reveal').onclick=()=>{$('#answer').hidden=false;$('#reveal').hidden=true;$('#award').hidden=false;$('#wrong-answers').hidden=true;const box=$('#award-teams');box.replaceChildren();teams.forEach((t,i)=>{if(wrongAnswers.get(`${current.ci}:${current.qi}`)?.has(t))return;const b=el('button',t.name||`Team ${i+1}`,'award-button');b.onclick=()=>finish(i);box.append(b);});};$('#no-award').onclick=()=>finish(null);
  $('#export').onclick=()=>{const url=URL.createObjectURL(new Blob([JSON.stringify(game,null,2)],{type:'application/json'}));const a=el('a');a.href=url;a.download='janipardy-quiz.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};
  $('#import').onchange=async e=>{const file=e.target.files[0];if(!file)return;try{const data=JSON.parse(await file.text());if(!valid(data))throw Error();if(confirm('De huidige quiz vervangen door de geïmporteerde quiz?')){game=data;selected=0;played=new Set();wrongAnswers.clear();teams.forEach(t=>t.score=0);save();renderEditor();}}catch{alert('Dit bestand is geen geldige Janipardy-quiz.');}e.target.value='';};
  renderEditor();
})();
