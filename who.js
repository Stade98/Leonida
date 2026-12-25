/* Chi è chi e dove siamo. Testi scritti dalle guide, fermi al momento in cui incontri la persona. */
/* id: [nome, ruolo breve, descrizione, prima missione o capitolo, luogo, altri nomi] */
const PEOPLE={
 jason:['Jason','uno dei due protagonisti','Ex soldato. Vive a Key Lento in una casa di Brian e in cambio lavora per lui. Sta con Lucia.','0.0','Key Lento',['Jason Duval']],
 lucia:['Lucia','una dei due protagonisti','È cresciuta a Liberty City e ha imparato a combattere da bambina. È uscita di prigione nel capitolo 1. Sta con Jason.','0.0','',['Lucia Caminos']],
 brian:['Brian','il vecchio contrabbandiere delle Keys, capo di Jason','Fa trasportare droga da anni e ha un cantiere nautico. Lascia a Jason la casa e in cambio gli affida i lavori rischiosi.','0.1','Key Lento',['Brian Heder']],
 lori:['Lori','la moglie di Brian','La terza moglie di Brian Heder. La incontri con lui nelle Keys e di nuovo a Vice City.','0.7','Key Lento',['Lorrie','Lori Heder']],
 donnie:['Donnie','il pilota di Brian','Pilota l\'idrovolante per i carichi di Brian. È l\'uomo che segui in barca nella prima missione di Jason.','0.1','Key Lento'],
 cal:['Cal','il migliore amico di Jason','Lavora anche lui per Brian. Vede complotti ovunque e preferisce stare a casa con una birra ad ascoltare la radio della guardia costiera.','0.5','Key Lento',['Cal Hampton']],
 joey:['Joey','il meccanico di Key Lento','Lavora alla Coastal Auto Care: è lui che ha riparato il pickup di Jason.','0.3','Key Lento'],
 mandy:['Mandy','la vicina con una cotta per Jason','È un\'inquilina di Brian. Sei stato da lei per le tubature e l\'affitto.','0.6','Key Lento'],
 shirley:['Shirley','l\'anziana vicina di Jason','Abita accanto a Jason a Key Lento e gli chiede piccoli favori nel capitolo 1.','c0','Key Lento'],
 peggy:['Peggy','la rivale di Shirley','Altra vicina anziana di Key Lento. Lo scooter elettrico che vuole Shirley è il suo.','c0','Key Lento'],
 kenton:['Kenton','il cacciatore di tesori','Vecchio amico di Brian. Gestisce i giri in barca Island Dreams a Key Lento e ti porta a fare immersioni.','0.8','Key Lento',['Kenton Rees']],
 kirk:['Kirk','quello che cerca il mostro della palude','È convinto che nelle paludi viva lo Skunk Ape, il Bigfoot locale. Si incontra solo di notte.','c0','Hamlet'],
 kat:['Kat','l\'ex compagna di cella di Lucia','Si chiama Katerina. Vive su uno yacht con il fidanzato Mattia.','0.10','',['Katerina']],
 mattia:['Mattia','il fidanzato ricco di Kat','Giovane italiano con molti soldi a Vice City. È lui che ha mandato Jason e Lucia a cercare un hard disk.','0.10','Vice City'],
 andy:['Andy','la più vecchia amica di Lucia','Fa la cameriera e vende i prodotti di benessere Cellerica. Vuole coinvolgere Lucia nell\'affare.','c0','Belville'],
 mendez:['Méndez','il poliziotto corrotto','Capitano di polizia. È quello del Visitor Center, quando hai recuperato la borsa.','0.19','',['Mendez']],
 linda:['Linda','la direttrice dello Starlet Motel','Il motel di Port Gellhorn dove Jason e Lucia stavano nel capitolo 2.','1.0','Port Gellhorn'],
 vicki:['Vicki','la barista gotica dello strip club','Lavora al Delights Cabaret di Port Gellhorn ed è diventata amica di Lucia.','1.3','Port Gellhorn'],
 dunk:['Dunk','lo spacciatore di pillole','Piccolo spacciatore di Port Gellhorn, conosciuto tramite Vicki. Compra merce rubata, ma paga poco.','1.3','Port Gellhorn'],
 moses:['Moses','il meccanico che compra auto rubate','Ha il garage a Port Gellhorn. Prende le auto senza localizzatore e te le registra.','1.4','Port Gellhorn'],
 wyman:['Wyman','il meccanico che restaura rottami','Collezionista un po\' strano: rimette a nuovo auto d\'epoca partendo dai rottami.','c1','Port Gellhorn'],
 bret:['Bret','l\'amico militare di Jason','Hanno fatto l\'esercito insieme. Ora organizza battute di caccia nel nord.','c1','',['Bret Vogel']],
 billy:['Billy','il capo dei Thrillbillies','Guida una banda di piloti da fuoristrada che fa anche rapine. Lo trovi al Mud Club.','c1',''],
 kyle:['Kyle','il contadino delle fragole','Ha una fattoria e cercava un pilota: il volantino era allo Starlet Motel.','c1','',['Kyle McKittrick']],
 drequan:['Dre\'Quan','il compagno di scuola di Jason','Ha un\'etichetta musicale a Vice City, la Only Raw Records, e gestisce le Real Dimez.','2.0','Vice City',['Dre’Quan']],
 boobie:['Boobie','il padrone di casa a Vice City','Imprenditore, proprietario dello strip club Jack of Hearts. L\'appartamento di Bayside dove stai è suo.','2.0','Bayside',['Boobie Ike']],
 vanessa:['Vanessa','l\'inquilina di prima','Viveva nell\'appartamento di Bayside prima di voi. Ha lasciato lì qualche indizio e un\'auto.','2.0','Bayside'],
 dimez:['Real Dimez','il duo rap di Dre\'Quan','Bae-Luxe e Roxy, amiche dai tempi del liceo.','2.9','Vice City',['Bae-Luxe','Roxy']],
 tyrone:['Tyrone','lo spacciatore di La Perle','Compra droga e ti manda a svuotare i laboratori che producono la Kitty Litter.','2.1','La Perle'],
 halifax:['Halifax','il truffatore d\'arte inglese','Benedict Halifax. A Capri si è offerto di valutare la statua di bronzo e se l\'è tenuta.','2.3','Capri',['Benedict Halifax']],
 evelyn:['Evelyn','la proprietaria del negozio di antiquariato','A Capri ha rifiutato la statua: per lei è un falso o è rubata.','2.3','Capri',['Evelyn Andrews']],
 maryam:['Maryam','la donna della villa a Capri','È a casa sua che hai ritrovato Halifax, prima dell\'inseguimento in barca.','2.3','Capri'],
 mia:['Mia','la madre di Lucia','Fa l\'agente immobiliare a Vice City.','2.4','Vice City'],
 charles:['Charles','l\'uomo che Tyrone ti fa cercare','Vive a Rockridge e forse sa chi produce la Kitty Litter.','2.7','Rockridge'],
 randy:['Randy','quello che compra auto di lusso rubate','Ha il salone Leonida Auto World a Balsero. È lui che ti dà il clonatore di chiavi.','2.8','Balsero'],
 yasmani:['Yasmani','il ricettatore di gioielli','Compra i gioielli nel suo negozio a Little Cuba, li paga bene e vende informazioni sulle rapine.','2.10','Little Cuba'],
 raul:['Raul','il rapinatore di banche','Esperto e affascinante. Sta mettendo insieme la squadra per il colpo.','2.11','Vice City',['Raul Bautista']],
 karim:['Karim','l\'hacker della squadra di Raul','Si occupa della parte informatica dei colpi.','2.13','Vice City'],
 valentina:['Valentina','la banchiera della squadra di Raul','La conosci quando bussa alla porta dell\'appartamento.','2.14','Vice City'],
 felipe:['Felipe','l\'autista della squadra di Raul','Guida nelle fughe.','2.14','Vice City'],
 nicole:['Nicole','l\'esperta di casseforti','Conosce i sistemi della banca e insegna a Lucia ad aprire le casseforti.','2.17','Vice City'],
 monty:['Monty','un pezzo grosso della Polilla Negra','Membro importante del cartello La Polilla Negra.','2.20','Vice City'],
 gil:['Gil','il regista della villa','La sua villa di Peacock Estates è quella con la cassaforte di prova.','2.21','Peacock Bay'],
 yago:['Yago','il pilota alle prime armi','Corre nelle gare clandestine di Vice City. Lo segui solo con Jason.','c2','Salton'],
 santiago:['Santiago','l\'organizzatore delle gare','È quello con cui parlare al ritrovo di Salton per scegliere la gara.','c2','Salton'],
 manuel:['Manuel','quello che ti invita alle gare','Il suo messaggio apre le gare clandestine di Salton.','c2','Salton'],
 papa:['Papa Audacity','lo stuntman con la sua criptovaluta','Volto del marchio AudaCity. Vi assume per pubblicizzare la sua moneta con acrobazie.','c2','Ocean Beach'],
 yvonne:['Mother Dodo','la capa dei Dodos Rising','Si chiama Yvonne. Guida un gruppo che difende gli animali.','c2','Vice City',['Yvonne']],
 bermudez:['José Bermúdez','il veterano davanti al memoriale','Sta seduto al memoriale di Downtown. Le sue parole aprono la ricerca del bunker.','c2','Downtown'],
 merle:['Dr. Merle','il complottista del bagno','Cerca prove di un complotto e lascia poster con QR code nei bagni.','c0','',['Merle']],
 freddie:['Freddie','quello che aspetta la fine del mondo','Fa un podcast e vive in un bunker a nord del lago Leonida.','c0',''],
 pete:['Pilot Pete','il vecchio pilota ricercato','Contrabbandiere di armi con molti anni di volo.','c3',''],
 eddie:['Eddie Acosta','il promotore di criptovalute','','c3',''],
 shayna:['Shayna','l\'amica di Lucia dal carcere','','c3','Hamlet'],
 nate:['Nate','quello della palestra','','c3','']};
const GANGS={
 'La Polilla Negra':'Un cartello della droga. Ha covi a Watson Bay e uomini in tutta la zona di Vice City.',
 'Final Chapter':'Banda di motociclisti della zona di Ambrosia e Belville. Produce metanfetamina.',
 'M7':'Banda di Vice City. Coltiva e spaccia erba.',
 'San4San':'Banda di Vice City. Ha una casa a La Perle e uno studio di registrazione a Stockyard.',
 'Kingfishers':'La banda delle Keys con cui Brian ha avuto problemi nel capitolo 1.',
 'Thrillbillies':'Piloti di moto e fuoristrada guidati da Billy. Fanno anche rapine.',
 'Dodos Rising':'Gruppo che difende gli animali, guidato da Mother Dodo.'};
const PLACES={
 'Key Lento':'L\'isola delle Keys dove c\'è la casa di Jason. Qui comincia il gioco.',
 'Port Gellhorn':'La città del capitolo 2: lo Starlet Motel, il garage di Moses e lo strip club di Vicki.',
 'Vice City':'La grande città del capitolo 3.',
 'Bayside':'Il quartiere dell\'appartamento di Boobie, dove vivi nel capitolo 3.',
 'Capri':'La zona dell\'antiquario e della villa dove scappa Halifax.',
 'Salton':'Il quartiere del ritrovo delle gare clandestine.',
 'Little Cuba':'Il quartiere di Yasmani, che compra i gioielli.',
 'La Perle':'Il quartiere di Tyrone.',
 'Balsero':'Dove Randy ha il salone d\'auto.',
 'Stockyard':'Zona industriale a nord di Vice City, con lo studio Sound4Sound.',
 'Hamlet':'Cittadina con il bar Skeeter\'s, dove c\'è il volantino di Kirk.',
 'Watson Bay':'Cittadina sulla costa con il covo della Polilla Negra e il Poppers Convenience.',
 'Belville':'Zona agricola: ci vivono Andy e, poco più a nord, i motociclisti del laboratorio.',
 'Ambrosia':'La zona dei motociclisti Final Chapter.',
 'Ocean Beach':'Il quartiere sulla spiaggia. A sud, nel parco, trovi Papa Audacity.',
 'Peacock Bay':'Zona di ville a sud di Vice City.',
 'Rockridge':'Quartiere di Vice City dove vive Charles.','Crosstown':'Quartiere centrale di Vice City.','Downtown':'Il centro di Vice City, con il memoriale Friends of Freedom.',
 'Riquezas Keys':'Isolette a ovest della base aerea Mile Zero.','Grassrivers':'Le grandi paludi a sud-ovest di Vice City.','Millport':'Zona rurale vicina al lago Tallaloko.'};
/* missioni della storia: cosa fai, chi c'è */
const STO={
 '0.0':['Il colloquio in carcere',['lucia']],'0.1':['Insegui l\'aereo di Donnie',['donnie','brian']],'0.2':['Compra un\'arma per Jason',[]],'0.3':['Fai riparare il pickup',['joey']],'0.4':['Riscuoti l\'affitto alla boutique',['brian']],'0.5':['Recupera l\'auto sequestrata',['cal','brian']],'0.6':['Ripara i tubi di Mandy',['mandy','brian']],'0.7':['Rintraccia l\'intermediario Arnold',['brian','cal']],'0.8':['Prima immersione con Kenton',['kenton']],'0.9':['Sposta i mobili con Cal',['cal']],'0.10':['Vai a prendere Lucia in carcere',['lucia','kat','mattia']],'0.11':['Apri il conto in banca',['lucia']],'0.12':['Recupera il pacco di Donnie',['donnie']],'0.13':['Volo di contrabbando con Lucia',['lucia']],'0.14':['Il lavoro di Donnie con i motociclisti',['donnie']],'0.15':['La serata con Mattia e Kat',['mattia','kat']],'0.16':['L\'incontro con i Kingfishers',['brian','lori']],'0.17':['Cerca Donnie, che è sparito',['donnie']],'0.18':['Verso il nuovo lavoro di Mattia',['cal','mattia']],'0.19':['La borsa al Visitor Center',['mendez','mattia']],'0.20':['Lucia affronta le conseguenze',['lucia']],'0.21':['Lucia va a trovare Jason',['lucia','jason']],
 '1.0':['L\'arrivo a Port Gellhorn',['lucia','linda']],'1.1':['Fai sparire l\'ambulanza',['lucia']],'1.2':['Lucia si sistema al motel',['lucia']],'1.3':['Serata allo strip club con Vicki',['vicki','dunk']],'1.4':['Primo lavoro per Moses',['moses']],'1.5':['Ruba un veicolo per Moses',['moses']],'1.6':['Procura gli antidolorifici con Dunk',['dunk']],'1.7':['Colazione con Jason e Lucia',['jason','lucia']],'1.8':['Jason e Lucia fanno il punto',['jason','lucia']],'1.9':['Rapina il capo di Vicki',['vicki']],'1.10':['Fuga dal motel verso Vice City',['jason','lucia']],
 '2.0':['L\'arrivo a Vice City',['drequan','boobie']],'2.1':['L\'affare di droga di Dre\'Quan',['drequan','tyrone']],'2.2':['Uscita a quattro con Brian e Lori',['brian','lori']],'2.3':['Porta la statua dall\'antiquario',['evelyn','halifax']],'2.4':['Lucia rivede sua madre',['mia','lucia']],'2.5':['Il lavoro di Lucia con sua madre',['mia','lucia']],'2.6':['Jason cerca lavoro da Tyrone',['tyrone']],'2.7':['Trova Charles per Tyrone',['tyrone','charles']],'2.8':['Ruba l\'auto che vuole Raul',['raul','lucia']],'2.9':['Il concerto delle Real Dimez',['drequan','dimez']],'2.10':['Fai da autista a Boobie',['boobie','yasmani']],'2.11':['Conosci Raul e la sua banda',['raul']],'2.12':['Difendi la casa dai ladri',['jason','lucia']],'2.13':['Pedinamento tra le gang',['karim','lucia']],'2.14':['Alla base di Raul',['raul','valentina','felipe']],'2.15':['Ruba la supercar per Randy',['randy']],'2.16':['Sopralluogo in banca',['raul']],'2.17':['Conosci l\'esperta di casseforti',['nicole']],'2.18':['L\'ultimo incarico di Dre\'Quan',['drequan']],'2.19':['Il carico di armi',[]],'2.20':['Lucia al combattimento di galli',['lucia','monty']],'2.21':['Impara ad aprire una cassaforte',['nicole','gil']],'2.22':['Aiuta sul set del videoclip',['drequan','dimez']],'2.23':['Un lavoro per Boobie',['boobie']],'2.24':['Prepara l\'esplosivo per il colpo',['raul']],'2.25':['Il colpo in banca',['raul']]};
const PNRT={'0.19':'della borsa al Visitor Center','1.10':'della fuga dal motel','2.25':'del colpo in banca'};
/* il resto: titolo che dice cosa fai, chi te lo chiede */
const SID={
 kirk:['Trova il mostro della palude',['kirk']],kenton:['Cerca i tesori sommersi',['kenton']],cal:['Sfida di pesca',['cal']],kyle:['Lavora nella fattoria delle fragole',['kyle']],bret:['Vai a caccia',['bret']],billy:['Corse e colpi con la banda di Billy',['billy']],missing:['Scopri chi fa sparire le persone',[]],yago:['Corri nelle gare clandestine',['yago','manuel']],yagorace:['Batti Yago in gara',['yago','santiago']],andy:['Vendi i prodotti Cellerica',['andy']],papa:['Fai acrobazie per la sua criptovaluta',['papa']],dodos:['Libera gli animali',['yvonne']],pete:['Consegne in aereo',['pete']],eddie:['Vai alla sua festa',['eddie']],shayna:['Vai a prenderla in auto',['shayna']],
 moses:['Ruba le auto della sua lista',['moses']],yasmani:['Rapina le gioiellerie',['yasmani']],randy:['Ruba le auto di lusso della sua lista',['randy']],tyrone:['Svuota i laboratori Kitty Litter',['tyrone']],dunk:['Rapina i posti che ti segnala',['dunk']],
 shirley1:['Portale una bottiglia di rum',['shirley']],shirley2:['Rubale lo scooter della vicina',['shirley','peggy']],meditate:['Medita con lei sul balcone',['lucia']],bell:['Suona la campana',[]],house:['Ripara la casa di Jason',['jason']],necklace:['Comprale la collana',['lucia']],chop:['Vai dal parrucchiere',['lucia']],clothes:['Riprendi i vestiti di Lucia',['andy','lucia']],donnie:['Recupera la merce nella barca affondata',['donnie']],gun:['Compra una pistola',[]],avery:['Rapina il banco dei pegni Avery',[]],kingpin:['Svaligia il bowling abbandonato',[]],bayside:['Trova le riviste e l\'auto dell\'inquilina di prima',['vanessa']],halifax:['Riprenditi la statua di bronzo',['halifax','evelyn']],date:['Appuntamento al bar',['jason','lucia']],felipe:['Trovalo prima che scada il tempo',['felipe']],
 portale:['Apri il portale per la Vice City del 2002',['jason']],farmfix:['Svaligia il laboratorio dei motociclisti',[]],burg1:['Apri la cassaforte in fondo al mare',[]],evergreen:['Entra nella stanza segreta della baita',[]],zorrusso:['Ruba la supercar azzurra unica',['randy']],freddie:['Supera le mine del suo bunker',['freddie']],
 boost0:['Aiuta la donna rapita dall\'UFO',[]],boost1:['Batti Satana all\'Inferno',[]],boost2:['Segui il complotto del bagno',['merle']],boost3:['Mangia la fragola che ti offre',['kyle']],boost4:['Trova il bunker del Presidente',['bermudez']],boost5:['Supera il labirinto dei funghi',[]],boost6:['Prendi il farmaco nel laboratorio nascosto',[]],boost7:['Vinci la gara di tiro alle iguane',[]],boost8:['Gli steroidi in palestra',['nate','lucia']]};
/* auto: come riconoscerle. colore della vernice, descrizione */
const CARD={'standout-vehicle-025':['#e07a2c','Pick-up arancione da fuoristrada'],'standout-vehicle-069':['','Furgone del cantiere Apollo'],'standout-vehicle-082':['','Furgone dipinto Tropic Dawn'],'standout-vehicle-084':['','Furgone del ristorante di gamberi'],'standout-vehicle-027':['','Muscle car blindata con il nitro'],'standout-vehicle-040':['','Cabriolet di lusso blindata'],'standout-vehicle-048':['','Fuoristrada blindato con verricello'],'standout-vehicle-028':['','Muscle car scoperta e blindata'],'standout-vehicle-068':['#5fb4e6','Supercar azzurra con gomme antiforatura'],'standout-vehicle-056':['#5a3a86','Hot rod viola con le fiamme'],'standout-vehicle-010':['#2f7a5a','Lowrider verde e oro'],'standout-vehicle-233':['#3f6f86','Auto da corsa con grafiche laterali'],'standout-vehicle-116':['#37405e','Auto da drift blu scuro'],'standout-vehicle-140':['#c9a93a','SUV tutto dorato'],'standout-vehicle-249':['#d9cba6','Coupé anni Ottanta color crema'],'standout-vehicle-235':['#e0a92e','Supercar gialla e nera a nido d\'ape'],'standout-vehicle-130':['#6aa6e0','Supercar da gara azzurra e arancione'],'standout-vehicle-215':['#a78a8a','Supercar decorata a fiori']};

/* ---------- funzioni ---------- */
const metAt=id=>PEOPLE[id][3];
function met(id){const k=metAt(id);if(k[0]==='c')return chStarted(+k[1]);if(S.done[k])return true;const n=nextKey();if(n===k)return true;const [c,i]=k.split('.').map(Number),[a,b]=(n||'9.0').split('.').map(Number);return a>c||(a===c&&b>i)}
const pName=id=>PEOPLE[id][0];
const HUES=['#ff8a6b','#ffcf6b','#4fd1c0','#8fb8ff','#c9a6ff','#ff86b4','#b9de7c','#f4b48a'];
/* i colori girano in ordine: chi compare vicino non ha mai lo stesso */
const PORD=Object.keys(PEOPLE),hue=id=>HUES[(PORD.indexOf(id)*3+1)%8];
const face=(id,c='')=>{const f=S.foto[id];return`<span class="face ${c}" style="background-color:${hue(id)}${f?`;background-image:url(${f})`:''}">${f?'':`<svg viewBox="0 0 256 256" aria-hidden="true">${EMB[id]||ICO.persone}</svg>`}</span>`};
/* titolo che si capisce da solo; il nome del gioco resta nella scheda */
const mTitle=k=>STO[k]?STO[k][0]:mName(k);
const mWho=k=>STO[k]?STO[k][1]:[];
const pnrT=k=>PNRT[k]?'Prima '+PNRT[k]:'Prima di '+mName(k);
function iTitle(s){if(SID[s.id])return SID[s.id][0];if(s.code)return'Cassaforte: '+s.n;const g=s.g.split(' · ')[0];return g+' '+s.n}
const iWho=s=>SID[s.id]?SID[s.id][1]:[];
/* luoghi */
function locate(n){if(!MD||!n)return null;const q=norm(n),a=[...MD.hoods.map(h=>[h.n,h.x,h.y]),...MD.districts.map(d=>[d.n,d.x,d.y]),...MD.places];const f=a.find(p=>norm(p[0])===q)||a.filter(p=>p[0].length>4&&q.includes(norm(p[0]))).sort((x,y)=>y[0].length-x[0].length)[0];return f?{n:f[0],x:f[1],y:f[2]}:null}
function side8(x,y){const c=MD.districts.find(d=>d.n==='Vice City'),dx=x-c.x,dy=y-c.y,d=Math.hypot(dx,dy);if(d<45)return'';const a=Math.round(Math.atan2(dy,dx)/(Math.PI/4));return({0:'a est','1':'a sud-est','2':'a sud','3':'a sud-ovest','4':'a ovest','-4':'a ovest','-3':'a nord-ovest','-2':'a nord','-1':'a nord-est'})[a]+' di Vice City'}
function whereIs(x,y){const h=MD.hoods.reduce((b,h)=>{const d=Math.hypot(h.x-x,h.y-y);return d<b[0]?[d,h.n]:b},[1e9,'']),s=side8(x,y);return[(h[0]<9?'':'vicino a ')+h[1],s||(h[1]==='Vice City'?'':'dentro Vice City')].filter(Boolean).join(', ')}
/* ogni nome dentro un testo si può toccare */
let LKR=null;const LKM={};
function linkify(t,skip=''){if(!LKR){for(const id in PEOPLE){if(id==='jason'||id==='lucia')continue;[PEOPLE[id][0],...(PEOPLE[id][5]||[])].forEach(n=>LKM[n.toLowerCase()]=['who',id])}
  for(const g in GANGS)LKM[g.toLowerCase()]=['gang',g];for(const p in PLACES)LKM[p.toLowerCase()]=['where',p];
  /* i titoli inglesi delle missioni diventano il loro titolo italiano */
  for(const k in STO){const n=mName(k);if(n.includes(' '))LKM[n.toLowerCase()]=['mopen',k]}
  ITEMS.forEach(s=>{if(SID[s.id]&&s.n&&s.n.includes(' ')&&s.boost==null)LKM[s.n.toLowerCase()]=['iopen',s.id]});
  LKR=new RegExp('(?<![\\p{L}\\p{N}])('+Object.keys(LKM).sort((a,b)=>b.length-a.length).map(n=>n.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')(?![\\p{L}\\p{N}])','giu')}
 const seen={};let out='',i=0;t=String(t||'');for(const m of t.matchAll(LKR)){const h=LKM[m[0].toLowerCase()];if(!h||h[1]===skip||seen[h[1]]||m[0][0]!==m[0][0].toUpperCase()||(h[0]==='who'&&!met(h[1])))continue;seen[h[1]]=1;if(h[0]==='mopen'||h[0]==='iopen'){const mi=h[0]==='mopen',tt='«'+(mi?mTitle(h[1]):iTitle(IT[h[1]]))+'»',ok=mi?S.done[h[1]]||h[1]===nextKey():!veiled(IT[h[1]]);out+=esc(t.slice(i,m.index))+(ok?`<button class="lk" data-a="${h[0]}" data-${mi?'k':'id'}="${h[1]}">${esc(tt)}</button>`:esc(tt));i=m.index+m[0].length;continue}out+=esc(t.slice(i,m.index))+`<button class="lk" data-a="${h[0]}" data-id="${esc(h[1])}">${esc(m[0])}</button>`;i=m.index+m[0].length}
 return out+esc(t.slice(i))}
