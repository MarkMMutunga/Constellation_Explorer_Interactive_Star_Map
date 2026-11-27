// Wrapped so the REAL error is reported (browsers sanitize uncaught file:// errors)
try {

const canvas=document.getElementById("sky");
const ctx=canvas.getContext("2d");
const panel=document.getElementById("info-panel");
const closeBtn=document.getElementById("close-btn");
const searchInput=document.getElementById("search");
const autocompleteList=document.getElementById("autocomplete-list");
const sortSelect=document.getElementById("sort-select");
const hemiSelect=document.getElementById("hemi-select");
const randomBtn=document.getElementById("random-btn");
const resetBtn=document.getElementById("reset-btn");
const homeBtn=document.getElementById("home-btn");
const favoritesBtn=document.getElementById("favorites-btn");
const tourBtn=document.getElementById("tour-btn");
const screenshotBtn=document.getElementById("screenshot-btn");
const countLabel=document.getElementById("count-label");
const cotdName=document.getElementById("cotd-name");
const cotdHint=document.getElementById("cotd-hint");
const zoomInBtn=document.getElementById("zoom-in");
const zoomOutBtn=document.getElementById("zoom-out");
const zoomSlider=document.getElementById("zoom-slider");
const zoomLevel=document.getElementById("zoom-level");
const favBtn=document.getElementById("fav-btn");
const tabFactsBtn=document.getElementById("tab-facts");
const tabMythBtn=document.getElementById("tab-myth");
const tabStarsBtn=document.getElementById("tab-stars");
const tabStatsBtn=document.getElementById("tab-stats");
const tabContentFacts=document.getElementById("tab-content-facts");
const tabContentMyth=document.getElementById("tab-content-myth");
const tabContentStars=document.getElementById("tab-content-stars");
const tabContentStats=document.getElementById("tab-content-stats");
const shortcutsModal=document.getElementById("shortcuts-modal");
const closeShortcutsBtn=document.getElementById("close-shortcuts");
const shareBtn=document.getElementById("share-btn");
const wikiLink=document.getElementById("wiki-link");
const tourBar=document.getElementById("tour-bar");
const tourPrev=document.getElementById("tour-prev");
const tourNext=document.getElementById("tour-next");
const tourStop=document.getElementById("tour-stop");
const tourStatus=document.getElementById("tour-status");
const tooltip=document.getElementById("tooltip");
const detailOverlay=document.getElementById("detail-overlay");
const detailCanvas=document.getElementById("detail-canvas");
const detailCtx=detailCanvas.getContext("2d");
const detailClose=document.getElementById("detail-close");
const detailPrev=document.getElementById("detail-prev");
const detailNext=document.getElementById("detail-next");
const detailName=document.getElementById("detail-name");
const detailTitle=document.getElementById("detail-title");
const detailDesc=document.getElementById("detail-desc");
const detailSeasonBadge=document.getElementById("detail-season-badge");
const detailMyth=document.getElementById("detail-myth");
const detailStars=document.getElementById("detail-stars");
const settingsBtn=document.getElementById("settings-btn");
const settingsPanel=document.getElementById("settings-panel");
const settingGrid=document.getElementById("setting-grid");
const settingStarNames=document.getElementById("setting-star-names");
const settingDSO=document.getElementById("setting-dso");
const settingSeasonColors=document.getElementById("setting-season-colors");
const settingStarDensity=document.getElementById("setting-star-density");
const starDensityVal=document.getElementById("star-density-val");
const settingAnimSpeed=document.getElementById("setting-anim-speed");
const animSpeedVal=document.getElementById("anim-speed-val");
const settingTwinkle=document.getElementById("setting-twinkle");
const twinkleVal=document.getElementById("twinkle-val");
const settingsReset=document.getElementById("settings-reset");
const minimap=document.getElementById("minimap");
const miniCtx=minimap.getContext("2d");

const compareBtn=document.getElementById("compare-btn");
const compareOverlay=document.getElementById("compare-overlay");
const compareClose=document.getElementById("compare-close");
const compareCol1=document.getElementById("compare-col-1");
const compareCol2=document.getElementById("compare-col-2");
const compareSelect1=document.getElementById("compare-select-1");
const compareSelect2=document.getElementById("compare-select-2");

const DYK_FACTS=[
  "The Sun contains 99.86% of all mass in our solar system.",
  "A day on Venus is longer than a year on Venus.",
  "Neutron stars can spin 600 times per second.",
  "There are more stars in the universe than grains of sand on all Earth's beaches.",
  "The Milky Way is on a collision course with Andromeda — in about 4.5 billion years.",
  "Sirius, the brightest star, is only 8.6 light-years away.",
  "The light from the Sun takes about 8 minutes to reach Earth.",
  "Polaris, the North Star, is actually a triple star system.",
  "Orion's Betelgeuse is so large it would engulf Jupiter if placed at our Sun's position.",
  "The Andromeda Galaxy is the most distant object visible to the naked eye.",
  "Saturn's density is so low it would float in water.",
  "There are more possible chess games than atoms in the observable universe.",
  "A spoonful of neutron star material would weigh about 10 billion tons.",
  "The Crab Nebula is the remnant of a supernova recorded in 1054 AD.",
  "Uranus rotates on its side — likely due to a massive collision early in its history.",
  "The observable universe is about 93 billion light-years in diameter.",
  "Black holes can evaporate via Hawking radiation, but it takes trillions of years.",
  "Vega was the North Star around 12,000 BCE and will be again around 13,700 CE.",
  "The Orion Nebula is a stellar nursery where new stars are being born right now.",
  "Some stars are so dense that a teaspoon of their material would weigh billions of tons."
];

let dykIndex=0;
const dykText=document.getElementById("dyk-text");

function nextDYK(){
  dykText.style.opacity="0";
  setTimeout(()=>{
    dykIndex=(dykIndex+1)%DYK_FACTS.length;
    dykText.textContent=DYK_FACTS[dykIndex];
    dykText.style.opacity="1";
  },300);
}

// initial fact
dykText.textContent=DYK_FACTS[0];
setInterval(nextDYK,6000);

const DEFAULT_SETTINGS=Object.freeze({
  grid:false,
  starNames:true,
  showDSO:true,
  seasonColors:true,
  starDensity:200,
  animSpeed:0.025,
  twinkleIntensity:0.5
});

let settings={...DEFAULT_SETTINGS};

let detailActive=false;
let detailItem=null;
let detailAnimPhase=0;

let width,height;
let hovered=null,selected=null;
let visibleConstellations=[];
let twinklePhase=0;
let showFavoritesOnly=false;
let tourActive=false,tourIndex=0,tourTimer=null;
let offsetX=0,offsetY=0,scale=1;
let isDragging=false,dragStartX=0,dragStartY=0;
let animatingLines=false,animLineIndex=0,animProgress=0;
let touchStartDist=0,touchStartScale=1,touchStartOffsetX=0,touchStartOffsetY=0;
let entranceProgress=0;
let favorites=JSON.parse(localStorage.getItem("cf-favorites")||"[]");
let sortMode="default";

const SEASON_COLORS={Winter:"#6699ff",Spring:"#66cc88",Summer:"#ffcc44",Autumn:"#ff8844"};

// Star temperature colors (O B A F G K M)
const STAR_COLORS=["#9bb0ff","#aabfff","#cad7ff","#f8f7ff","#fff4ea","#ffd2a1","#ffb56c"];

function magToRadius(mag,isSel,isHover){
  // lower mag = brighter = bigger
  const base=Math.max(1.2,5-mag*0.7);
  return (isSel?base*1.4:isHover?base*1.2:base)*0.7;
}

const constellations=[
  {
    name:"Orion",season:"Winter",
    desc:"The Hunter — one of the most recognizable constellations, visible worldwide.",
    stars:[[0.50,0.35],[0.52,0.48],[0.56,0.58],[0.48,0.48],[0.54,0.48],[0.49,0.62],[0.46,0.72],[0.58,0.72],[0.44,0.30],[0.60,0.30]],
    lines:[[0,1],[1,2],[3,4],[4,5],[6,7],[1,3],[1,5],[8,0],[9,2]],
    facts:["Best seen in January","Contains the Orion Nebula","7 main stars","One of the oldest recognized constellations"],
    myth:"In Greek mythology, Orion was a giant huntsman whom Zeus placed among the stars. He boasted he could kill every animal on Earth, so Gaia sent a scorpion to stop him. Both were placed in the sky — Orion sets in the west just as Scorpius rises in the east, forever fleeing the scorpion.",
    starNames:["Betelgeuse","Bellatrix","Mintaka","Alnilam","Alnitak","Saiph","Rigel","Meissa","Hatsya","Tabit"],
    starMags:[0.42,1.64,2.23,1.69,1.74,2.09,0.13,3.33,2.76,4.01],
    starTemps:[1,5,0,0,0,2,0,5,0,4],
    wiki:"https://en.wikipedia.org/wiki/Orion_(constellation)",
    stats:{area:594,brightest:"Rigel",hemisphere:"Both",abbr:"Ori",genitive:"Orionis",meaning:"The Hunter"}
  },
  {
    name:"Ursa Major",season:"Spring",
    desc:"The Great Bear — contains the Big Dipper asterism.",
    stars:[[0.15,0.40],[0.22,0.42],[0.30,0.45],[0.38,0.40],[0.32,0.55],[0.20,0.60],[0.12,0.55]],
    lines:[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,0]],
    facts:["Best seen in April","Big Dipper is part of it","Points to Polaris (North Star)","Third largest constellation"],
    myth:"Callisto was a nymph turned into a bear by a jealous Hera. When her son Arcas nearly killed her while hunting, Zeus intervened and placed them both in the sky — Callisto as Ursa Major and Arcas as Ursa Minor.",
    starNames:["Dubhe","Merak","Phecda","Megrez","Alioth","Mizar","Alkaid"],
    starMags:[1.79,2.37,2.44,3.31,1.77,2.23,1.86],
    starTemps:[1,0,0,0,0,0,1],
    wiki:"https://en.wikipedia.org/wiki/Ursa_Major",
    stats:{area:1280,brightest:"Alioth",hemisphere:"Northern",abbr:"UMa",genitive:"Ursae Majoris",meaning:"The Great Bear"}
  },
  {
    name:"Cassiopeia",season:"Autumn",
    desc:"The Queen — a distinctive W or M shape in the northern sky.",
    stars:[[0.10,0.30],[0.20,0.50],[0.30,0.35],[0.40,0.55],[0.50,0.30]],
    lines:[[0,1],[1,2],[2,3],[3,4]],
    facts:["Best seen in November","W-shaped asterism","Opposite side of Polaris from Big Dipper","Contains several deep-sky objects"],
    myth:"Cassiopeia was a queen who boasted that she and her daughter Andromeda were more beautiful than the Nereids (sea nymphs). Poseidon sent a sea monster to punish her kingdom. She was placed in the sky as punishment, sometimes hanging upside down as she circles the pole.",
    starNames:["Caph","Schedar","Gamma Cas","Ruchbah","Segin"],
    starMags:[2.28,2.24,2.47,2.68,3.35],
    starTemps:[1,1,1,0,1],
    wiki:"https://en.wikipedia.org/wiki/Cassiopeia_(constellation)",
    stats:{area:598,brightest:"Schedar",hemisphere:"Northern",abbr:"Cas",genitive:"Cassiopeiae",meaning:"The Queen"}
  },
  {
    name:"Cygnus",season:"Summer",
    desc:"The Swan — also known as the Northern Cross, flying along the Milky Way.",
    stars:[[0.50,0.10],[0.48,0.30],[0.46,0.50],[0.44,0.70],[0.30,0.40],[0.60,0.45],[0.68,0.42]],
    lines:[[0,1],[1,2],[2,3],[1,4],[1,5],[5,6]],
    facts:["Best seen in September","Contains Deneb (bright star)","Northern Cross asterism","Deneb is one corner of the Summer Triangle"],
    myth:"Zeus disguised himself as a swan to seduce Leda, queen of Sparta. Their union produced Helen of Troy and the Dioscuri twins. The swan was placed in the sky to commemorate the event.",
    starNames:["Deneb","Sadr","Albireo","Gienah","Delta Cyg","Zeta Cyg","Iota Cyg"],
    starMags:[1.25,2.23,3.05,2.87,2.87,3.21,2.23],
    starTemps:[1,1,5,1,0,1,1],
    wiki:"https://en.wikipedia.org/wiki/Cygnus_(constellation)",
    stats:{area:804,brightest:"Deneb",hemisphere:"Northern",abbr:"Cyg",genitive:"Cygni",meaning:"The Swan"}
  },
  {
    name:"Leo",season:"Spring",
    desc:"The Lion — a spring zodiac constellation with a distinctive sickle shape.",
    stars:[[0.20,0.60],[0.25,0.45],[0.30,0.35],[0.36,0.40],[0.40,0.55],[0.50,0.60],[0.55,0.50],[0.60,0.65],[0.45,0.70]],
    lines:[[0,1],[1,2],[2,3],[3,4],[4,0],[4,5],[5,6],[6,7],[5,8],[8,4]],
    facts:["Best seen in April","Contains Regulus","Sickle-shaped asterism","Associated with the Nemean Lion in mythology"],
    myth:"Leo represents the Nemean Lion, a monstrous beast with impenetrable skin. Heracles was tasked with killing it as the first of his twelve labors. He strangled the lion to death and wore its skin as armor.",
    starNames:["Regulus","Denebola","Algieba","Zosma","Chertan","Ras Elased","Adhafera","Eta Leo","Mu Leo"],
    starMags:[1.35,2.14,2.01,2.56,3.33,2.98,3.44,3.52,3.88],
    starTemps:[1,0,1,0,0,1,1,0,0],
    wiki:"https://en.wikipedia.org/wiki/Leo_(constellation)",
    stats:{area:947,brightest:"Regulus",hemisphere:"Northern",abbr:"Leo",genitive:"Leonis",meaning:"The Lion"}
  },
  {
    name:"Taurus",season:"Winter",
    desc:"The Bull — a zodiac constellation with the bright star Aldebaran.",
    stars:[[0.40,0.55],[0.48,0.45],[0.55,0.50],[0.62,0.42],[0.68,0.55],[0.35,0.35],[0.65,0.30],[0.50,0.65]],
    lines:[[0,1],[1,2],[2,3],[3,4],[0,5],[0,6],[0,7]],
    facts:["Best seen in January","Contains Aldebaran","Associated with Pleiades star cluster","Holds the Crab Nebula (supernova remnant)"],
    myth:"Taurus represents Zeus in the form of a white bull. He transformed himself to abduct Europa, a Phoenician princess. He carried her across the sea to Crete, where she became the mother of King Minos.",
    starNames:["Aldebaran","Elnath","Alcyone","Tianguan","Ain","Prima Hyadum","Secunda Hyadum","Chamukuy"],
    starMags:[0.85,1.65,2.87,3.00,3.53,3.65,3.76,4.01],
    starTemps:[5,1,1,1,5,5,5,4],
    wiki:"https://en.wikipedia.org/wiki/Taurus_(constellation)",
    stats:{area:797,brightest:"Aldebaran",hemisphere:"Northern",abbr:"Tau",genitive:"Tauri",meaning:"The Bull"}
  },
  {
    name:"Scorpius",season:"Summer",
    desc:"The Scorpion — a zodiac constellation with a curved tail and bright red star Antares.",
    stars:[[0.15,0.35],[0.22,0.42],[0.30,0.50],[0.38,0.58],[0.46,0.60],[0.54,0.56],[0.58,0.48],[0.52,0.40],[0.60,0.66],[0.50,0.72]],
    lines:[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[4,8],[8,9]],
    facts:["Best seen in July","Contains Antares (red supergiant)","Curved tail resembling a scorpion","Opposite Orion in the sky"],
    myth:"Scorpius was sent by Gaia (or Artemis) to slay the boastful hunter Orion. Their eternal chase across the sky is why Scorpius rises as Orion sets. The star Antares, meaning 'rival of Mars', marks the scorpion's heart.",
    starNames:["Antares","Shaula","Sargas","Dschubba","Acrab","Lesath","Epsilon Sco","Mu Sco","Zeta Sco","Iota Sco"],
    starMags:[0.96,1.62,1.86,2.29,2.56,2.70,2.82,3.00,3.62,3.03],
    starTemps:[5,1,1,1,1,1,1,1,1,0],
    wiki:"https://en.wikipedia.org/wiki/Scorpius",
    stats:{area:497,brightest:"Antares",hemisphere:"Southern",abbr:"Sco",genitive:"Scorpii",meaning:"The Scorpion"}
  },
  {
    name:"Gemini",season:"Winter",
    desc:"The Twins — a zodiac constellation representing Castor and Pollux.",
    stars:[[0.15,0.40],[0.20,0.32],[0.25,0.45],[0.30,0.38],[0.35,0.50],[0.40,0.55],[0.18,0.60],[0.28,0.65]],
    lines:[[0,1],[1,2],[2,3],[3,4],[4,5],[0,6],[6,7],[2,7]],
    facts:["Best seen in February","Contains Castor and Pollux","Two brightest stars represent the twins","Associated with the myth of Castor and Pollux"],
    myth:"Castor and Pollux were twin brothers, though Pollux was immortal (son of Zeus) and Castor was not (son of King Tyndareus). When Castor died, Pollux shared his immortality with him. They were placed in the sky together as the Gemini twins.",
    starNames:["Pollux","Castor","Alhena","Wasat","Mebsuta","Tejat","Propus","Mu Gem"],
    starMags:[1.14,1.58,1.93,3.53,3.06,2.87,3.28,3.79],
    starTemps:[5,0,0,1,1,5,5,0],
    wiki:"https://en.wikipedia.org/wiki/Gemini_(constellation)",
    stats:{area:514,brightest:"Pollux",hemisphere:"Northern",abbr:"Gem",genitive:"Geminorum",meaning:"The Twins"}
  },
  {
    name:"Lyra",season:"Summer",
    desc:"The Lyre — a small constellation containing the bright star Vega.",
    stars:[[0.30,0.30],[0.45,0.35],[0.35,0.50],[0.48,0.55],[0.40,0.65]],
    lines:[[0,1],[1,2],[2,0],[2,3],[3,4],[4,2]],
    facts:["Best seen in August","Contains Vega (5th brightest star)","Represents the lyre of Orpheus","Vega was the North Star around 12,000 BCE"],
    myth:"Lyra represents the lyre of Orpheus, the legendary musician whose music could charm all living things and even stones. After his death, Zeus placed the lyre in the sky to honor his musical gift.",
    starNames:["Vega","Sheliak","Sulafat","Delta Lyr","Zeta Lyr"],
    starMags:[0.03,3.52,3.24,4.30,4.33],
    starTemps:[0,1,0,0,0],
    wiki:"https://en.wikipedia.org/wiki/Lyra",
    stats:{area:286,brightest:"Vega",hemisphere:"Northern",abbr:"Lyr",genitive:"Lyrae",meaning:"The Lyre"}
  },
  {
    name:"Pegasus",season:"Autumn",
    desc:"The Winged Horse — a large autumn constellation marked by the Great Square.",
    stars:[[0.10,0.35],[0.20,0.45],[0.30,0.35],[0.40,0.45],[0.50,0.55],[0.60,0.65]],
    lines:[[0,1],[1,2],[2,3],[3,0],[3,4],[4,5]],
    facts:["Best seen in October","Great Square of Pegasus asterism","Represents the winged horse from mythology","Contains the Andromeda Galaxy nearby"],
    myth:"Pegasus was the winged horse born from the blood of Medusa when Perseus beheaded her. He carried thunderbolts for Zeus and helped the hero Bellerophon defeat the Chimera. He was placed in the sky as a symbol of poetic inspiration.",
    starNames:["Markab","Scheat","Algenib","Enif","Homam","Matar"],
    starMags:[2.49,2.42,2.83,2.39,2.69,2.93],
    starTemps:[1,5,1,1,1,1],
    wiki:"https://en.wikipedia.org/wiki/Pegasus_(constellation)",
    stats:{area:1121,brightest:"Enif",hemisphere:"Northern",abbr:"Peg",genitive:"Pegasi",meaning:"The Winged Horse"}
  },
  {
    name:"Andromeda",season:"Autumn",
    desc:"The Chained Princess — a large autumn constellation containing the Andromeda Galaxy.",
    stars:[[0.10,0.40],[0.20,0.35],[0.30,0.30],[0.40,0.25],[0.50,0.20],[0.35,0.50],[0.45,0.55],[0.55,0.50]],
    lines:[[0,1],[1,2],[2,3],[3,4],[1,5],[5,6],[6,7]],
    facts:["Best seen in November","Contains Andromeda Galaxy (M31)","Represents princess Andromeda","Largest constellation by area in Northern Hemisphere"],
    myth:"Andromeda was an Ethiopian princess chained to a rock as sacrifice to a sea monster. She was saved by Perseus, who killed the monster and married her. Both were placed in the sky along with her mother Cassiopeia and father Cepheus.",
    starNames:["Alpheratz","Mirach","Almach","Delta And","Mu And","Nu And","Xi And","Omicron And"],
    starMags:[2.06,2.05,2.10,3.27,3.87,4.53,4.88,4.62],
    starTemps:[0,5,5,1,0,0,1,0],
    wiki:"https://en.wikipedia.org/wiki/Andromeda_(constellation)",
    stats:{area:722,brightest:"Alpheratz",hemisphere:"Northern",abbr:"And",genitive:"Andromedae",meaning:"The Chained Princess"}
  },
  {
    name:"Perseus",season:"Autumn",
    desc:"The Hero — a northern constellation containing the famous Double Cluster.",
    stars:[[0.15,0.40],[0.22,0.35],[0.30,0.30],[0.38,0.25],[0.45,0.20],[0.25,0.55],[0.35,0.50],[0.40,0.60],[0.50,0.55]],
    lines:[[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[2,6]],
    facts:["Best seen in December","Contains the Double Cluster","Named after the hero Perseus","Radiant of the Perseid meteor shower"],
    myth:"Perseus was the hero who slew Medusa and rescued Andromeda. He was the son of Zeus and Danae. His constellation is often depicted holding Medusa's head, marked by the bright star Algol — representing the eye of the gorgon.",
    starNames:["Mirfak","Algol","Zeta Per","Epsilon Per","Gamma Per","Delta Per","Rho Per","Sigma Per","Mu Per"],
    starMags:[1.79,2.12,2.85,2.89,2.93,3.01,3.39,3.76,4.18],
    starTemps:[1,1,1,1,1,1,1,1,0],
    wiki:"https://en.wikipedia.org/wiki/Perseus_(constellation)",
    stats:{area:615,brightest:"Mirfak",hemisphere:"Northern",abbr:"Per",genitive:"Persei",meaning:"The Hero"}
  },
  {
    name:"Canis Major",season:"Winter",
    desc:"The Great Dog — home to Sirius, the brightest star in the night sky.",
    stars:[[0.15,0.50],[0.25,0.45],[0.35,0.40],[0.45,0.35],[0.50,0.45],[0.55,0.55],[0.40,0.60],[0.30,0.65]],
    lines:[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[2,7]],
    facts:["Best seen in February","Contains Sirius (brightest star)","One of Orion's hunting dogs","Associated with the Egyptian goddess Isis"],
    myth:"Canis Major represents one of Orion's hunting dogs, following at his heels. The bright star Sirius was known as the 'Dog Star'. Its rising marked the flooding of the Nile for ancient Egyptians. The phrase 'dog days of summer' comes from Sirius's seasonal appearance.",
    starNames:["Sirius","Mirzam","Wezen","Adhara","Aludra","Furud","Muliphein","Theta CMa"],
    starMags:[-1.46,1.98,1.83,1.50,2.45,3.02,4.11,4.07],
    starTemps:[0,0,1,1,1,0,0,0],
    wiki:"https://en.wikipedia.org/wiki/Canis_Major",
    stats:{area:380,brightest:"Sirius",hemisphere:"Southern",abbr:"CMa",genitive:"Canis Majoris",meaning:"The Great Dog"}
  },
  {
    name:"Canis Minor",season:"Winter",
    desc:"The Little Dog — a small constellation with the bright star Procyon.",
    stars:[[0.20,0.40],[0.35,0.45],[0.50,0.50],[0.40,0.60]],
    lines:[[0,1],[1,2],[1,3]],
    facts:["Best seen in March","Contains Procyon","Second of Orion's hunting dogs","Procyon forms the Winter Triangle"],
    myth:"Canis Minor is the smaller of Orion's two hunting dogs. Its main star Procyon, meaning 'before the dog', rises just before Sirius (the Dog Star). Together with Sirius and Betelgeuse, it forms the Winter Triangle asterism.",
    starNames:["Procyon","Gomeisa","Gamma CMi","Epsilon CMi"],
    starMags:[0.34,2.89,4.33,4.68],
    starTemps:[1,1,1,0],
    wiki:"https://en.wikipedia.org/wiki/Canis_Minor",
    stats:{area:183,brightest:"Procyon",hemisphere:"Northern",abbr:"CMi",genitive:"Canis Minoris",meaning:"The Little Dog"}
  },
  {
    name:"Ursa Minor",season:"Summer",
    desc:"The Little Bear — contains Polaris, the current North Star.",
    stars:[[0.50,0.20],[0.45,0.35],[0.48,0.50],[0.52,0.55],[0.48,0.65],[0.40,0.70],[0.42,0.55]],
    lines:[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,2]],
    facts:["Best seen in June","Contains Polaris (North Star)","Smallest constellation by area","Part of the circumpolar constellations"],
    myth:"Ursa Minor represents Arcas, son of Callisto. When Callisto was turned into a bear, Arcas was placed beside her in the sky as the Little Bear. The constellation's brightest star, Polaris, has served as a navigation guide for centuries.",
    starNames:["Polaris","Yildun","Epsilon UMi","Zeta UMi","Kochab","Pherkad","Eta UMi"],
    starMags:[1.98,4.36,4.23,4.32,2.08,3.05,4.95],
    starTemps:[1,0,0,0,5,5,0],
    wiki:"https://en.wikipedia.org/wiki/Ursa_Minor",
    stats:{area:256,brightest:"Polaris",hemisphere:"Northern",abbr:"UMi",genitive:"Ursae Minoris",meaning:"The Little Bear"}
  },
  {
    name:"Cepheus",season:"Autumn",
    desc:"The King — a northern constellation representing the king of Ethiopia.",
    stars:[[0.50,0.15],[0.35,0.35],[0.60,0.30],[0.40,0.55],[0.65,0.50],[0.50,0.65]],
    lines:[[0,1],[0,2],[1,3],[2,4],[3,5],[4,5],[1,2]],
    facts:["Best seen in October","Contains the Garnet Star (Mu Cephei)","Represents King Cepheus","Adjacent to Cassiopeia and Andromeda"],
    myth:"Cepheus was the king of Ethiopia, husband of Cassiopeia and father of Andromeda. When Cassiopeia boasted about their beauty, Poseidon sent a sea monster. Cepheus was forced to sacrifice his daughter Andromeda, but she was rescued by Perseus.",
    starNames:["Alderamin","Alfirk","Zeta Cep","Iota Cep","Garnet Star","Theta Cep"],
    starMags:[2.45,3.23,3.35,3.52,4.08,4.22],
    starTemps:[0,1,1,1,5,0],
    wiki:"https://en.wikipedia.org/wiki/Cepheus",
    stats:{area:588,brightest:"Alderamin",hemisphere:"Northern",abbr:"Cep",genitive:"Cephei",meaning:"The King"}
  },
  {
    name:"Draco",season:"Summer",
    desc:"The Dragon — a large northern constellation winding between the Dippers.",
    stars:[[0.55,0.15],[0.60,0.25],[0.50,0.35],[0.45,0.45],[0.55,0.50],[0.65,0.55],[0.60,0.65],[0.50,0.70],[0.40,0.60],[0.35,0.50]],
    lines:[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9],[9,3]],
    facts:["Best seen in July","Contains Thuban (former pole star)","Winds between the Big and Little Dippers","Eighth largest constellation"],
    myth:"Draco represents Ladon, the dragon that guarded the golden apples of the Hesperides. Heracles killed Ladon as one of his twelve labors. Hera placed the dragon in the sky as a reward for its faithful service.",
    starNames:["Eltanin","Rastaban","Thuban","Edasich","Aldhibah","Grumium","Kuma","Giausar","Altais","Aldhibain"],
    starMags:[2.24,2.79,3.65,3.29,3.75,3.75,4.88,3.85,3.07,2.73],
    starTemps:[5,5,0,5,0,5,0,0,5,1],
    wiki:"https://en.wikipedia.org/wiki/Draco_(constellation)",
    stats:{area:1083,brightest:"Eltanin",hemisphere:"Northern",abbr:"Dra",genitive:"Draconis",meaning:"The Dragon"}
  },
  {
    name:"Aquila",season:"Summer",
    desc:"The Eagle — a summer constellation containing the bright star Altair.",
    stars:[[0.50,0.20],[0.45,0.40],[0.55,0.40],[0.40,0.55],[0.50,0.55],[0.60,0.55],[0.45,0.70],[0.55,0.70]],
    lines:[[0,1],[0,2],[1,3],[2,5],[3,4],[4,5],[3,6],[5,7],[6,7]],
    facts:["Best seen in August","Contains Altair (12th brightest star)","Part of the Summer Triangle","Represents the eagle of Zeus"],
    myth:"Aquila represents the eagle of Zeus, the bird that carried the thunderbolts of the king of the gods. The eagle was also sent to fetch the shepherd Ganymede to become cupbearer to the gods on Mount Olympus.",
    starNames:["Altair","Tarazed","Alshain","Delta Aql","Lambda Aql","Theta Aql","Zeta Aql","Eta Aql"],
    starMags:[0.77,2.72,3.71,3.36,3.43,3.24,3.68,4.02],
    starTemps:[0,5,5,0,1,1,0,0],
    wiki:"https://en.wikipedia.org/wiki/Aquila_(constellation)",
    stats:{area:652,brightest:"Altair",hemisphere:"Both",abbr:"Aql",genitive:"Aquilae",meaning:"The Eagle"}
  },
  {
    name:"Corona Borealis",season:"Summer",
    desc:"The Northern Crown — a small semicircle of stars representing Ariadne's crown.",
    stars:[[0.15,0.55],[0.25,0.40],[0.35,0.30],[0.45,0.28],[0.55,0.35],[0.60,0.50]],
    lines:[[0,1],[1,2],[2,3],[3,4],[4,5]],
    facts:["Best seen in July","Contains Alphecca (brightest star)","Represents Ariadne's crown","Adjacent to Boötes and Hercules"],
    myth:"Corona Borealis represents the crown given to Ariadne by Dionysus after she helped Theseus escape the Minotaur. When Ariadne died, Dionysus placed her crown in the sky to honor her memory.",
    starNames:["Alphecca","Nusakan","Gamma CrB","Delta CrB","Epsilon CrB","Iota CrB"],
    starMags:[2.23,3.66,3.84,4.14,4.14,4.98],
    starTemps:[0,0,0,0,0,0],
    wiki:"https://en.wikipedia.org/wiki/Corona_Borealis",
    stats:{area:179,brightest:"Alphecca",hemisphere:"Northern",abbr:"CrB",genitive:"Coronae Borealis",meaning:"The Northern Crown"}
  },
  {
    name:"Hercules",season:"Summer",
    desc:"The Strongman — a large northern constellation containing the Hercules Cluster.",
    stars:[[0.30,0.25],[0.40,0.30],[0.50,0.25],[0.55,0.35],[0.50,0.45],[0.40,0.50],[0.30,0.45],[0.35,0.60],[0.45,0.65],[0.55,0.60],[0.60,0.50],[0.20,0.40],[0.15,0.50]],
    lines:[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,0],[6,7],[7,8],[8,9],[9,10],[10,4],[0,11],[11,12]],
    facts:["Best seen in July","Contains the Hercules Cluster (M13)","Represents Heracles","Fifth largest constellation"],
    myth:"Hercules represents the Greek hero Heracles, known for his twelve labors. The constellation depicts him standing over the slain dragon Ladon, whom he killed to obtain the golden apples of the Hesperides.",
    starNames:["Kornephoros","Zeta Her","Pi Her","Eta Her","Epsilon Her","Delta Her","Alpha Her","Mu Her","Xi Her","Omicron Her","Sigma Her","Rasalgethi","Kajam"],
    starMags:[2.78,2.81,3.16,3.48,3.92,3.14,3.48,3.42,3.70,3.83,4.20,3.48,4.41],
    starTemps:[5,5,5,5,5,1,1,0,1,0,1,5,5],
    wiki:"https://en.wikipedia.org/wiki/Hercules_(constellation)",
    stats:{area:1225,brightest:"Kornephoros",hemisphere:"Northern",abbr:"Her",genitive:"Herculis",meaning:"The Strongman"}
  },
  {
    name:"Boötes",season:"Spring",
    desc:"The Herdsman — a kite-shaped constellation containing the bright star Arcturus.",
    stars:[[0.45,0.15],[0.35,0.35],[0.55,0.35],[0.30,0.55],[0.60,0.55],[0.40,0.70],[0.50,0.70]],
    lines:[[0,1],[0,2],[1,3],[2,4],[3,5],[4,6],[5,6],[1,2]],
    facts:["Best seen in June","Contains Arcturus (4th brightest star)","Kite-shaped asterism","Follow the arc to Arcturus from the Big Dipper"],
    myth:"Boötes represents Arcas, son of Callisto and Zeus. He was a skilled hunter and herdsman. The name means 'herdsman' or 'ploughman', referring to his role driving the oxen around the pole.",
    starNames:["Arcturus","Nekkar","Seginus","Izar","Muphrid","Delta Boo","Rho Boo"],
    starMags:[-0.05,3.49,3.03,2.37,2.68,3.47,3.58],
    starTemps:[5,5,0,5,1,5,5],
    wiki:"https://en.wikipedia.org/wiki/Bo%C3%B6tes",
    stats:{area:907,brightest:"Arcturus",hemisphere:"Northern",abbr:"Boo",genitive:"Boötis",meaning:"The Herdsman"}
  },
  {
    name:"Virgo",season:"Spring",
    desc:"The Maiden — a large zodiac constellation containing the Virgo Cluster.",
    stars:[[0.50,0.15],[0.45,0.30],[0.55,0.30],[0.40,0.45],[0.50,0.45],[0.60,0.45],[0.35,0.60],[0.45,0.65],[0.55,0.65],[0.65,0.60]],
    lines:[[0,1],[0,2],[1,3],[2,5],[3,4],[4,5],[3,6],[4,7],[5,8],[6,7],[7,8],[8,9]],
    facts:["Best seen in May","Contains Spica (15th brightest star)","Home to the Virgo Cluster","Second largest constellation"],
    myth:"Virgo represents Astraea, the goddess of justice and innocence. She was the last of the immortals to leave Earth during the Iron Age. Her constellation is associated with Demeter and Persephone.",
    starNames:["Spica","Porrima","Vindemiatrix","Zavijava","Heze","Auva","Syrma","Rijl al Awwal","Zaniah","Speed"],
    starMags:[0.97,2.74,2.85,3.59,3.38,3.88,4.07,4.07,3.89,4.39],
    starTemps:[1,1,5,1,0,5,1,1,0,0],
    wiki:"https://en.wikipedia.org/wiki/Virgo_(constellation)",
    stats:{area:1294,brightest:"Spica",hemisphere:"Both",abbr:"Vir",genitive:"Virginis",meaning:"The Maiden"}
  },
  {
    name:"Sagittarius",season:"Summer",
    desc:"The Archer — a zodiac constellation pointing toward the center of the Milky Way.",
    stars:[[0.40,0.40],[0.45,0.50],[0.50,0.55],[0.55,0.50],[0.60,0.40],[0.50,0.65],[0.35,0.55],[0.65,0.55]],
    lines:[[0,1],[1,2],[2,3],[3,4],[2,5],[1,6],[3,7],[6,7]],
    facts:["Best seen in August","Contains the Teapot asterism","Points toward galactic center","Contains several Messier objects"],
    myth:"Sagittarius represents Chiron the centaur, a wise teacher of heroes including Achilles and Jason. Unlike other centaurs, Chiron was known for his wisdom and kindness. He was accidentally wounded by a poisoned arrow and gave up his immortality to end his suffering.",
    starNames:["Kaus Australis","Nunki","Ascella","Kaus Media","Kaus Borealis","Alnasl","Arkab Prior","Arkab Posterior"],
    starMags:[1.79,2.05,2.60,2.72,2.82,2.98,3.96,4.43],
    starTemps:[1,1,1,5,5,5,1,5],
    wiki:"https://en.wikipedia.org/wiki/Sagittarius_(constellation)",
    stats:{area:867,brightest:"Kaus Australis",hemisphere:"Southern",abbr:"Sgr",genitive:"Sagittarii",meaning:"The Archer"}
  },
  {
    name:"Capricornus",season:"Autumn",
    desc:"The Sea Goat — a zodiac constellation with a triangular shape.",
    stars:[[0.15,0.55],[0.25,0.40],[0.40,0.30],[0.55,0.35],[0.60,0.50],[0.45,0.60],[0.30,0.55]],
    lines:[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,0]],
    facts:["Best seen in September","Smallest zodiac constellation","Represents the sea goat","Contains the globular cluster M30"],
    myth:"Capricornus represents Pan, the goat-legged god of nature. When the monster Typhon attacked, Pan dove into the Nile to escape. His upper half became a goat while his lower half became a fish, creating the sea goat.",
    starNames:["Deneb Algedi","Dabih","Algedi","Nashira","Zeta Cap","Theta Cap","Omega Cap"],
    starMags:[2.85,3.05,3.57,3.68,3.74,4.12,4.12],
    starTemps:[0,5,5,0,0,0,0],
    wiki:"https://en.wikipedia.org/wiki/Capricornus",
    stats:{area:414,brightest:"Deneb Algedi",hemisphere:"Southern",abbr:"Cap",genitive:"Capricorni",meaning:"The Sea Goat"}
  }
];

const deepSkyObjects=[
  {name:"Orion Nebula (M42)",type:"Nebula",x:0.52,y:0.62,desc:"A vast stellar nursery 1,344 light-years away, visible to the naked eye as a fuzzy star in Orion's sword.",facts:["Messier catalog #42","1,344 light-years from Earth","Visible to naked eye","Birthplace of new stars"],wiki:"https://en.wikipedia.org/wiki/Orion_Nebula"},
  {name:"Andromeda Galaxy (M31)",type:"Galaxy",x:0.25,y:0.20,desc:"The nearest spiral galaxy to the Milky Way, 2.5 million light-years away.",facts:["Messier catalog #31","2.5 million light-years away","Largest galaxy in Local Group","Will merge with Milky Way in ~4.5 billion years"],wiki:"https://en.wikipedia.org/wiki/Andromeda_Galaxy"},
  {name:"Pleiades (M45)",type:"Open Cluster",x:0.42,y:0.68,desc:"The Seven Sisters — a bright open star cluster in Taurus, dominated by hot blue stars.",facts:["Messier catalog #45","440 light-years away","Also known as Seven Sisters","Contains over 1,000 stars"],wiki:"https://en.wikipedia.org/wiki/Pleiades_(star_cluster)"},
  {name:"Hercules Cluster (M13)",type:"Globular Cluster",x:0.70,y:0.25,desc:"A massive globular cluster of several hundred thousand stars in the constellation Hercules.",facts:["Messier catalog #13","22,200 light-years away","Contains several hundred thousand stars","Visible with binoculars"],wiki:"https://en.wikipedia.org/wiki/Hercules_Cluster"},
  {name:"Ring Nebula (M57)",type:"Planetary Nebula",x:0.35,y:0.30,desc:"A ring-shaped planetary nebula in Lyra, the remnant of a dying sun-like star.",facts:["Messier catalog #57","2,300 light-years away","Ring-shaped shell of gas","Represents a dying star"],wiki:"https://en.wikipedia.org/wiki/Ring_Nebula"},
  {name:"Whirlpool Galaxy (M51)",type:"Galaxy",x:0.22,y:0.50,desc:"A grand-design spiral galaxy in Canes Venatici, interacting with a smaller companion.",facts:["Messier catalog #51","23 million light-years away","Interacting with companion galaxy NGC 5195","Classic example of a grand-design spiral"],wiki:"https://en.wikipedia.org/wiki/Whirlpool_Galaxy"},
  {name:"Double Cluster (NGC 869/884)",type:"Open Cluster",x:0.38,y:0.18,desc:"Two open star clusters side by side in Perseus, each containing hundreds of young stars.",facts:["NGC 869 and NGC 884","7,500 light-years away","Visible to naked eye","Both clusters are very young (~12.8 million years)"],wiki:"https://en.wikipedia.org/wiki/Double_Cluster"},
  {name:"Sirius A & B",type:"Binary Star",x:0.18,y:0.48,desc:"The brightest star in the night sky, with a faint white dwarf companion.",facts:["Alpha Canis Majoris","8.6 light-years away","Apparent magnitude -1.46","White dwarf companion discovered in 1862"],wiki:"https://en.wikipedia.org/wiki/Sirius"},
  {name:"Cat's Eye Nebula (NGC 6543)",type:"Planetary Nebula",x:0.52,y:0.12,desc:"A bright planetary nebula in Draco, one of the most complex known.",facts:["NGC 6543","3,300 light-years away","Complex structure with jets","Central star is a white dwarf"],wiki:"https://en.wikipedia.org/wiki/Cat%27s_Eye_Nebula"},
  {name:"Eagle Nebula (M16)",type:"Nebula",x:0.42,y:0.42,desc:"A young open cluster of stars surrounded by gas and dust, home to the Pillars of Creation.",facts:["Messier catalog #16","7,000 light-years away","Home to the Pillars of Creation","Star-forming region in Serpens"],wiki:"https://en.wikipedia.org/wiki/Eagle_Nebula"},
  {name:"Ring Nebula (M57) – Lyra",type:"Planetary Nebula",x:0.38,y:0.35,desc:"The first discovered planetary nebula, located between the southern stars of Lyra.",facts:["Messier catalog #57","2,300 light-years away","Discovered in 1779","Expanding shell of ionized gas"],wiki:"https://en.wikipedia.org/wiki/Ring_Nebula"},
  {name:"Hercules Cluster (M13) – Hercules",type:"Globular Cluster",x:0.42,y:0.30,desc:"A spectacular globular cluster containing several hundred thousand stars.",facts:["Messier catalog #13","22,200 light-years away","Visible with binoculars","Contains several hundred thousand stars"],wiki:"https://en.wikipedia.org/wiki/Hercules_Cluster"},
  {name:"Virgo Cluster (M87)",type:"Galaxy",x:0.50,y:0.40,desc:"A supergiant elliptical galaxy at the center of the Virgo Cluster.",facts:["Messier catalog #87","53 million light-years away","Contains a supermassive black hole","First black hole imaged (2019)"],wiki:"https://en.wikipedia.org/wiki/Messier_87"},
  {name:"Lagoon Nebula (M8)",type:"Nebula",x:0.48,y:0.48,desc:"A giant interstellar cloud in Sagittarius, a stellar nursery.",facts:["Messier catalog #8","4,000 light-years away","Visible to naked eye","Contains open cluster NGC 6530"],wiki:"https://en.wikipedia.org/wiki/Lagoon_Nebula"},
  {name:"Ring Nebula (M57) – Corona",type:"Planetary Nebula",x:0.42,y:0.35,desc:"A ring-shaped planetary nebula in Corona Borealis.",facts:["Messier catalog #57","2,300 light-years away","Expanding shell of ionized gas","Central star is a white dwarf"],wiki:"https://en.wikipedia.org/wiki/Ring_Nebula"},
  {name:"Dumbbell Nebula (M27)",type:"Planetary Nebula",x:0.35,y:0.60,desc:"The first discovered planetary nebula, in the constellation Vulpecula.",facts:["Messier catalog #27","1,360 light-years away","Discovered in 1764","Largest planetary nebula in apparent size"],wiki:"https://en.wikipedia.org/wiki/Dumbbell_Nebula"}
];

function getCOTD(){const day=Math.floor(Date.now()/86400000);return constellations[day%constellations.length]}
function isFavorited(n){return favorites.includes(n)}
function toggleFavorite(n){const i=favorites.indexOf(n);if(i>=0)favorites.splice(i,1);else favorites.push(n);localStorage.setItem("cf-favorites",JSON.stringify(favorites))}

function getSorted(){let r=[...constellations];if(sortMode==="name")r.sort((a,b)=>a.name.localeCompare(b.name));else if(sortMode==="season")r.sort((a,b)=>a.season.localeCompare(b.season)||a.name.localeCompare(b.name));else if(sortMode==="stars")r.sort((a,b)=>b.stars.length-a.stars.length);else if(sortMode==="area")r.sort((a,b)=>(b.stats.area||0)-(a.stats.area||0));return r}

function getFiltered(){
  let r=getSorted();
  const q=searchInput.value.trim().toLowerCase();
  if(q)r=r.filter(c=>c.name.toLowerCase().includes(q));
  if(showFavoritesOnly)r=r.filter(c=>isFavorited(c.name));
  const hemi=hemiSelect.value;
  if(hemi&&hemi!=="all")r=r.filter(c=>c.stats?.hemisphere===hemi);
  return r;
}

function resize(){const rect=canvas.parentElement.getBoundingClientRect();width=canvas.width=rect.width*devicePixelRatio;height=canvas.height=rect.height*devicePixelRatio;canvas.style.width=rect.width+"px";canvas.style.height=rect.height+"px";ctx.scale(devicePixelRatio,devicePixelRatio);draw();updateStatus()}

function updateStatus(){
  const el=document.getElementById("status-readout");
  if(!el)return;
  const cw=canvas.width/devicePixelRatio,ch=canvas.height/devicePixelRatio;
  el.textContent=`build 7 · canvas ${Math.round(cw)}×${Math.round(ch)} · ${visibleConstellations.length} constellations · ${deepSkyObjects.length} DSOs · zoom ${scale.toFixed(1)}×`;
}

function w2s(x,y){const w=canvas.width/devicePixelRatio,h=canvas.height/devicePixelRatio;return[x*w*scale+offsetX,y*h*scale+offsetY]}
function s2w(sx,sy){const w=canvas.width/devicePixelRatio,h=canvas.height/devicePixelRatio;return[(sx-offsetX)/(w*scale),(sy-offsetY)/(h*scale)]}
// Distribute constellations across a grid so they never overlap.
// Each keeps its own shape; only position and size change.
function layoutConstellations(){
  const COLS=5,ROWS=5;
  const REF_W=1000,REF_H=750;
  const cellW=REF_W/COLS,cellH=REF_H/ROWS;
  const PAD=0.16;

  const cells=[];
  for(let i=0;i<constellations.length;i++){
    const c=constellations[i];
    let mnX=1,mxX=0,mnY=1,mxY=0;
    c.stars.forEach(s=>{mnX=Math.min(mnX,s[0]);mxX=Math.max(mxX,s[0]);mnY=Math.min(mnY,s[1]);mxY=Math.max(mxY,s[1])});
    const bw=(mxX-mnX)*REF_W||1,bh=(mxY-mnY)*REF_H||1;
    const col=i%COLS,row=Math.floor(i/COLS);
    const availW=cellW*(1-2*PAD),availH=cellH*(1-2*PAD);
    const s=Math.min(availW/bw,availH/bh);
    const cellCx=(col+0.5)*cellW,cellCy=(row+0.5)*cellH;
    const cx=((mnX+mxX)/2)*REF_W,cy=((mnY+mxY)/2)*REF_H;
    const tx=cellCx-cx*s,ty=cellCy-cy*s;
    c._lp=c.stars.map(p=>[(p[0]*REF_W*s+tx)/REF_W,(p[1]*REF_H*s+ty)/REF_H]);
    cells.push({c,col,row});
  }
}

function getStarPos(c,i){const p=c._lp?c._lp[i]:c.stars[i];return w2s(p[0],p[1])}
function getDSOPos(o){return w2s(o.x,o.y)}

function drawGrid(w,h){
  if(!settings.grid)return;
  ctx.strokeStyle="rgba(80,80,160,0.12)";
  ctx.lineWidth=0.5;
  const step=1/6;
  for(let x=0;x<=1;x+=step){const[sx]=w2s(x,0);ctx.beginPath();ctx.moveTo(sx,0);ctx.lineTo(sx,h);ctx.stroke()}
  for(let y=0;y<=1;y+=step){const[,sy]=w2s(0,y);ctx.beginPath();ctx.moveTo(0,sy);ctx.lineTo(w,sy);ctx.stroke()}
  ctx.font="9px monospace";ctx.fillStyle="rgba(100,100,180,0.3)";ctx.textAlign="left";
  for(let x=step;x<1;x+=step){const[sx]=w2s(x,0);ctx.fillText(Math.round(x*24)+"h",sx+2,10)}
  for(let y=step;y<1;y+=step){const[,sy]=w2s(0,y);ctx.fillText(Math.round((1-y)*180-90)+"°",2,sy-2)}
}

function drawDSO(obj,isSel,isHover,w,h){
  const[x,y]=getDSOPos(obj);
  if(x<0||x>w||y<0||y>h)return;
  const r=isSel?7:isHover?6:4;
  ctx.save();
  ctx.translate(x,y);
  if(obj.type==="Galaxy"){
    ctx.beginPath();ctx.ellipse(0,0,r*1.5,r*0.6,Math.PI/4,0,Math.PI*2);ctx.fillStyle=isSel?"#ffdd88":"#ff9944";ctx.fill();
  }else if(obj.type==="Nebula"||obj.type==="Planetary Nebula"){
    ctx.beginPath();ctx.arc(0,0,r,0,Math.PI*2);ctx.fillStyle=isSel?"#ffdd88":"#ff9944";ctx.fill();
    if(obj.type==="Planetary Nebula"){ctx.beginPath();ctx.arc(0,0,r+2,0,Math.PI*2);ctx.strokeStyle=isSel?"#ffdd8866":"#ff994466";ctx.lineWidth=1;ctx.stroke()}
  }else if(obj.type.includes("Cluster")){
    for(let i=0;i<5;i++){const a=i/5*Math.PI*2;const d=i===0?0:r*0.7;ctx.beginPath();ctx.arc(Math.cos(a)*d,Math.sin(a)*d,1.5,0,Math.PI*2);ctx.fillStyle=isSel?"#ffdd88":"#ff9944";ctx.fill()}
  }else{
    ctx.beginPath();ctx.arc(0,0,r,0,Math.PI*2);ctx.fillStyle=isSel?"#ffdd88":"#ff9944";ctx.fill();
  }
  ctx.restore();
}

function draw(){
  const w=canvas.width/devicePixelRatio,h=canvas.height/devicePixelRatio;
  ctx.fillStyle="#070714";
  ctx.fillRect(0,0,w,h);

  // background stars
  for(let i=0;i<settings.starDensity;i++){
    const sx=(Math.sin(i*127.1)*43758.5453%1+1)%1;
    const sy=(Math.sin(i*311.7)*43758.5453%1+1)%1;
    const[px,py]=w2s(sx,sy);
    if(px<0||px>w||py<0||py>h)continue;
    const baseR=Math.abs(Math.sin(i))*1.1+0.6;
    const tw=0.5+0.5*Math.sin(twinklePhase+i*0.7);
    const r=baseR*(0.5+tw*0.6*settings.twinkleIntensity);
    ctx.beginPath();ctx.arc(px,py,r,0,Math.PI*2);
    ctx.fillStyle=`rgba(200,210,255,${0.35+tw*0.45*settings.twinkleIntensity})`;
    ctx.fill();
  }

  drawGrid(w,h);

  visibleConstellations.forEach(c=>{
    const isHover=c===hovered,isSel=c===selected;
    const seasonColor=settings.seasonColors?(SEASON_COLORS[c.season]||"#4a4a8a"):"#4a4a8a";
    const fade=entranceProgress<1?Math.max(0,Math.min(1,entranceProgress*visibleConstellations.indexOf(c)+entranceProgress)):1;

    if(isFavorited(c.name)){
      const cx=c._lp.reduce((s,p)=>s+w2s(p[0],p[1])[0],0)/c._lp.length;
      const cy=c._lp.reduce((s,p)=>s+w2s(p[0],p[1])[1],0)/c._lp.length;
      ctx.font="14px sans-serif";ctx.fillStyle=`rgba(255,221,136,${fade})`;ctx.textAlign="center";ctx.fillText("★",cx,cy-20);
    }

    ctx.strokeStyle=isSel?"#ffdd88":isHover?"#ffffff":seasonColor+"cc";
    ctx.lineWidth=isSel?3:1.8;
    ctx.globalAlpha=fade;

    c.lines.forEach(([a,b],li)=>{
      const[x1,y1]=getStarPos(c,a);
      const[x2,y2]=getStarPos(c,b);
      if(isSel&&animatingLines&&li>=animLineIndex){
        if(li>animLineIndex)return;
        const ix=x1+(x2-x1)*animProgress,iy=y1+(y2-y1)*animProgress;
        ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(ix,iy);ctx.stroke();
      }else{
        ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();
      }
    });

    const showNames=scale>=1.5&&settings.starNames;
    c.stars.forEach((_,i)=>{
      const[x,y]=getStarPos(c,i);
      if(!Number.isFinite(x)||!Number.isFinite(y))return;
      const tw=0.7+0.3*Math.sin(twinklePhase*2+i*1.5+c.name.length);
      const rawMag=(c.starMags&&Number.isFinite(c.starMags[i]))?c.starMags[i]:4;
      const mag=rawMag;
      let r=magToRadius(mag,isSel,isHover)*tw;
      if(!Number.isFinite(r)||r<=0)r=2;
      const ti=(c.starTemps&&Number.isFinite(c.starTemps[i]))?c.starTemps[i]:0;
      const color=STAR_COLORS[ti]||"#ffffff";

      // glow
      const grad=ctx.createRadialGradient(x,y,0,x,y,r*4);
      grad.addColorStop(0,isSel?"rgba(255,221,136,0.4)":color+"44");
      grad.addColorStop(1,"transparent");
      ctx.beginPath();ctx.arc(x,y,r*4,0,Math.PI*2);ctx.fillStyle=grad;ctx.fill();

      // core
      ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);
      ctx.fillStyle=isSel?"#ffdd88":isHover?"#ffffff":color;ctx.fill();

      if(showNames&&c.starNames&&c.starNames[i]){
        ctx.font="9px 'Segoe UI',sans-serif";
        ctx.fillStyle=isSel?"#ffdd8899":"#ccccff66";
        ctx.textAlign="left";
        ctx.fillText(c.starNames[i],x+6,y-3);
      }
    });

    ctx.globalAlpha=1;

    const cx=c._lp.reduce((s,p)=>s+w2s(p[0],p[1])[0],0)/c._lp.length;
    const cy=c._lp.reduce((s,p)=>s+w2s(p[0],p[1])[1],0)/c._lp.length;
    ctx.font=`${isSel?"600 ":""}13px 'Inter','Segoe UI',sans-serif`;
    ctx.fillStyle=isSel?"#ffdd88":isHover?"#ffffff":seasonColor;
    ctx.textAlign="center";
    ctx.fillText(c.name,cx,cy+22);
  });

  deepSkyObjects.forEach(obj=>{if(!settings.showDSO)return;if(obj===selected||obj===hovered)return;drawDSO(obj,false,false,w,h)});

  const activeDSO=settings.showDSO&&(selected&&selected.type?selected:hovered&&hovered.type?hovered:null);
  if(activeDSO)drawDSO(activeDSO,true,false,w,h);

  drawMinimap();
}

function hitTest(mx,my){
  // 1) stars always win — pick the nearest star within range
  let bestStar=null,bestStarDist=Infinity;
  for(const c of visibleConstellations){
    for(let j=0;j<c.stars.length;j++){
      const[sx,sy]=getStarPos(c,j);
      const d=Math.hypot(mx-sx,my-sy);
      if(d<15&&d<bestStarDist){bestStarDist=d;bestStar=c}
    }
  }
  if(bestStar)return bestStar;

  // 2) then lines — nearest segment within range
  let bestLine=null,bestLineDist=Infinity;
  for(const c of visibleConstellations){
    for(const[a,b]of c.lines){
      const[x1,y1]=getStarPos(c,a);
      const[x2,y2]=getStarPos(c,b);
      const d=distToSegment(mx,my,x1,y1,x2,y2);
      if(d<10&&d<bestLineDist){bestLineDist=d;bestLine=c}
    }
  }
  if(bestLine)return bestLine;

  // 3) finally deep sky objects
  for(const obj of deepSkyObjects){
    const[x,y]=getDSOPos(obj);
    if(Math.hypot(mx-x,my-y)<12)return obj;
  }
  return null;
}

function distToSegment(px,py,x1,y1,x2,y2){const dx=x2-x1,dy=y2-y1;const lenSq=dx*dx+dy*dy;let t=lenSq?((px-x1)*dx+(py-y1)*dy)/lenSq:0;t=Math.max(0,Math.min(1,t));return Math.hypot(px-(x1+t*dx),py-(y1+t*dy))}

function animateLines(){
  animatingLines=true;animLineIndex=0;animProgress=0;
  function step(){
    animProgress+=0.07;
    if(animProgress>=1){animProgress=1;animLineIndex++;if(animLineIndex>=(selected?.lines?.length||0)){animatingLines=false;return}animProgress=0}
    draw();requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

function showInfo(item){
  document.getElementById("c-name").textContent=item.name;
  document.getElementById("c-desc").textContent=item.desc;
  const metaEl=document.getElementById("c-meta");
  if(item.season){metaEl.innerHTML=`<span style="color:${SEASON_COLORS[item.season]}">${item.season} · ${item.stats?.hemisphere||""} sky</span>`}
  else if(item.type){metaEl.innerHTML=`<span style="color:#ff9944">${item.type}</span>`}
  else{metaEl.textContent=""}

  const favActive=isFavorited(item.name);
  favBtn.textContent=favActive?"★":"☆";favBtn.classList.toggle("favorited",favActive);

  const ul=document.getElementById("c-facts");ul.innerHTML="";
  item.facts.forEach(f=>{const li=document.createElement("li");li.textContent=f;ul.appendChild(li)});

  document.getElementById("c-myth").textContent=item.myth||"No mythology recorded.";

  const starsUl=document.getElementById("c-stars-list");starsUl.innerHTML="";
  if(item.starNames&&item.starMags){item.starNames.forEach((n,i)=>{const li=document.createElement("li");li.innerHTML=`${n} <span>mag ${item.starMags[i].toFixed(2)}</span>`;starsUl.appendChild(li)})}
  else{const li=document.createElement("li");li.textContent="No star data.";starsUl.appendChild(li)}

  // stats tab
  const statsDl=document.getElementById("c-stats");statsDl.innerHTML="";
  if(item.stats){
    const entries=[["Area",`${item.stats.area} sq°`],["Brightest",item.stats.brightest],["Hemisphere",item.stats.hemisphere],["Abbreviation",item.stats.abbr],["Genitive",item.stats.genitive],["Meaning",item.stats.meaning]];
    entries.forEach(([k,v])=>{const dt=document.createElement("dt");dt.textContent=k;const dd=document.createElement("dd");dd.textContent=v;statsDl.appendChild(dt);statsDl.appendChild(dd)});
  }else{const dt=document.createElement("dt");dt.textContent="Type";const dd=document.createElement("dd");dd.textContent=item.type||"Object";statsDl.appendChild(dt);statsDl.appendChild(dd)}

  wikiLink.href=item.wiki||"#";

  [tabFactsBtn,tabMythBtn,tabStarsBtn,tabStatsBtn].forEach(b=>b.classList.remove("active"));
  [tabContentFacts,tabContentMyth,tabContentStars,tabContentStats].forEach(t=>t.classList.add("hidden"));
  tabFactsBtn.classList.add("active");tabContentFacts.classList.remove("hidden");

  if(item.lines)animateLines();
  panel.classList.remove("hidden");
  requestAnimationFrame(()=>panel.classList.add("visible"));
}

function hideInfo(){panel.classList.remove("visible");setTimeout(()=>panel.classList.add("hidden"),300)}

function filterConstellations(){
  visibleConstellations=getFiltered();
  countLabel.textContent=`${visibleConstellations.length} constellation${visibleConstellations.length!==1?"s":""}${showFavoritesOnly?" (favorites)":""}`;
  hovered=null;
  if(selected&&!visibleConstellations.includes(selected)&&!deepSkyObjects.includes(selected)){selected=null;hideInfo()}
  draw();
  updateStatus();
}

function updateAutocomplete(){
  const q=searchInput.value.trim().toLowerCase();
  autocompleteList.innerHTML="";
  if(!q){autocompleteList.classList.remove("active");return}
  const matches=constellations.filter(c=>c.name.toLowerCase().includes(q));
  matches.forEach(c=>{const div=document.createElement("div");div.textContent=c.name;div.addEventListener("click",()=>{searchInput.value=c.name;autocompleteList.classList.remove("active");filterConstellations();selected=c;showInfo(c);draw()});autocompleteList.appendChild(div)});
  autocompleteList.classList.toggle("active",matches.length>0);
}

searchInput.addEventListener("input",()=>{filterConstellations();updateAutocomplete()});
document.addEventListener("click",e=>{if(!e.target.closest(".search-wrap"))autocompleteList.classList.remove("active")});

sortSelect.addEventListener("change",()=>{sortMode=sortSelect.value;filterConstellations()});
hemiSelect.addEventListener("change",filterConstellations);

canvas.addEventListener("mousedown",e=>{isDragging=true;dragStartX=e.clientX-offsetX;dragStartY=e.clientY-offsetY});
canvas.addEventListener("mousemove",e=>{
  if(isDragging){offsetX=e.clientX-dragStartX;offsetY=e.clientY-dragStartY;draw();return}
  const rect=canvas.getBoundingClientRect();
  hovered=hitTest(e.clientX-rect.left,e.clientY-rect.top);
  canvas.style.cursor=hovered?"pointer":"grab";
  // tooltip
  if(hovered){tooltip.textContent=hovered.name;tooltip.classList.remove("hidden");tooltip.style.left=e.clientX+12+"px";tooltip.style.top=e.clientY-28+"px"}
  else{tooltip.classList.add("hidden")}
  draw();
});
canvas.addEventListener("mouseup",e=>{
  if(isDragging){isDragging=false;const dx=Math.abs(e.clientX-(dragStartX+offsetX)),dy=Math.abs(e.clientY-(dragStartY+offsetY));if(dx<5&&dy<5){const rect=canvas.getBoundingClientRect();const hit=hitTest(e.clientX-rect.left,e.clientY-rect.top);selected=hit;if(hit)showInfo(hit);else hideInfo();draw()}}
});

canvas.addEventListener("wheel",e=>{
  e.preventDefault();const rect=canvas.getBoundingClientRect();const mx=e.clientX-rect.left,my=e.clientY-rect.top;
  const[wx,wy]=s2w(mx,my);const delta=e.deltaY>0?0.9:1.1;
  scale=Math.max(0.5,Math.min(4,scale*delta));
  const[nx,ny]=w2s(wx,wy);offsetX+=mx-nx;offsetY+=my-ny;
  zoomSlider.value=Math.round(scale*100);zoomLevel.textContent=scale.toFixed(1)+"×";
  draw();
},{passive:false});

canvas.addEventListener("touchstart",e=>{
  e.preventDefault();
  if(e.touches.length===2){touchStartDist=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);touchStartScale=scale;touchStartOffsetX=offsetX;touchStartOffsetY=offsetY}
  else if(e.touches.length===1){isDragging=true;dragStartX=e.touches[0].clientX-offsetX;dragStartY=e.touches[0].clientY-offsetY}
},{passive:false});

canvas.addEventListener("touchmove",e=>{
  e.preventDefault();
  if(e.touches.length===2){
    const dist=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);
    const midX=(e.touches[0].clientX+e.touches[1].clientX)/2,midY=(e.touches[0].clientY+e.touches[1].clientY)/2;
    scale=Math.max(0.5,Math.min(4,touchStartScale*(dist/touchStartDist)));
    const rect=canvas.getBoundingClientRect();const mx=midX-rect.left,my=midY-rect.top;
    const[wx,wy]=s2w(mx,my);const[nx,ny]=w2s(wx,wy);
    offsetX=touchStartOffsetX+(mx-nx);offsetY=touchStartOffsetY+(my-ny);
    zoomSlider.value=Math.round(scale*100);zoomLevel.textContent=scale.toFixed(1)+"×";
    draw();
  }else if(e.touches.length===1&&isDragging){offsetX=e.touches[0].clientX-dragStartX;offsetY=e.touches[0].clientY-dragStartY;draw()}
},{passive:false});

canvas.addEventListener("touchend",()=>{isDragging=false;tooltip.classList.add("hidden")});

closeBtn.addEventListener("click",()=>{selected=null;hideInfo();draw()});

randomBtn.addEventListener("click",()=>{
  const all=visibleConstellations.concat(deepSkyObjects.filter(o=>!visibleConstellations.includes(o)));
  if(!all.length)return;
  const pick=all[Math.floor(Math.random()*all.length)];selected=pick;showInfo(pick);draw();
});

favoritesBtn.addEventListener("click",()=>{showFavoritesOnly=!showFavoritesOnly;favoritesBtn.classList.toggle("active",showFavoritesOnly);filterConstellations()});

favBtn.addEventListener("click",()=>{
  if(!selected)return;
  toggleFavorite(selected.name);
  const fa=isFavorited(selected.name);favBtn.textContent=fa?"★":"☆";favBtn.classList.toggle("favorited",fa);draw();
});

resetBtn.addEventListener("click",()=>{
  offsetX=0;offsetY=0;scale=1;zoomSlider.value=100;zoomLevel.textContent="1.0×";
  selected=null;hideInfo();stopTour();draw();
});

homeBtn.addEventListener("click",()=>{
  offsetX=0;offsetY=0;scale=1;zoomSlider.value=100;zoomLevel.textContent="1.0×";
  selected=null;hovered=null;
  searchInput.value="";
  hemiSelect.value="all";
  sortSelect.value="default";sortMode="default";
  showFavoritesOnly=false;favoritesBtn.classList.remove("active");
  settings={...DEFAULT_SETTINGS};
  settingStarNames.checked=true;settingDSO.checked=true;settingSeasonColors.checked=true;
  settingStarDensity.value=200;starDensityVal.textContent="200";
  settingAnimSpeed.value=25;animSpeedVal.textContent="0.025";
  settingTwinkle.value=50;twinkleVal.textContent="0.5";
  hideInfo();stopTour();closeDetail();closeCompare();
  filterConstellations();draw();
});

function applyZoom(ns,cx,cy){
  scale=Math.max(0.5,Math.min(4,ns));
  const[wx,wy]=s2w(cx,cy);const[nx,ny]=w2s(wx,wy);offsetX+=cx-nx;offsetY+=cy-ny;
  zoomSlider.value=Math.round(scale*100);zoomLevel.textContent=scale.toFixed(1)+"×";draw();
}

zoomInBtn.addEventListener("click",()=>{const w=canvas.width/devicePixelRatio,h=canvas.height/devicePixelRatio;applyZoom(scale*1.3,w/2,h/2)});
zoomOutBtn.addEventListener("click",()=>{const w=canvas.width/devicePixelRatio,h=canvas.height/devicePixelRatio;applyZoom(scale*0.77,w/2,h/2)});
zoomSlider.addEventListener("input",()=>{const w=canvas.width/devicePixelRatio,h=canvas.height/devicePixelRatio;applyZoom(parseInt(zoomSlider.value)/100,w/2,h/2)});

// tabs
function setTab(active){[tabFactsBtn,tabMythBtn,tabStarsBtn,tabStatsBtn].forEach(b=>b.classList.remove("active"));active.classList.add("active");[tabContentFacts,tabContentMyth,tabContentStars,tabContentStats].forEach(t=>t.classList.add("hidden"))}
tabFactsBtn.addEventListener("click",()=>{setTab(tabFactsBtn);tabContentFacts.classList.remove("hidden")});
tabMythBtn.addEventListener("click",()=>{setTab(tabMythBtn);tabContentMyth.classList.remove("hidden")});
tabStarsBtn.addEventListener("click",()=>{setTab(tabStarsBtn);tabContentStars.classList.remove("hidden")});
tabStatsBtn.addEventListener("click",()=>{setTab(tabStatsBtn);tabContentStats.classList.remove("hidden")});

screenshotBtn.addEventListener("click",()=>{const link=document.createElement("a");link.download="constellation-map.png";link.href=canvas.toDataURL("image/png");link.click()});

shareBtn.addEventListener("click",()=>{
  if(!selected)return;
  const url=new URL(window.location);url.searchParams.set("c",selected.name);
  if(navigator.clipboard){navigator.clipboard.writeText(url.toString()).then(()=>{shareBtn.textContent="Copied!";setTimeout(()=>{shareBtn.textContent="Share"},1500)})}
  else{const input=document.createElement("input");input.value=url.toString();document.body.appendChild(input);input.select();document.execCommand("copy");document.body.removeChild(input);shareBtn.textContent="Copied!";setTimeout(()=>{shareBtn.textContent="Share"},1500)}
});

function startTour(){
  if(tourActive){stopTour();return}
  tourActive=true;tourIndex=0;tourBar.classList.remove("hidden");tourBtn.classList.add("active");showTourItem();
}

function showTourItem(){
  if(!visibleConstellations.length)return;
  const c=visibleConstellations[tourIndex%visibleConstellations.length];selected=c;showInfo(c);
  tourStatus.textContent=`${tourIndex+1} / ${visibleConstellations.length} — ${c.name}`;draw();
  tourTimer=setTimeout(()=>{if(!tourActive)return;tourIndex++;showTourItem()},5000);
}

function stopTour(){tourActive=false;clearTimeout(tourTimer);tourBar.classList.add("hidden");tourBtn.classList.remove("active")}
tourBtn.addEventListener("click",startTour);
tourStop.addEventListener("click",stopTour);
tourPrev.addEventListener("click",()=>{clearTimeout(tourTimer);tourIndex=(tourIndex-1+visibleConstellations.length)%visibleConstellations.length;showTourItem()});
tourNext.addEventListener("click",()=>{clearTimeout(tourTimer);tourIndex=(tourIndex+1)%visibleConstellations.length;showTourItem()});

function showShortcuts(){shortcutsModal.classList.remove("hidden")}
function hideShortcuts(){shortcutsModal.classList.add("hidden")}
closeShortcutsBtn.addEventListener("click",hideShortcuts);
shortcutsModal.addEventListener("click",e=>{if(e.target===shortcutsModal)hideShortcuts()});

document.addEventListener("keydown",e=>{
  const tag=e.target.tagName;
  if(tag==="INPUT"||tag==="TEXTAREA"){if(e.key==="Escape"){searchInput.blur()}return}

  // detail view owns the arrows while open
  if(detailActive){
    if(e.key==="ArrowRight"){e.preventDefault();detailNavigate(1);return}
    if(e.key==="ArrowLeft"){e.preventDefault();detailNavigate(-1);return}
  }

  switch(e.key){
    case"/":e.preventDefault();searchInput.focus();break;
    case"r":case"R":randomBtn.click();break;
    case"f":case"F":favoritesBtn.click();break;
    case"t":case"T":startTour();break;
    case"g":case"G":settings.grid=!settings.grid;settingGrid.checked=settings.grid;draw();break;
    case"d":case"D":if(detailActive)closeDetail();else if(selected)openDetail(selected);break;
    case"c":case"C":if(compareOverlay.classList.contains("visible"))closeCompare();else openCompare();break;
    case"s":case"S":screenshotBtn.click();break;
    case"+":case"=":zoomInBtn.click();break;
    case"-":case"_":zoomOutBtn.click();break;
    case"0":resetBtn.click();break;
    case"?":showShortcuts();break;
    case"Escape":
      if(detailActive){closeDetail();break}
      if(compareOverlay.classList.contains("visible")){closeCompare();break}
      hideShortcuts();stopTour();selected=null;hideInfo();tooltip.classList.add("hidden");draw();
      break;
    case"ArrowRight":if(visibleConstellations.length){const i=visibleConstellations.indexOf(selected);selected=visibleConstellations[(i+1)%visibleConstellations.length];showInfo(selected);draw()}break;
    case"ArrowLeft":if(visibleConstellations.length){const i=visibleConstellations.indexOf(selected);selected=visibleConstellations[(i-1+visibleConstellations.length)%visibleConstellations.length];showInfo(selected);draw()}break;
  }
});

// detail view
function openDetail(item){
  if(!item)return;
  detailActive=true;
  detailItem=item;
  detailOverlay.classList.remove("hidden");
  requestAnimationFrame(()=>detailOverlay.classList.add("visible"));
  renderDetailSidebar(item);
  resizeDetailCanvas();
  animateDetail();
}

function closeDetail(){
  detailActive=false;
  detailItem=null;
  detailOverlay.classList.remove("visible");
  setTimeout(()=>detailOverlay.classList.add("hidden"),300);
}

function renderDetailSidebar(item){
  const seasonColor=SEASON_COLORS[item.season]||"#888";
  detailName.textContent=item.name;
  detailTitle.textContent=item.name;
  detailDesc.textContent=item.desc;

  if(item.season){
    detailSeasonBadge.innerHTML=`<span style="background:${seasonColor}22;color:${seasonColor};padding:.2rem .6rem;border-radius:4px">${item.season} · ${item.stats?.hemisphere||"Both"} sky</span>`;
  }else{
    detailSeasonBadge.innerHTML=`<span style="background:#ff994422;color:#ff9944;padding:.2rem .6rem;border-radius:4px">${item.type||"Object"}</span>`;
  }

  detailMyth.textContent=item.myth||"No mythology recorded.";

  if(item.starNames&&item.starMags){
    detailStars.innerHTML="<h4>Main Stars</h4><ul>"+item.starNames.map((n,i)=>{
      const mag=item.starMags[i];
      const barWidth=Math.max(5,Math.min(100,(5-mag)*20));
      return `<li>${n}<span>mag ${mag.toFixed(2)}</span><div style="height:3px;background:${seasonColor}44;border-radius:2px;margin-top:2px"><div style="height:3px;width:${barWidth}%;background:${seasonColor};border-radius:2px"></div></div></li>`;
    }).join("")+"</ul>";
  }else{
    detailStars.innerHTML="<h4>Object Type</h4>"+item.type;
  }
}

function resizeDetailCanvas(){
  const wrap=detailCanvas.parentElement;
  const rect=wrap.getBoundingClientRect();
  detailCanvas.width=rect.width*devicePixelRatio;
  detailCanvas.height=rect.height*devicePixelRatio;
  detailCanvas.style.width=rect.width+"px";
  detailCanvas.style.height=rect.height+"px";
  detailCtx.scale(devicePixelRatio,devicePixelRatio);
}

function drawDetail(){
  if(!detailActive||!detailItem)return;
  const w=detailCanvas.width/devicePixelRatio;
  const h=detailCanvas.height/devicePixelRatio;
  const dctx=detailCtx;

  dctx.fillStyle="#070714";
  dctx.fillRect(0,0,w,h);

  // background stars
  for(let i=0;i<300;i++){
    const sx=(Math.sin(i*127.1)*43758.5453%1+1)%1;
    const sy=(Math.sin(i*311.7)*43758.5453%1+1)%1;
    const px=sx*w,py=sy*h;
    const baseR=Math.sin(i)*0.7+0.3;
    const tw=0.5+0.5*Math.sin(detailAnimPhase+i*0.7);
    const r=baseR*(0.4+tw*0.6);
    dctx.beginPath();dctx.arc(px,py,r,0,Math.PI*2);
    dctx.fillStyle=`rgba(180,180,255,${0.1+tw*0.3})`;
    dctx.fill();
  }

  const c=detailItem;
  const seasonColor=SEASON_COLORS[c.season]||"#4a4a8a";

  // fit constellation to canvas
  let mnX=1,mxX=0,mnY=1,mxY=0;
  if(c.stars){
    c.stars.forEach(s=>{mnX=Math.min(mnX,s[0]);mxX=Math.max(mxX,s[0]);mnY=Math.min(mnY,s[1]);mxY=Math.max(mxY,s[1])});
  }else{
    mnX=c.x-0.1;mxX=c.x+0.1;mnY=c.y-0.1;mxY=c.y+0.1;
  }

  const pad=80;
  const rangeX=mxX-mnX||0.1,rangeY=mxY-mnY||0.1;
  const fitScale=Math.min((w-pad*2)/rangeX,(h-pad*2)/rangeY);
  const cx=(mnX+mxX)/2,cy=(mnY+mxY)/2;
  const ds=c=>[w/2+(c.stars?c.stars[0][0]-cx:c.x-cx)*fitScale*0.8,h/2+(c.stars?c.stars[0][1]-cy:c.y-cy)*fitScale*0.8];

  function dpos(sx,sy){return[w/2+(sx-cx)*fitScale*0.8,h/2+(sy-cy)*fitScale*0.8]}

  if(c.lines){
    // lines
    dctx.strokeStyle="#ffdd88";
    dctx.lineWidth=2;
    c.lines.forEach(([a,b])=>{
      const[x1,y1]=dpos(c.stars[a][0],c.stars[a][1]);
      const[x2,y2]=dpos(c.stars[b][0],c.stars[b][1]);
      dctx.beginPath();dctx.moveTo(x1,y1);dctx.lineTo(x2,y2);dctx.stroke();
    });

    // stars
    c.stars.forEach((_,i)=>{
      const[x,y]=dpos(c.stars[i][0],c.stars[i][1]);
      const tw=0.7+0.3*Math.sin(detailAnimPhase*2+i*1.5+c.name.length);
      const mag=c.starMags?c.starMags[i]:2;
      const r=magToRadius(mag,false,false)*1.3*tw;
      const color=STAR_COLORS[c.starTemps?c.starTemps[i]:0];

      const grad=dctx.createRadialGradient(x,y,0,x,y,r*5);
      grad.addColorStop(0,"rgba(255,221,136,0.4)");
      grad.addColorStop(1,"transparent");
      dctx.beginPath();dctx.arc(x,y,r*5,0,Math.PI*2);dctx.fillStyle=grad;dctx.fill();

      dctx.beginPath();dctx.arc(x,y,r,0,Math.PI*2);
      dctx.fillStyle="#ffdd88";dctx.fill();

      // star name
      dctx.font="11px 'Segoe UI',sans-serif";
      dctx.fillStyle="#ffdd8899";
      dctx.textAlign="left";
      if(c.starNames&&c.starNames[i])dctx.fillText(c.starNames[i],x+8,y-4);
    });
  }else{
    // DSO
    const[x,y]=dpos(c.x,c.y);
    const r=12;
    dctx.beginPath();dctx.arc(x,y,r,0,Math.PI*2);
    dctx.fillStyle="#ff9944";dctx.fill();
    dctx.beginPath();dctx.arc(x,y,r+4,0,Math.PI*2);
    dctx.strokeStyle="#ff994466";dctx.lineWidth=2;dctx.stroke();
  }
}

function animateDetail(){
  if(!detailActive)return;
  detailAnimPhase+=0.025;
  drawDetail();
  requestAnimationFrame(animateDetail);
}

function detailNavigate(dir){
  if(!detailItem)return;
  const list=visibleConstellations.length?visibleConstellations:constellations;
  const idx=list.indexOf(detailItem);
  const next=list[(idx+dir+list.length)%list.length];
  if(next){
    detailItem=next;
    renderDetailSidebar(next);
    drawDetail();
  }
}

detailClose.addEventListener("click",closeDetail);
detailPrev.addEventListener("click",()=>detailNavigate(-1));
detailNext.addEventListener("click",()=>detailNavigate(1));

// double-click to open detail
canvas.addEventListener("dblclick",e=>{
  const rect=canvas.getBoundingClientRect();
  const hit=hitTest(e.clientX-rect.left,e.clientY-rect.top);
  if(hit){selected=hit;showInfo(hit);openDetail(hit)}
});

// keyboard: D to toggle detail
window.addEventListener("resize",()=>{if(detailActive)resizeDetailCanvas()});

function drawMinimap(){
  const mw=minimap.width,mh=minimap.height;
  const mctx=miniCtx;

  mctx.fillStyle="#0a0a2a";
  mctx.fillRect(0,0,mw,mh);

  // draw all constellations as tiny dots
  constellations.forEach(c=>{
    const seasonColor=settings.seasonColors?(SEASON_COLORS[c.season]||"#444"):"#444";
    c._lp.forEach(p=>{
      const px=p[0]*mw,py=p[1]*mh;
      mctx.beginPath();mctx.arc(px,py,0.8,0,Math.PI*2);
      mctx.fillStyle=seasonColor+"88";mctx.fill();
    });
  });

  // draw viewport rectangle
  const vw=mw/scale,vh=mh/scale;
  const vx=(mw-vw)/2 - offsetX/(canvas.width/devicePixelRatio)*mw;
  const vy=(mh-vh)/2 - offsetY/(canvas.height/devicePixelRatio)*mh;

  mctx.strokeStyle="#a0a0ff";
  mctx.lineWidth=1;
  mctx.strokeRect(vx,vy,vw,vh);

  mctx.fillStyle="rgba(160,160,255,0.08)";
  mctx.fillRect(vx,vy,vw,vh);
}

function minimapClick(e){
  const rect=minimap.getBoundingClientRect();
  const mx=(e.clientX-rect.left)/rect.width;
  const my=(e.clientY-rect.top)/rect.height;
  const w=canvas.width/devicePixelRatio,h=canvas.height/devicePixelRatio;
  offsetX=w/2-mx*w*scale;
  offsetY=h/2-my*h*scale;
  draw();
  drawMinimap();
}

minimap.addEventListener("click",minimapClick);

// compare mode
function openCompare(){
  compareOverlay.classList.remove("hidden");
  requestAnimationFrame(()=>compareOverlay.classList.add("visible"));
  populateCompareSelects();
  renderCompare(compareSelect1.value,compareSelect2.value);
}

function closeCompare(){
  compareOverlay.classList.remove("visible");
  setTimeout(()=>compareOverlay.classList.add("hidden"),300);
}

function populateCompareSelects(){
  const options=constellations.map(c=>`<option value="${c.name}">${c.name}</option>`).join("");
  compareSelect1.innerHTML=options;
  compareSelect2.innerHTML=options;
  compareSelect1.value=constellations[0].name;
  compareSelect2.value=constellations[1].name;
}

function renderCompare(name1,name2){
  const c1=constellations.find(c=>c.name===name1);
  const c2=constellations.find(c=>c.name===name2);
  if(c1)renderCompareCol(compareCol1,c1);
  if(c2)renderCompareCol(compareCol2,c2);
}

function renderCompareCol(col,c){
  const seasonColor=SEASON_COLORS[c.season]||"#888";

  // draw star map
  const canvas=document.createElement("canvas");
  canvas.className="compare-star-map";
  const ctx2=canvas.getContext("2d");

  const w=400,h=300;
  canvas.width=w*devicePixelRatio;
  canvas.height=h*devicePixelRatio;
  canvas.style.width="100%";
  canvas.style.height="300px";
  ctx2.scale(devicePixelRatio,devicePixelRatio);

  ctx2.fillStyle="#0a0a2a";
  ctx2.fillRect(0,0,w,h);

  // fit constellation
  let mnX=1,mxX=0,mnY=1,mxY=0;
  c.stars.forEach(s=>{mnX=Math.min(mnX,s[0]);mxX=Math.max(mxX,s[0]);mnY=Math.min(mnY,s[1]);mxY=Math.max(mxY,s[1])});
  const rangeX=mxX-mnX||0.1,rangeY=mxY-mnY||0.1;
  const pad=40;
  const fitScale=Math.min((w-pad*2)/rangeX,(h-pad*2)/rangeY);
  const cx=(mnX+mxX)/2,cy=(mnY+mxY)/2;
  const pos=(sx,sy)=>[w/2+(sx-cx)*fitScale*0.8,h/2+(sy-cy)*fitScale*0.8];

  // lines
  ctx2.strokeStyle=seasonColor;
  ctx2.lineWidth=1.5;
  c.lines.forEach(([a,b])=>{
    const[x1,y1]=pos(c.stars[a][0],c.stars[a][1]);
    const[x2,y2]=pos(c.stars[b][0],c.stars[b][1]);
    ctx2.beginPath();ctx2.moveTo(x1,y1);ctx2.lineTo(x2,y2);ctx2.stroke();
  });

  // stars
  c.stars.forEach((_,i)=>{
    const[x,y]=pos(c.stars[i][0],c.stars[i][1]);
    const mag=c.starMags?c.starMags[i]:2;
    const r=magToRadius(mag,false,false)*1.2;
    const color=STAR_COLORS[c.starTemps?c.starTemps[i]:0];
    const grad=ctx2.createRadialGradient(x,y,0,x,y,r*3);
    grad.addColorStop(0,color+"44");
    grad.addColorStop(1,"transparent");
    ctx2.beginPath();ctx2.arc(x,y,r*3,0,Math.PI*2);ctx2.fillStyle=grad;ctx2.fill();
    ctx2.beginPath();ctx2.arc(x,y,r,0,Math.PI*2);ctx2.fillStyle=color;ctx2.fill();
  });

  col.innerHTML="";
  col.appendChild(canvas);

  // info
  const info=document.createElement("div");
  info.className="compare-info";
  info.innerHTML=`
    <h3 style="color:${seasonColor}">${c.name}</h3>
    <p>${c.desc}</p>
    <dl>
      <dt>Season</dt><dd>${c.season}</dd>
      <dt>Area</dt><dd>${c.stats?.area||"—"} sq°</dd>
      <dt>Brightest</dt><dd>${c.stats?.brightest||"—"}</dd>
      <dt>Hemisphere</dt><dd>${c.stats?.hemisphere||"—"}</dd>
      <dt>Abbreviation</dt><dd>${c.stats?.abbr||"—"}</dd>
      <dt>Meaning</dt><dd>${c.stats?.meaning||"—"}</dd>
    </dl>
  `;
  col.appendChild(info);
}

compareBtn.addEventListener("click",openCompare);
compareClose.addEventListener("click",closeCompare);
compareSelect1.addEventListener("change",()=>renderCompare(compareSelect1.value,compareSelect2.value));
compareSelect2.addEventListener("change",()=>renderCompare(compareSelect1.value,compareSelect2.value));

// settings
settingsBtn.addEventListener("click",()=>{settingsPanel.classList.toggle("hidden")});
document.addEventListener("click",e=>{if(!e.target.closest("#settings-panel")&&!e.target.closest("#settings-btn"))settingsPanel.classList.add("hidden")});

settingGrid.addEventListener("change",()=>{settings.grid=settingGrid.checked;draw()});
settingStarNames.addEventListener("change",()=>{settings.starNames=settingStarNames.checked;draw()});
settingDSO.addEventListener("change",()=>{settings.showDSO=settingDSO.checked;draw()});
settingSeasonColors.addEventListener("change",()=>{settings.seasonColors=settingSeasonColors.checked;draw()});
settingStarDensity.addEventListener("input",()=>{settings.starDensity=parseInt(settingStarDensity.value);starDensityVal.textContent=settings.starDensity;draw()});
settingAnimSpeed.addEventListener("input",()=>{settings.animSpeed=parseInt(settingAnimSpeed.value)/1000;animSpeedVal.textContent=settings.animSpeed.toFixed(3)});
settingTwinkle.addEventListener("input",()=>{settings.twinkleIntensity=parseInt(settingTwinkle.value)/100;twinkleVal.textContent=settings.twinkleIntensity.toFixed(1);draw()});

settingsReset.addEventListener("click",()=>{
  settings={...DEFAULT_SETTINGS};
  settingGrid.checked=settings.grid;settingStarNames.checked=settings.starNames;
  settingDSO.checked=settings.showDSO;settingSeasonColors.checked=settings.seasonColors;
  settingStarDensity.value=settings.starDensity;starDensityVal.textContent=settings.starDensity;
  settingAnimSpeed.value=Math.round(settings.animSpeed*1000);animSpeedVal.textContent=settings.animSpeed.toFixed(3);
  settingTwinkle.value=Math.round(settings.twinkleIntensity*100);twinkleVal.textContent=settings.twinkleIntensity.toFixed(1);
  draw();
});

// init
const cotd=getCOTD();cotdName.textContent=cotd.name;cotdHint.textContent=`· best seen in ${cotd.season.toLowerCase()}`;

// loading screen
const loadingScreen=document.getElementById("loading-screen");
const loaderFill=document.querySelector(".loader-fill");
let loaderInterval=null;
let loadingHidden=false;

// animate loader bar
if(loaderFill){
  let progress=0;
  loaderInterval=setInterval(()=>{
    progress+=Math.random()*15;
    if(progress>=90){progress=90;clearInterval(loaderInterval);loaderInterval=null}
    loaderFill.style.width=progress+"%";
  },100);
}

function hideLoading(){
  if(loadingHidden)return;
  loadingHidden=true;
  if(loaderInterval){clearInterval(loaderInterval);loaderInterval=null}
  if(loaderFill)loaderFill.style.width="100%";
  setTimeout(()=>{
    if(!loadingScreen)return;
    loadingScreen.classList.add("hidden");
    setTimeout(()=>{if(loadingScreen&&loadingScreen.parentNode)loadingScreen.remove()},600);
  },300);
}

// fallback: never let the loading screen trap the user
setTimeout(hideLoading,4000);

const params=new URLSearchParams(window.location.search);
const linkedName=params.get("c");
if(linkedName){const linked=constellations.find(c=>c.name.toLowerCase()===linkedName.toLowerCase());if(linked){setTimeout(()=>{selected=linked;showInfo(linked);draw()},100)}}

window.addEventListener("resize",resize);
layoutConstellations();
resize();filterConstellations();

// failsafe: if RAF is throttled (background tab), force full visibility
setTimeout(()=>{entranceProgress=1},1500);

function animate(){
  if(!window.matchMedia("(prefers-reduced-motion: reduce)").matches){
    twinklePhase+=settings.animSpeed;
  }
  if(entranceProgress<1){
    entranceProgress=Math.min(1,entranceProgress+0.02);
  }else if(!loadingHidden){
    hideLoading();
  }
  try{draw()}catch(err){reportError(err)}
  requestAnimationFrame(animate);
}

let lastErrorShown=0;
function reportError(err){
  const now=Date.now();
  if(now-lastErrorShown<2000)return;
  lastErrorShown=now;
  const o=document.getElementById("error-overlay");
  if(o){
    const stack=err&&err.stack?String(err.stack).split("\n").slice(0,3).join("\n"):"";
    o.textContent="⚠ "+(err&&err.message?err.message:err)+"\n"+stack;
    o.classList.remove("hidden");
  }
  try{console.error(err)}catch(_){}
}

animate();

} catch (err) {
  var o = document.getElementById("error-overlay");
  if (o) {
    var msg = (err && err.message) ? err.message : String(err);
    var stk = (err && err.stack) ? String(err.stack).split("\n").slice(0, 6).join("\n") : "";
    o.textContent = "⚠ " + msg + "\n" + stk;
    o.classList.remove("hidden");
  }
  try { console.error(err); } catch (_) {}
}