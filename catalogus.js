/* TM1-animaties — catalogus van alle delen, hoofdstukken en voorbeelden uit het handboek.
   Dit is de enige plaats die je aanpast als er een pagina bijkomt:
     - zet status op 'klaar' (zichtbaar en aanklikbaar op de overzichtspagina),
       'bezig' (zichtbaar, niet aanklikbaar) of laat 'gepland' staan;
     - het bestand staat in de map van het hoofdstuk, met de naam die TM1.pad() geeft
       (bv. h13-kinematica-puntmassa/vb13-1-kind-op-een-schommel.html),
       tenzij je bij het voorbeeld zelf een 'pad' opgeeft.
   soort: 'vb' = voorbeeld, 'op' = geïntegreerde opgave, 'tabel' = interactieve tabel (met eigen 'pad'),
   'wc' = werkcollege (extra oefening, met eigen 'pad'). */
window.TM1 = window.TM1 || {};

TM1.catalogus = [
  { deel: 'I', titel: 'Vectorrekening', hoofdstukken: [
    { nr: 1, titel: 'Vectoren, bewerkingen en vectorvergelijkingen', map: 'h01-vectoren', items: [
      { id: '1.1', titel: 'Eenheidsvector' },
      { id: '1.2', titel: 'Richtingscosinussen' },
      { id: '1.3', titel: 'Vector in twee assenstelsels' },
      { id: '1.4', titel: 'Vectorvergelijking oplossen' },
      { id: '1.5', titel: 'Vectorbewerkingen' },
      { id: '1.6', titel: 'Vectorproduct' },
      { id: '1.7', titel: 'Afgeleide vectorfunctie' }]},
    { nr: 2, titel: 'Vectoren voor meetkundige analyse', map: 'h02-meetkundige-analyse', items: [
      { id: '2.1', titel: 'Vlaggenmast', status: 'klaar' },
      { id: '2.2', titel: 'Mobiele robot', status: 'klaar' },
      { id: '2.3', titel: 'Reuzenrad', status: 'klaar' },
      { id: '2.4', titel: 'Rollend wiel', status: 'klaar' },
      { id: '2.5', titel: 'Sta-apparaat', status: 'klaar', opmerking: 'met vectorketting' },
      { id: '2.6', titel: 'Telescopische kraanwagen', status: 'klaar' },
      { id: '2.7', titel: 'Kruk-drijfstangmechanisme', status: 'klaar' },
      { id: '2.8', titel: 'Sta-apparaat', status: 'klaar', opmerking: 'met driehoeksmeetkunde' },
      { id: '2.9', titel: 'Telescopische kraanwagen', status: 'klaar' },
      { id: '2.10', titel: 'Kruk-drijfstangmechanisme', status: 'klaar' },
      { id: '2.11', titel: 'Kubus duwt tegen zware plaat', status: 'klaar' },
      { id: '2.12', titel: 'Van rotatie naar rotatie', status: 'klaar' }]}
  ]},
  { deel: 'II', titel: 'Statica van enkelvoudige lichamen', hoofdstukken: [
    { nr: 3, titel: 'Krachten', map: 'h03-krachten', items: [
      { id: '3.1', soort: 'tabel', titel: 'Contactkrachten: verbinding, verhinderde beweging en reacties', status: 'klaar',
        pad: 'h03-krachten/tabel3-1-contactkrachten.html', opmerking: 'interactieve versie van tabel 3.1' }] },
    { nr: 4, titel: 'Vrijmaken – vrijlichaamdiagram', map: 'h04-vrijlichaamdiagram', items: [
      { id: '4.1', titel: 'Lichaam in contact met vier lichamen' }]},
    { nr: 5, titel: 'Krachtenevenwicht', map: 'h05-krachtenevenwicht', items: [
      { id: '5.1', titel: 'Last aan twee kabels' },
      { id: '5.2', titel: 'Lichaam in contact met vier lichamen' },
      { id: '5.3', titel: 'Last op hellend vlak' }]},
    { nr: 6, titel: 'Momenten', map: 'h06-momenten', items: [
      { id: '6.1', titel: 'Equivalente krachtkoppels' },
      { id: '6.2', titel: 'Zwaartepunt driehoekige plaat' },
      { id: 'bij 6.5', soort: 'tabel', titel: 'Contactmomenten: verbinding, verhinderde rotatie en contactmoment (3D)', status: 'klaar',
        pad: 'h06-momenten/tabel-contactmomenten.html', opmerking: 'aanvulling op tabel 3.1 (nog niet in de cursus)' }]},
    { nr: 7, titel: 'Evenwicht van een lichaam', map: 'h07-evenwicht-lichaam', items: [
      { id: '7.1', titel: 'Drie onafhankelijke voorwaarden in 2D', status: 'klaar' },
      { id: '7.2', titel: 'Zes onafhankelijke voorwaarden in 3D', status: 'klaar' },
      { id: '7.3', titel: 'Last aan kraanhaak', pad: 'h07-evenwicht-lichaam/vb7-3-een-last-aan-een-kraanhaak.html', status: 'klaar' },
      { id: '7.4', titel: 'Ingeklemde balk', pad: 'h07-evenwicht-lichaam/vb7-4-een-ingeklemde-balk.html', status: 'klaar' },
      { id: '7.5', titel: 'Luifel met sneeuwlast', pad: 'h07-evenwicht-lichaam/vb7-5-een-luifel-met-sneeuwlast.html', status: 'klaar' },
      { id: '7.6', titel: 'Man op ladder', pad: 'h07-evenwicht-lichaam/vb7-6-een-man-staat-op-een-ladder.html', status: 'klaar' },
      { id: '7.7', titel: 'Blok op hellend vlak', pad: 'h07-evenwicht-lichaam/vb7-7-een-blok-ligt-op-een-hellend-vlak.html', status: 'klaar' },
      { id: '7.8', titel: 'Lamp aan muur', pad: 'h07-evenwicht-lichaam/vb7-8-lamp-vastgemaakt-aan-de-muur.html', status: 'klaar' }]}
  ]},
  { deel: 'III', titel: 'Statica samengestelde lichamen', hoofdstukken: [
    { nr: 8, titel: 'Samengesteld lichaam in statisch evenwicht', map: 'h08-samengesteld-lichaam', items: [
      { id: '8.1', titel: 'Stavenconstructie met kabel' },
      { id: '8.2', titel: 'Loods' },
      { id: '8.3', titel: 'Stavenconstructie met kabel' },
      { id: '8.4', titel: 'Loods' }]},
    { nr: 9, titel: 'Inwendige krachten en momenten', map: 'h09-inwendige-krachten', items: [
      { id: '9.1', titel: 'Doorgesneden balk' },
      { id: '9.2', titel: 'Driepuntsbuiging' },
      { id: '9.3', titel: 'Vierpuntsbuiging' }]},
    { nr: 10, titel: 'Stavenconstructies en vakwerken', map: 'h10-vakwerken', items: [
      { id: '10.1', titel: 'Stavenconstructie met kabel' },
      { id: '10.2', titel: 'Knoop met twee vakwerkstaven' },
      { id: '10.3', titel: 'Vlak vakwerk – isostatisch?' },
      { id: '10.4', titel: 'Vlak vakwerk' }]},
    { nr: 11, titel: 'Geïntegreerde opgaven bij het deel Statica', map: 'h11-opgaven-statica', items: [
      { id: '11.1', soort: 'op', titel: 'Antennemast' },
      { id: '11.2', soort: 'op', titel: 'Basculebrug' },
      { id: '11.3', soort: 'op', titel: 'Beladen trein op brug' }]}
  ]},
  { deel: 'IV', titel: 'Kinematica via tijdsafgeleiden', hoofdstukken: [
    { nr: 12, titel: 'Inleiding', map: 'h12-inleiding-kinematica', items: [] },
    { nr: 13, titel: 'Kinematica van een puntmassa', map: 'h13-kinematica-puntmassa', items: [
      { id: '13.1', titel: 'Kind op schommel', pad: 'h13-kinematica-puntmassa/vb13-1-kind-op-een-schommel.html', status: 'klaar' },
      { id: '13.2', titel: 'Vliegtuig landt met zijwind', pad: 'h13-kinematica-puntmassa/vb13-2-een-vliegtuig-landt-met-zijwind.html', status: 'klaar' },
      { id: '13.3', titel: 'Kind op schommel (versnelling)', status: 'klaar',
        pad: 'h13-kinematica-puntmassa/vb13-3-kind-op-een-schommel.html', opmerking: 'bouwt verder op Vb. 13.1' },
      { id: '13.4', titel: 'Versnellende auto', status: 'klaar' },
      { id: '13.5', titel: 'Katapult slingert kei weg', status: 'klaar' },
      { id: '13.6', titel: 'Eenparige cirkelbeweging', pad: 'h13-kinematica-puntmassa/vb13-6-cirkelbeweging-met-constante-grootte-van-de-snelheid.html', status: 'klaar' },
      { id: '13.7', titel: 'Rechtlijnige beweging', pad: 'h13-kinematica-puntmassa/vb13-7-een-rechtlijnige-beweging.html', status: 'klaar' },
      { id: '13.8', titel: 'Slingerbeweging', pad: 'h13-kinematica-puntmassa/vb13-8-een-slingerbeweging.html', status: 'klaar' },
      { id: '13.9', titel: 'Plooiladder', status: 'klaar' }]},
    { nr: 14, titel: 'Kinematica van een lichaam', map: 'h14-kinematica-lichaam', items: [
      { id: '14.1', titel: 'Reuzenrad: translerende gondel', pad: 'h14-kinematica-lichaam/vb14-1-reuzenrad-translatie-van-de-gondel.html', status: 'klaar' },
      { id: '14.2', titel: 'Helikopterrotor', pad: 'h14-kinematica-lichaam/vb14-2-rotor-van-een-helikopter.html', status: 'klaar' },
      { id: '14.3', titel: 'Wasmachine', status: 'klaar' },
      { id: '14.4', titel: 'Ronddraaiende cilinder', status: 'klaar' }]},
    { nr: 15, titel: 'Meetkundige analyses voor snelheden', map: 'h15-snelheden-meetkundig', items: [
      { id: '15.1', titel: 'Vlaggenmast', status: 'klaar' },
      { id: '15.2', titel: 'Mobiele robot', status: 'klaar' },
      { id: '15.3', titel: 'Reuzenrad', status: 'klaar' },
      { id: '15.4', titel: 'Rollend wiel', status: 'klaar' },
      { id: '15.5', titel: 'Telescopische kraanwagen', status: 'klaar', opmerking: 'met vectoriële ketting' },
      { id: '15.6', titel: 'Telescopische kraanwagen', status: 'klaar', opmerking: 'met driehoeksmeetkunde' },
      { id: '15.7', titel: 'Plooiladder', status: 'klaar' },
      { id: '15.8', titel: 'Kubus duwt tegen zware plaat', status: 'klaar' },
      { id: '15.9', titel: 'Van rotatie naar rotatie', status: 'klaar' },
      { id: '15.10', titel: 'Windturbine', status: 'klaar' }]}
  ]},
  { deel: 'V', titel: 'Kinematica via bewegende assenstelsels', hoofdstukken: [
    { nr: 16, titel: 'Inleiding', map: 'h16-inleiding-bewegende-assen', items: [] },
    { nr: 17, titel: 'Kinematica in verschillende assenstelsels', map: 'h17-bewegende-assenstelsels', items: [
      { id: '17.1', titel: 'Telescopische kraanwagen' },
      { id: '17.2', titel: 'Rolbeweging' },
      { id: '17.3', titel: 'Kubus duwt tegen zware plaat' },
      { id: '17.4', titel: 'Kruk-drijfstangmechanisme' },
      { id: '17.5', titel: 'Treinwiel rolt over spoor' }]},
    { nr: 18, titel: 'Geïntegreerde opgaven bij het deel Kinematica', map: 'h18-opgaven-kinematica', items: [
      { id: '18.1', soort: 'op', titel: 'Windturbine' },
      { id: '18.2', soort: 'op', titel: 'Gazonsproeier' },
      { id: '18.3', soort: 'op', titel: 'Vrijworp bij basketbal' }]}
  ]},
  { deel: 'VI', titel: 'Dynamica van enkelvoudige lichamen', hoofdstukken: [
    { nr: 19, titel: 'Dynamica van een puntmassa', map: 'h19-dynamica-puntmassa', items: [
      { id: '19.1', titel: 'Slinger met kegelbeweging', status: 'klaar' },
      { id: '19.2', titel: 'Blok op versnellend platform', status: 'klaar' },
      { id: '19.3', titel: 'Container aan loopkat', status: 'klaar' },
      { id: '19.4', titel: 'Massa aan ronddraaiende veer', status: 'klaar' },
      { id: '19.5', titel: 'Massa rondgeslingerd in verticaal vlak', status: 'klaar' },
      { id: '19.6', titel: 'Tweede postulaat als differentiaalvergelijking', status: 'klaar' },
      { id: '19.7', titel: 'Dalende bobslee', status: 'klaar', opmerking: 'uit les groep B' },
      { id: '19.8', titel: 'Massa in geleiding met veer', status: 'klaar', opmerking: 'uit les groep B' },
      { id: '19.9', titel: 'Pakje glijdt van transportband', status: 'klaar', opmerking: 'uit les groep B' }]},
    { nr: 20, titel: 'Dynamica van star lichaam in vlakke beweging', map: 'h20-dynamica-star-lichaam', items: [
      { id: '20.1', titel: 'Traagheidsmoment halter', status: 'klaar' },
      { id: '20.2', titel: 'Traagheidsmoment dunne staaf', pad: 'h20-dynamica-star-lichaam/vb20-2-traagheidsmoment-van-dunne-staaf.html', status: 'klaar' },
      { id: '20.3', titel: 'Roterend lichaam uit twee massa’s (video)' },
      { id: '20.4', titel: 'Aangedreven vliegwiel', pad: 'h20-dynamica-star-lichaam/vb20-4-aandrijving-van-vliegwiel.html', status: 'klaar' },
      { id: '20.5', titel: 'Scharnierende staaf', status: 'klaar' },
      { id: '20.6', titel: 'Cilinder op helling', status: 'klaar' },
      { id: '20.7', titel: 'Traagheidsmoment halter – bis', status: 'klaar', opmerking: 'uit les groep B' },
      { id: '20.8', titel: 'Hoekversnelling halter', pad: 'h20-dynamica-star-lichaam/vb20-8-hoekversnelling-van-halter.html', status: 'klaar', opmerking: 'uit les groep B' },
      { id: '20.9', titel: 'Kantelende wagon', pad: 'h20-dynamica-star-lichaam/vb20-9-kantelende-wagon-in-de-wind.html', status: 'klaar', opmerking: 'uit les groep B' },
      { id: '20.10', titel: 'Wegglijdende ladder', status: 'klaar', opmerking: 'uit les groep B' },
      { id: '20.11', titel: 'Aangedreven fietswiel', status: 'klaar', opmerking: 'uit les groep B' },
      { id: '20.12', titel: 'Remmende windturbine', status: 'klaar', opmerking: 'uit les groep B' },
      { id: '20.13', titel: 'Wasmachine', status: 'klaar', opmerking: 'uit les groep B' },
      { id: 'wc20', soort: 'wc', titel: 'Kast in een remmende pick-up', pad: 'h20-dynamica-star-lichaam/wc20-kast-in-remmende-pickup.html', status: 'klaar', opmerking: 'kinematica + dynamica, examenvraag januari 2022' },
      { id: 'wc20b', soort: 'wc', titel: 'Stofzuiger in de kelder', pad: 'h20-dynamica-star-lichaam/wc20-stofzuiger.html', status: 'klaar', opmerking: 'translatie met wrijving en zuigkracht, examenvraag januari 2025' }]},
    { nr: 21, titel: 'Dynamica van star lichaam in vlakke beweging: Steiner', map: 'h21-steiner', items: [
      { id: '21.1', titel: 'Scharnierende staaf rond vaste as' }]}
  ]},
  { deel: 'VII', titel: 'Dynamica: energie en meerdere lichamen', hoofdstukken: [
    { nr: 22, titel: 'Bewegingsvergelijkingen samengestelde lichamen', map: 'h22-samengestelde-lichamen', items: [
      { id: '22.1', titel: 'Doos op versnellende slede' }]},
    { nr: 23, titel: 'Arbeid, energie en vermogen', map: 'h23-arbeid-energie', items: [
      { id: '23.1', titel: 'Puntmassa langs ruimtelijke kromme' },
      { id: '23.2', titel: 'Arbeid constante kracht' },
      { id: '23.3', titel: 'Arbeid constant motorkoppel' },
      { id: '23.4', titel: 'Veer uitrekken' },
      { id: '23.5', titel: 'Veer uitrekken met potentiaalfunctie' },
      { id: '23.6', titel: 'Puntmassa schuift langs helling' },
      { id: '23.7', titel: 'Vrije val puntmassa' },
      { id: '23.8', titel: 'Puntmassa aan veer' },
      { id: '23.9', titel: 'Puntmassa hangt aan veer' },
      { id: '23.10', titel: 'Twee puntmassa’s met veer' },
      { id: '23.11', titel: 'Schijf aangedreven door motor' },
      { id: '23.12', titel: 'Scharnierende staaf' },
      { id: '23.13', titel: 'Cilinder rolt helling af' }]},
    { nr: 24, titel: 'Samenvatting en richtlijnen voor dynamicaproblemen', map: 'h24-samenvatting-dynamica', items: [] },
    { nr: 25, titel: 'Geïntegreerde opgaven bij het deel Dynamica', map: 'h25-opgaven-dynamica', items: [
      { id: '25.1', soort: 'op', titel: 'Auto versnelt op helling' },
      { id: '25.2', soort: 'op', titel: 'Kind op schommel' }]}
  ]},
  { deel: 'VIII', titel: 'Virtuele arbeid', hoofdstukken: [
    { nr: 26, titel: 'Virtuele arbeid', map: 'h26-virtuele-arbeid', items: [
      { id: '26.1', titel: 'Telescopische kraanwagen' },
      { id: '26.2', titel: 'Takel' },
      { id: '26.3', titel: 'Balk op twee steunpunten' },
      { id: '26.4', titel: 'Balk opgehangen aan wand' },
      { id: '26.5', titel: 'Vierstangenmechanisme' },
      { id: '26.6', titel: 'Enkele slinger' },
      { id: '26.7', titel: 'Dubbele slinger' },
      { id: '26.8', titel: 'Schaarmechanisme' }]},
    { nr: 27, titel: 'Geïntegreerde opgaven bij het deel Virtuele arbeid', map: 'h27-opgaven-virtuele-arbeid', items: [
      { id: '27.1', soort: 'op', titel: 'Ophaalbrug' },
      { id: '27.2', soort: 'op', titel: 'Fietser rijdt helling op' }]}
  ]}
];

/* Oefenzittingen: oefeningen uit de oefeningenbundel bij het vak. Zelfde opbouw als de catalogus van het handboek;
   voorlopig tonen deze pagina's enkel de opgave en de animatie (pad). De versies met stappenplan, tips en controle van
   het antwoord blijven bewaard voor later (padMetTips), maar staan niet in het overzicht. */
TM1.oefenzittingen = [
  { deel: '', titel: 'Oefeningenbundel', hoofdstukken: [
    { nr: 3, titel: 'Kinematica van een puntmassa', map: 'oefenzittingen', items: [
      { id: '3.3', soort: 'oef', titel: 'Pin in twee gleuven', status: 'klaar', pad: 'oefenzittingen/oef3-3-pin-in-twee-gleuven-animatie.html',
        padMetTips: 'oefenzittingen/oef3-3-pin-in-twee-gleuven.html' },
      { id: '3.5', soort: 'oef', titel: 'Pin in sinusvormige gleuf', status: 'klaar', pad: 'oefenzittingen/oef3-5-pin-in-een-sinusvormige-gleuf-animatie.html',
        padMetTips: 'oefenzittingen/oef3-5-pin-in-een-sinusvormige-gleuf.html' },
      { id: '3.7', soort: 'oef', titel: 'Pin op draaiende stang in schuine sleuf', status: 'klaar', pad: 'oefenzittingen/oef3-7-pin-op-een-draaiende-stang-in-een-schuine-sleuf-animatie.html' },
      { id: '3.10', soort: 'oef', titel: 'Tomaat op kruin van joggende professor', status: 'klaar', pad: 'oefenzittingen/oef3-10-een-tomaat-op-de-kruin-van-een-joggende-professor-animatie.html' }]}
  ]}
];

/* Uitbreidingen: uitgebreidere versies van voorbeelden, bewaard voor later. Ze staan (nog) niet in het overzicht.
   - 19.7 met deel 2 (de bob in een horizontale bocht, hoog op de ijswand): de hoek β van de wand en de vertraging a_t
     in functie van v. Uit het overzicht gehaald omdat de bob in de bocht door het vertragen zakt, wat de vraagstelling
     (constante hoogte) en de aanname over de wrijving minder zuiver maakt. */
TM1.uitbreidingen = [
  { id: '19.7', titel: 'Een bobslee daalt en neemt een bocht', pad: 'uitbreidingen/vb19-7-een-bobslee-daalt-en-neemt-een-bocht.html' }
];

/** Maakt van een titel een bestandsnaamdeel: kleine letters, zonder accenten of leestekens. */
TM1.slug = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
  .replace(/[’']/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** Pad van een pagina, relatief t.o.v. de hoofdmap. */
TM1.pad = (hfst, item) => item.pad ||
  `${hfst.map}/${item.soort || 'vb'}${item.id.replace('.', '-')}-${TM1.slug(item.titel)}.html`;
