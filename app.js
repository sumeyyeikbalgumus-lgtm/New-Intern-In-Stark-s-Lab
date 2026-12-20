const ASSETS = {
  labBg: "stark's-lab.jpg",
  femaleCard: "female-entrence-card.png",
  maleCard: "male-entrence-card.png",
  coffeeScene: "coffe-corner.jpg",
  coffeeIcon: "coffe-making-icon.png",
  meetingScene: "meeting-room.jpeg",
  glassesIcon: "star's-glasses.png",
  pepperAvatar: "pepper-potts.png",
  natashaAvatar: "Natasha Romanoff.png",
  reactorScene: "reactor-calibrating.jpg",
  reactorIcon: "Arc Reactor_Sticker.png",
  shawarmaIcon: "shawarma-stciker.png",
  fridayAudio: "friday-welcome.mp3"
};

const I18N = {
  en: {
    langBtn: "EN / TR",
    hudTagEntry: "SECURITY CHECK // LEVEL 01",
    entryTitle: "New Intern In Stark’s Lab",
    female: "Female",
    male: "Male",
    namePlaceholder: "Enter your name...",
    badgeDefault: "NEW INTERN",
    enterBtn: "Access Lab with Badge",
    accessStatus: "ACCESS ACCEPTED",
    accessVerified: (name) => `Access has been granted for ${name}. Opening lab doors...`,
    audioTag: "AUDIO // F.R.I.D.A.Y.",
    protocolTag: "PROTOCOL: NEW INTERN",
    labTitle: "Stark’s Lab — Main Bay",
    trustLabel: "TRUST",
    chaosLabel: "CHAOS",
    internPrefix: "INTERN",
    soundOn: "Sound: ON",
    soundOff: "Sound: OFF",
    labViewBtn: "Lab View",
    lockBtn: "Lock / Badge",
    tasksTitle: "Tasks",
    goBtn: "Go",
    replayBtn: "Replay",
    calibrateBtn: "Calibrate Core",
    ventBtn: "Manual Vent Override",
    coreStandby: "CORE HARMONICS: STANDBY",
    calibrating: "CALIBRATING...",
    voltageSpike: "WARNING: VOLTAGE SPIKE",
    venting: "VENTING PRESSURE...",
    coreStabilized: "CORE STABILIZED ✓",
    commsLogged: "Choice logged ✓",
    continueComms: "End Comms & Continue",
    briefing: (name) => `Pick a task on the right, ${name}. One clean move at a time.`,
    briefingRule: "Rule: Follow the brief, don’t spam-click, and handle alarms without panic.",
    welcomeMood: "SKEPTICAL",
    welcomeTony: (name) =>
      `Welcome, rookie. Glad you made it past the scanner, ${name}. Start with a task on the right.`,
    welcomeRule: "Rule: One clean move at a time; alarms get Manual Vent Override.",
    busyMood: "ANNOYED",
    busyTony: "Hold on—I asked for patience, not button mashing.",
    panicMood: "PANIC",
    panicTony: "WHOA! Stop touching the core—hit Manual Vent Override right now!"
  },
  tr: {
    langBtn: "TR / EN",
    hudTagEntry: "GÜVENLİK KONTROLÜ // SEVİYE 01",
    entryTitle: "Stark’ın Labında Yeni Stajyer",
    female: "Kadın",
    male: "Erkek",
    namePlaceholder: "Adını gir...",
    badgeDefault: "YENİ STAJYER",
    enterBtn: "Kartla Laboratuvara Gir",
    accessStatus: "ERİŞİM KABUL EDİLDİ",
    accessVerified: (name) => `${name} için yetki doğrulandı. Kapılar açılıyor...`,
    audioTag: "SES // F.R.I.D.A.Y.",
    protocolTag: "PROTOKOL: YENİ STAJYER",
    labTitle: "Stark’ın Labı — Ana Bölme",
    trustLabel: "GÜVEN",
    chaosLabel: "KAOS",
    internPrefix: "STAJYER",
    soundOn: "Ses: AÇIK",
    soundOff: "Ses: KAPALI",
    labViewBtn: "Lab Görünümü",
    lockBtn: "Kilitle / Kart",
    tasksTitle: "Görevler",
    goBtn: "Başla",
    replayBtn: "Tekrar",
    calibrateBtn: "Çekirdeği Kalibre Et",
    ventBtn: "Manuel Tahliye",
    coreStandby: "ÇEKİRDEK UYUMU: BEKLEMEDE",
    calibrating: "KALİBRE EDİLİYOR...",
    voltageSpike: "UYARI: VOLTAJ DALGALANMASI",
    venting: "BASINÇ TAHLİYE EDİLİYOR...",
    coreStabilized: "ÇEKİRDEK SABİTLENDİ ✓",
    commsLogged: "Seçim kaydedildi ✓",
    continueComms: "İletişimi Kapat & Devam Et",
    briefing: (name) => `Sağdan bir görev seç, ${name}. Tek seferde temiz bir hamle.`,
    briefingRule: "Kural: Brifinge uy, spam tıklama, alarmlarda panik yapma.",
    welcomeMood: "ŞÜPHECİ",
    welcomeTony: (name) =>
      `Hoş geldin çömez. Tarayıcıyı geçtiğine sevindim, ${name}. Sağdaki görevlerle başla.`,
    welcomeRule: "Kural: Tek seferde temiz hamle; alarmlarda Manuel Tahliye kullan.",
    busyMood: "SİNİRLİ",
    busyTony: "Bir dakika—sabır istedim, tuş kırma değil.",
    panicMood: "PANİK",
    panicTony: "HEY! Çekirdeğe dokunmayı bırak—hemen Manuel Tahliye’ye bas!"
  }
};

const ENDING_COPY = {
  en: {
    firedTitle: "YOU’RE FIRED FROM STARK INDUSTRIES",
    firedSub: "Congrats on day one—that was a record.",
    hiredTitle: "YOUR FIRST DAY WAS AMAZING, CONGRATS!",
    hiredSub: "Cleared for full lab access.",
    retryBtn: "Reset & Try Again",
    stayBtn: "Keep Playing"
  },
  tr: {
    firedTitle: "STARK ENDÜSTRİLERİNDEN ÇIKIŞINIZ VERİLDİ",
    firedSub: "İlk günden hayırlı olsun, rekor kırdın.",
    hiredTitle: "İLK GÜNÜNÜZ ÇOK GÜZELDİ, TEBRİKLER!",
    hiredSub: "Laboratuvar tam yetkisi onaylandı.",
    retryBtn: "Sıfırla & Tekrar Dene",
    stayBtn: "Devam Et"
  }
};

const TASKS = [
  {
    id: "coffee",
    type: "choice",
    scene: ASSETS.coffeeScene,
    avatar: null,
    done: false,
    choicesMeta: [
      { trustDelta: 12, chaosDelta: -4, popup: false, absurd: false },
      { trustDelta: -10, chaosDelta: 18, popup: true, absurd: true }
    ],
    i18n: {
      en: {
        title: "Brew Tony’s espresso",
        speaker: "COFFEE PROTOCOL",
        tag: "TRUST / CHAOS",
        prompt: "Double espresso is ready. How do you serve it?",
        rule: "Rule: Clean pour builds TRUST; shortcuts spike CHAOS.",
        startQuote: "Coffee corner. Double shot, zero excuses.",
        doneQuote: "Caffeine status updated. Don’t burn the next batch.",
        choices: [
          {
            label: "Pull a clean double shot & wipe the counter",
            mood: "APPROVING",
            tonyReply: "Finally. Keep the caffeine flowing and don’t burn the beans."
          },
          {
            label: "Dump three pods in at once & walk away",
            mood: "ANNOYED",
            tonyReply: "Did you just turn my espresso machine into a mortar?!"
          }
        ]
      },
      tr: {
        title: "Tony’nin espressosunu hazırla",
        speaker: "KAHVE PROTOKOLÜ",
        tag: "GÜVEN / KAOS",
        prompt: "Çift shot espresso hazır. Nasıl servis ediyorsun?",
        rule: "Kural: Temiz servis GÜVEN kazandırır; kestirme yollar KAOS artırır.",
        startQuote: "Kahve köşesi. Çift shot, bahane yok.",
        doneQuote: "Kafein durumu güncellendi. Sıradaki partiyi yakma.",
        choices: [
          {
            label: "Temiz çift shot çek ve tezgahı sil",
            mood: "ONAYLAYAN",
            tonyReply: "Sonunda. Kafeini kesme ama çekirdekleri de yakma."
          },
          {
            label: "Üç kapsülü birden boşaltıp uzaklaş",
            mood: "SİNİRLİ",
            tonyReply: "Espresso makinemi havan topuna mı çevirdin?!"
          }
        ]
      }
    }
  },
  {
    id: "stark_shawarma_debate",
    type: "choice",
    scene: ASSETS.labBg,
    avatar: ASSETS.shawarmaIcon,
    done: false,
    choicesMeta: [
      { trustDelta: 10, chaosDelta: -3, popup: false, absurd: false },
      { trustDelta: -8, chaosDelta: 14, popup: true, absurd: true }
    ],
    i18n: {
      en: {
        title: "Defend the shawarma stash",
        speaker: "TONY STARK",
        tag: "LAB AUDIT",
        prompt: "“Who ate the last foil-wrapped shawarma from my mini-fridge, and why is there tahini on the schematic?”",
        rule: "Rule: Deadpan excuses earn TRUST; blaming F.R.I.D.A.Y. spikes CHAOS.",
        startQuote: "Stark is squinting at the mini-fridge like it betrayed him.",
        doneQuote: "Note to self: label the snacks before the next all-nighter.",
        choices: [
          {
            label: "Claim it was ‘thermal load testing’",
            mood: "AMUSED",
            followUp: "“Thermal load testing. Right. And the napkin was structural.”",
            tonyReply: "Bold lie, rookie. Terrible science, decent confidence."
          },
          {
            label: "Blame F.R.I.D.A.Y. for ‘calorie routing’",
            mood: "ANNOYED",
            followUp: "“F.R.I.D.A.Y., pull the security feed. Don’t cover for them.”",
            tonyReply: "Don’t throw my AI under the bus just to save your lunch!"
          }
        ]
      },
      tr: {
        title: "Dürüm zulasına sahip çık :)",
        speaker: "TONY STARK",
        tag: "LAB DENETİMİ",
        prompt: "“Mini buzdolabındaki son dürümü kim yedi ve çizimimin üzerinde neden sos var?”",
        rule: "Kural: Soğukkanlı bahaneler GÜVEN kazandırır; F.R.I.D.A.Y.’yi suçlamak KAOS artırır.",
        startQuote: "Stark mini buzdolabına ihanet edilmiş gibi kısık gözle bakıyor.",
        doneQuote: "Kendime not: bir sonraki uykusuz geceden önce atıştırmalıklara etiket yapıştır.",
        choices: [
          {
            label: "‘Termal yük testiydi’ diye savun",
            mood: "EĞLENMİŞ",
            followUp: "“Termal yük testi. Tabii. Peçete de taşıyıcı kolondur.”",
            tonyReply: "İddialı yalan çömez. Berbat bilim, fena olmayan özgüven."
          },
          {
            label: "‘Kalori yönlendirmesi’ diye F.R.I.D.A.Y.’yi suçla",
            mood: "SİNİRLİ",
            followUp: "“F.R.I.D.A.Y., güvenlik kaydını aç. Sakın arka çıkma.”",
            tonyReply: "Öğle yemeğini kurtarmak için yapay zekama suç atma lütfen çömez!"
          }
        ]
      }
    }
  },
  {
  {
    id: "natasha_gossip",
    type: "choice",
    scene: ASSETS.meetingScene,
    avatar: ASSETS.natashaAvatar,
    done: false,
    choicesMeta: [
      { trustDelta: -4, chaosDelta: 7, popup: true, absurd: false },
      { trustDelta: 14, chaosDelta: -3, popup: true, absurd: false }
    ],
    i18n: {
      en: {
        title: "Gossip about Stark",
        speaker: "NATASHA ROMANOFF",
        tag: "CAUGHT IN THE ACT",
        prompt: "“Admit it: Tony’s ‘five-minute’ blueprint review is now four hours and a cold espresso. What’s his worst habit?”",
        rule: "Rule: Gossiping won’t spike CHAOS—defending him earns TRUST.",
        startQuote: "Natasha’s leaning on the table with a raised eyebrow. Watch the doorway.",
        doneQuote: "Note to self: glass walls are a terrible idea for office gossip.",
        choices: [
          {
            label: "Join in: ‘He argues with holograms like they owe him rent’",
            mood: "DEADPAN",
            followUp: "“Careful. Footsteps.” — Tony is standing right behind you.",
            tonyReply: "I can hear you. And for the record, the holograms were losing."
          },
          {
            label: "Defend him: ‘He’s exhausting, sure, but his numbers actually work’",
            mood: "APPROVING",
            followUp: "“Loyalty. Cute.” — Tony pauses by the doorframe, half-smiling.",
            tonyReply: "Alright, rookie. Keep that energy when the board’s in the room."
          }
        ]
      },
      tr: {
        title: "Stark’ın dedikodusunu yap",
        speaker: "NATASHA ROMANOFF",
        tag: "SUÇÜSTÜ",
        prompt: "“İtiraf et: Tony’nin ‘beş dakikalık’ taslak incelemesi dört saate ve buz gibi espressoya döndü resmen. En kötü huyu ne sence?”",
        rule: "Kural: Dedikodu KAOS çıkarmaz—onu savunmak GÜVEN kazandırır.",
        startQuote: "Natasha kaşını kaldırıp masaya yaslanmış. Kapı eşiğine dikkat et.",
        doneQuote: "Kendime not: ofis dedikodusu için cam duvarlar berbat fikir.",
        choices: [
          {
            label: "Katıl: ‘Kira borcu varmış gibi hologramlarla tartışıyor’",
            mood: "SOĞUKKANLI",
            followUp: "“Dikkat et. Ayak sesi.” — Tony tam arkanda dikiliyor.",
            tonyReply: "Seni duyabiliyorum. Kayıtlara geçsin, hologramlar yeniliyordu."
          },
          {
            label: "Savun: ‘Yorucu ama kabul edelim, hesapları tutuyor’",
            mood: "ONAYLAYAN",
            followUp: "“Sadakat. Tatlı.” — Tony kapı önünde yarım gülümsemeyle durur.",
            tonyReply: "Pekala çömez. Yönetim odadayken de bu çizgide kal."
          }
        ]
      }
    }
  },
  {
    id: "glasses",
    type: "choice",
    scene: ASSETS.meetingScene,
    avatar: null,
    done: false,
    choicesMeta: [
      { trustDelta: 12, chaosDelta: -2, popup: false, absurd: false },
      { trustDelta: -12, chaosDelta: 16, popup: true, absurd: true }
    ],
    i18n: {
      en: {
        title: "Retrieve Stark’s glasses",
        speaker: "CONFERENCE ROOM",
        tag: "TRUST / CHAOS",
        prompt: "Stark’s HUD glasses are on the table. How do you handle them?",
        rule: "Rule: Microfiber only—no smudging the lenses.",
        startQuote: "Left my glasses on the conference table. Grab them quietly.",
        doneQuote: "At least the optics survived the intern.",
        choices: [
          {
            label: "Use a microfiber cloth & return them in the case",
            mood: "APPROVING",
            tonyReply: "Good. Nobody drew on the lenses, right?"
          },
          {
            label: "Test the HUD & leave fingerprint smudges",
            mood: "SHOCKED",
            tonyReply: "Hands off my optics! You just opened three suits on my watch."
          }
        ]
      },
      tr: {
        title: "Stark’ın gözlüklerini al",
        speaker: "TOPLANTI ODASI",
        tag: "GÜVEN / KAOS",
        prompt: "Stark’ın HUD gözlükleri masada. Nasıl alıyorsun?",
        rule: "Kural: Sadece mikrofiber bez—camları lekeleme.",
        startQuote: "Gözlükleri masada unuttum. Sessizce kap gel.",
        doneQuote: "En azından optikler stajyerden sağ çıktı.",
        choices: [
          {
            label: "Mikrofiberle silip kılıfında getir",
            mood: "ONAYLAYAN",
            tonyReply: "Güzel. Camlarına kimse çizim yapmadı değil mi?"
          },
          {
            label: "HUD’u kurcala ve parmak izi bırak",
            mood: "ŞOKTA",
            tonyReply: "Optiklerimden elini çek! Saatimde üç zırhı birden açtın."
          }
        ]
      }
    }
  },
  {
    id: "pepper",
    type: "choice",
    scene: ASSETS.meetingScene,
    avatar: ASSETS.pepperAvatar,
    done: false,
    choicesMeta: [
      { trustDelta: 14, chaosDelta: -5, popup: false, absurd: false },
      { trustDelta: -12, chaosDelta: 20, popup: true, absurd: true }
    ],
    i18n: {
      en: {
        title: "Handle Pepper’s approval",
        speaker: "PEPPER POTTS",
        tag: "TOWER COMMS",
        prompt: "“Tony’s invoice is three hours late and the board is asking. What did you tell him?”",
        rule: "Rule: Don’t cover up a missing signature unless you want chaos.",
        startQuote: "Pepper’s on the line. Keep it smooth—and don’t sell me out.",
        doneQuote: "Surviving Pepper counts as a real skill around here.",
        choices: [
          {
            label: "Log the delay & ask for a 10-minute window",
            mood: "APPROVING",
            tonyReply: "Fine. Grown-up answer. Don’t make a habit of it."
          },
          {
            label: "Blame the coffee machine & hang up",
            mood: "SHOCKED",
            tonyReply: "You blamed my espresso?! Pepper is going to audit my soul."
          }
        ]
      },
      tr: {
        title: "Pepper’ın onayını yönet",
        speaker: "PEPPER POTTS",
        tag: "KULE İLETİŞİMİ",
        prompt: "“Tony’nin faturası üç saat gecikti ve yönetim soruyor. Ona ne dedin?”",
        rule: "Kural: Kaos istemiyorsan eksik imzayı örtbas etme.",
        startQuote: "Pepper hatta. İdare et—ve beni satma.",
        doneQuote: "Pepper’dan sağ çıkmak burada gerçek bir yetenek sayılır.",
        choices: [
          {
            label: "Gecikmeyi kaydet ve 10 dakika süre iste",
            mood: "ONAYLAYAN",
            tonyReply: "Tamam. Olgun cevap. Alışkanlık haline getirme."
          },
          {
            label: "Kahve makinesini suçla ve kapat",
            mood: "ŞOKTA",
            tonyReply: "Espressomu mu suçladın?! Pepper ruhumu denetleyecek."
          }
        ]
      }
    }
  },
  {
    id: "reactor",
    type: "choice",
    scene: ASSETS.reactorScene,
    avatar: null,
    done: false,
    choicesMeta: [
      { trustDelta: 15, chaosDelta: -6, popup: false, absurd: false },
      { trustDelta: -18, chaosDelta: 32, popup: true, absurd: true }
    ],
    i18n: {
      en: {
        title: "Calibrate the arc core",
        speaker: "ARC CORE",
        tag: "TRUST / CHAOS",
        prompt: "Voltage is climbing near the threshold. Pick your containment move.",
        rule: "Rule: Stop pressing when the spike hits and use Manual Vent Override.",
        startQuote: "Core harmonics are drifting. Don’t melt my floor.",
        doneQuote: "Crisis averted. Barely didn’t vaporize the bay—fair recovery.",
        choices: [
          {
            label: "Run safe harmonic dampener & stabilize",
            mood: "RELIEVED",
            tonyReply: "Clean stabilization. Maybe you won’t vaporize the bay after all."
          },
          {
            label: "Overclock core to 120% for ‘science’",
            mood: "PANIC",
            tonyReply: "WHOA! Stop touching the core—hit Manual Vent Override right now!"
          }
        ]
      },
      tr: {
        title: "Ark çekirdeğini kalibre et",
        speaker: "ARK ÇEKİRDEĞİ",
        tag: "GÜVEN / KAOS",
        prompt: "Voltaj sınırın üzerine çıkıyor. Müdahale seçeneğini belirle.",
        rule: "Kural: Dalgalanma vurduğunda dur ve Manuel Tahliye kullan.",
        startQuote: "Çekirdek harmonikleri kayıyor. Zeminimi eritme.",
        doneQuote: "Kriz atlatıldı. Bölmeyi az kalsın buharlaştırmıyordun—fena değil.",
        choices: [
          {
            label: "Güvenli harmonik sönümleyiciyi aç ve sabitle",
            mood: "RAHATLAMİŞ",
            tonyReply: "Temiz sabitleme. Belki de bölmeyi buharlaştırmazsın."
          },
          {
            label: "‘Bilim uğruna’ çekirdeği %120’ye zorla",
            mood: "PANİK",
            tonyReply: "HEY! Çekirdeğe dokunmayı bırak—hemen Manuel Tahliye’ye bas!"
          }
        ]
      }
    }
  }
];

const entryScreen = document.getElementById("entryScreen");
const labScreen = document.getElementById("labScreen");
const accessOverlay = document.getElementById("accessOverlay");
const accessSubtext = document.getElementById("accessSubtext");

const genderButtons = document.querySelectorAll(".gender-btn");
const internNameInput = document.getElementById("internNameInput");
const badgeImage = document.getElementById("badgeImage");
const badgeNameOverlay = document.getElementById("badgeNameOverlay");
const enterLabBtn = document.getElementById("enterLabBtn");

const activeInternBadge = document.getElementById("activeInternBadge");
const muteBtn = document.getElementById("muteBtn");
const langBtn = document.getElementById("langBtn");
const labViewBtn = document.getElementById("labViewBtn");
const lockBtn = document.getElementById("lockBtn");

const sceneBox = document.getElementById("sceneBox");
const hotspotBtn = document.getElementById("hotspotBtn");
const statusToast = document.getElementById("statusToast");

const reactorHud = document.getElementById("reactorHud");
const reactorBar = document.getElementById("reactorBar");
const calibrateBtn = document.getElementById("calibrateBtn");
const ventBtn = document.getElementById("ventBtn");

const dialogueHud = document.getElementById("dialogueHud");
const dialogueAvatar = document.getElementById("dialogueAvatar");
const dialogueSpeaker = document.getElementById("dialogueSpeaker");
const dialogueTag = document.getElementById("dialogueTag");
const dialoguePrompt = document.getElementById("dialoguePrompt");
const dialogueChoices = document.getElementById("dialogueChoices");

const tonyPopover = document.getElementById("tonyPopover");
const tonyTriggerBtn = document.getElementById("tonyTriggerBtn");
const tonyAlertDot = document.getElementById("tonyAlertDot");
const tonyMood = document.getElementById("tonyMood");
const tonyMessage = document.getElementById("tonyMessage");
const tonyRule = document.getElementById("tonyRule");

const taskList = document.getElementById("taskList");
const taskCounter = document.getElementById("taskCounter");

const fridayAudio = new Audio(ASSETS.fridayAudio);
fridayAudio.preload = "auto";
fridayAudio.volume = 0.9;
fridayAudio.loop = false;

let currentLang = "en";
let selectedGender = "female";
let internName = "Rookie";
let trust = 50;
let chaos = 0;
let activeTaskId = null;
let isBusy = false;
let isMuted = false;
let welcomePlayedThisEntry = false;
let calibrationTimer = null;
let tonyHideTimer = null;
let isTonyOpen = false;
let lastTonyContext = null;
let pendingFollowUp = null;
let endingShown = null;

function getTaskCopy(task) {
  return task.i18n[currentLang] || task.i18n.en;
}

function preloadCards() {
  [ASSETS.femaleCard, ASSETS.maleCard].forEach((src) => {
    const img = new Image();
    img.src = src;
  });
}

function playFridayWelcomeOnce() {
  if (isMuted || welcomePlayedThisEntry) return;
  welcomePlayedThisEntry = true;
  fridayAudio.currentTime = 0;
  fridayAudio.play().catch(() => {
    welcomePlayedThisEntry = false;
  });
}

fridayAudio.addEventListener("ended", () => {
  fridayAudio.currentTime = 0;
});

function openTony({ autoHideMs = 0, absurd = false } = {}) {
  clearTimeout(tonyHideTimer);
  isTonyOpen = true;
  tonyPopover.classList.remove("hidden");
  tonyAlertDot.classList.add("hidden");
  tonyTriggerBtn.classList.toggle("is-alert", absurd);

  if (autoHideMs > 0) {
    tonyHideTimer = setTimeout(() => closeTony(), autoHideMs);
  }
}

function closeTony() {
  clearTimeout(tonyHideTimer);
  isTonyOpen = false;
  tonyPopover.classList.add("hidden");
  tonyTriggerBtn.classList.remove("is-alert");
}

function formatTonyQuote(quote) {
  return currentLang === "tr" ? `«${quote}»` : `“${quote}”`;
}

function setTony(mood, quote, rule, options = {}, context = null) {
  if (context) lastTonyContext = context;
  tonyMood.textContent = mood;
  tonyMessage.textContent = formatTonyQuote(quote);
  if (rule !== undefined) tonyRule.textContent = rule;

  if (options.popup) {
    openTony({
      autoHideMs: options.autoHideMs ?? 4500,
      absurd: Boolean(options.absurd)
    });
  } else if (!isTonyOpen) {
    tonyAlertDot.classList.remove("hidden");
  }
}

function syncMetricsDom() {
  const t = I18N[currentLang];
  const metricPills = document.querySelectorAll(".metrics .metric-pill");
  if (metricPills[0]) {
    metricPills[0].innerHTML = `${t.trustLabel}: <strong id="trustVal">${trust}</strong>`;
  }
  if (metricPills[1]) {
    metricPills[1].innerHTML = `${t.chaosLabel}: <strong id="chaosVal">${chaos}</strong>`;
  }
}

function ensureEndingOverlay() {
  let el = document.getElementById("endingOverlay");
  if (el) return el;

  el = document.createElement("div");
  el.id = "endingOverlay";
  el.className = "ending-overlay hidden";
  el.innerHTML = `
    <div class="ending-card">
      <div class="ending-tag" id="endingTag"></div>
      <h2 class="ending-title" id="endingTitle"></h2>
      <p class="ending-sub" id="endingSub"></p>
      <div class="ending-actions">
        <button type="button" class="ending-btn primary" id="endingRetryBtn"></button>
        <button type="button" class="ending-btn ghost" id="endingStayBtn"></button>
      </div>
    </div>
  `;
  document.body.appendChild(el);

  el.querySelector("#endingStayBtn").addEventListener("click", () => {
    el.classList.add("hidden");
  });

  el.querySelector("#endingRetryBtn").addEventListener("click", () => {
    trust = 50;
    chaos = 0;
    endingShown = null;
    TASKS.forEach((t) => (t.done = false));
    syncMetricsDom();
    renderTasks();
    el.classList.add("hidden");
    showLabView();
  });

  return el;
}

function showEndingOverlay(type) {
  const el = ensureEndingOverlay();
  const c = ENDING_COPY[currentLang] || ENDING_COPY.en;
  const isFired = type === "fired";

  el.classList.toggle("is-fired", isFired);
  el.classList.toggle("is-hired", !isFired);
  el.querySelector("#endingTag").textContent = isFired
    ? `CHAOS ${chaos} // HR TERMINATION`
    : `TRUST ${trust} // CLEARANCE GRANTED`;
  el.querySelector("#endingTitle").textContent = isFired ? c.firedTitle : c.hiredTitle;
  el.querySelector("#endingSub").textContent = isFired ? c.firedSub : c.hiredSub;
  el.querySelector("#endingRetryBtn").textContent = c.retryBtn;
  el.querySelector("#endingStayBtn").textContent = c.stayBtn;

  closeTony();
  el.classList.remove("hidden");
}

function updateMetrics(trustDelta = 0, chaosDelta = 0) {
  trust = Math.max(0, Math.min(100, trust + trustDelta));
  chaos = Math.max(0, chaos + chaosDelta);
  syncMetricsDom();

  if (chaos >= 100 && endingShown !== "fired") {
    endingShown = "fired";
    showEndingOverlay("fired");
  } else if (trust >= 100 && endingShown !== "hired") {
    endingShown = "hired";
    showEndingOverlay("hired");
  }
}

function resetStageOverlays() {
  clearInterval(calibrationTimer);
  pendingFollowUp = null;
  hotspotBtn?.classList.add("hidden");
  reactorHud?.classList.add("hidden");
  dialogueHud?.classList.add("hidden");
  statusToast?.classList.add("hidden");
  ventBtn?.classList.add("hidden");
  sceneBox.classList.remove("is-dimmed", "is-emergency");
  reactorBar?.classList.remove("is-danger", "is-done");
}

function showLabView() {
  const t = I18N[currentLang];
  activeTaskId = null;
  isBusy = false;
  resetStageOverlays();
  sceneBox.style.backgroundImage = `url("${ASSETS.labBg}")`;
  setTony("BRIEFING", t.briefing(internName), t.briefingRule, {}, { kind: "briefing" });
}

function renderTasks() {
  const t = I18N[currentLang];
  const completed = TASKS.filter((item) => item.done).length;
  taskCounter.textContent = `${completed} / ${TASKS.length}`;

  taskList.innerHTML = TASKS.map((task) => {
    const copy = getTaskCopy(task);
    return `
      <li class="task-item ${task.done ? "done" : ""}">
        <span>${task.done ? "✓ " : ""}${copy.title}</span>
        <button class="task-btn" type="button" data-task="${task.id}">
          ${task.done ? t.replayBtn : t.goBtn}
        </button>
      </li>
    `;
  }).join("");
}

function renderChoiceHud(task) {
  const t = I18N[currentLang];
  const copy = getTaskCopy(task);
  dialogueSpeaker.textContent = copy.speaker;
  dialogueTag.textContent = copy.tag;

  if (dialogueAvatar) {
    if (task.avatar) {
      dialogueAvatar.src = task.avatar;
      dialogueAvatar.classList.remove("hidden");
    } else {
      dialogueAvatar.removeAttribute("src");
      dialogueAvatar.classList.add("hidden");
    }
  }

  if (pendingFollowUp && pendingFollowUp.taskId === task.id) {
    const choiceCopy = copy.choices[pendingFollowUp.choiceIndex];
    dialoguePrompt.textContent = choiceCopy?.followUp || copy.prompt;
    dialogueChoices.innerHTML = `
      <button class="choice-btn" type="button" data-choice="${pendingFollowUp.choiceIndex}">
        ${t.continueComms}
      </button>
    `;
  } else {
    dialoguePrompt.textContent = copy.prompt;
    dialogueChoices.innerHTML = copy.choices
      .map((choice, idx) => {
        const meta = task.choicesMeta[idx];
        const deltaLabel =
          meta.chaosDelta > 0
            ? `${t.chaosLabel} +${meta.chaosDelta}`
            : meta.chaosDelta === 0
              ? `${t.chaosLabel} 0`
              : `${t.trustLabel} +${meta.trustDelta}`;
        return `
          <button class="choice-btn" type="button" data-choice="${idx}">
            <span>${choice.label}</span>
            <small style="display:block;opacity:.8;margin-top:2px;">${deltaLabel}</small>
          </button>
        `;
      })
      .join("");
  }

  dialogueHud.classList.remove("hidden");
}

function startTask(taskId) {
  const t = I18N[currentLang];
  const task = TASKS.find((item) => item.id === taskId);
  if (!task) return;

  if (isBusy && activeTaskId !== task.id) {
    updateMetrics(-4, 8);
    setTony(
      t.busyMood,
      t.busyTony,
      undefined,
      { popup: true, absurd: true, autoHideMs: 4500 },
      { kind: "busy" }
    );
    return;
  }

  activeTaskId = task.id;
  isBusy = false;
  resetStageOverlays();

  const copy = getTaskCopy(task);
  sceneBox.style.backgroundImage = `url("${task.scene}")`;
  setTony("FOCUSED", copy.startQuote, copy.rule, {}, { kind: "taskStart", taskId: task.id });

  setTimeout(() => {
    if (activeTaskId !== task.id) return;
    sceneBox.classList.add("is-dimmed");
    renderChoiceHud(task);
  }, 450);
}

function handleChoice(choiceIndex) {
  const t = I18N[currentLang];
  const task = TASKS.find((item) => item.id === activeTaskId);
  if (!task) return;

  const meta = task.choicesMeta[choiceIndex];
  const copy = getTaskCopy(task);
  const choiceCopy = copy.choices[choiceIndex];
  if (!meta || !choiceCopy) return;

  if (choiceCopy.followUp && !(pendingFollowUp && pendingFollowUp.taskId === task.id)) {
    pendingFollowUp = { taskId: task.id, choiceIndex };
    if (!isTonyOpen) {
      tonyAlertDot.classList.remove("hidden");
    }
    renderChoiceHud(task);
    return;
  }

  pendingFollowUp = null;
  task.done = true;
  dialogueHud.classList.add("hidden");
  updateMetrics(meta.trustDelta, meta.chaosDelta);
  statusToast.textContent = t.commsLogged;
  statusToast.classList.remove("hidden");

  setTony(
    choiceCopy.mood,
    choiceCopy.tonyReply,
    copy.doneQuote,
    { popup: meta.popup, absurd: meta.absurd, autoHideMs: 5000 },
    { kind: "choiceReply", taskId: task.id, choiceIndex }
  );
  renderTasks();
}

function applyLanguage() {
  const t = I18N[currentLang];
  document.documentElement.lang = currentLang;

  if (langBtn) langBtn.textContent = t.langBtn;
  const entryTag = document.querySelector(".entry-header .hud-tag");
  const entryH1 = document.querySelector(".entry-header h1");
  const protocolTag = document.querySelector(".lab-topbar .hud-tag");
  const labTitleEl = document.querySelector(".lab-title");
  const tasksH2 = document.querySelector(".tasks-head h2");
  const audioTagEl = document.querySelector(".access-audio-tag");
  const accessStatusEl = document.querySelector(".access-status");

  if (entryTag) entryTag.textContent = t.hudTagEntry;
  if (entryH1) entryH1.textContent = t.entryTitle;
  if (audioTagEl) audioTagEl.textContent = t.audioTag;
  if (accessStatusEl) accessStatusEl.textContent = t.accessStatus;
  if (protocolTag) protocolTag.textContent = t.protocolTag;
  if (labTitleEl) labTitleEl.textContent = t.labTitle;
  if (tasksH2) tasksH2.textContent = t.tasksTitle;

  genderButtons.forEach((btn) => {
    btn.textContent = btn.dataset.gender === "male" ? t.male : t.female;
  });

  internNameInput.placeholder = t.namePlaceholder;
  if (!internNameInput.value.trim()) {
    badgeNameOverlay.textContent = t.badgeDefault;
  }

  enterLabBtn.textContent = t.enterBtn;
  muteBtn.textContent = isMuted ? t.soundOff : t.soundOn;
  labViewBtn.textContent = t.labViewBtn;
  lockBtn.textContent = t.lockBtn;
  if (calibrateBtn) calibrateBtn.textContent = t.calibrateBtn;
  if (ventBtn) ventBtn.textContent = t.ventBtn;

  syncMetricsDom();
  activeInternBadge.textContent = `${t.internPrefix}: ${internName.toUpperCase()}`;

  if (accessOverlay && !accessOverlay.classList.contains("hidden")) {
    accessSubtext.textContent = t.accessVerified(internName);
  }

  renderTasks();

  if (activeTaskId && !dialogueHud.classList.contains("hidden")) {
    const activeTask = TASKS.find((item) => item.id === activeTaskId);
    if (activeTask) renderChoiceHud(activeTask);
  }

  const endingEl = document.getElementById("endingOverlay");
  if (endingEl && !endingEl.classList.contains("hidden") && endingShown) {
    showEndingOverlay(endingShown);
  }

  if (lastTonyContext && !labScreen.classList.contains("hidden")) {
    if (lastTonyContext.kind === "briefing") {
      setTony("BRIEFING", t.briefing(internName), t.briefingRule);
    } else if (lastTonyContext.kind === "welcome") {
      setTony(t.welcomeMood, t.welcomeTony(internName), t.welcomeRule);
    } else if (lastTonyContext.kind === "busy") {
      setTony(t.busyMood, t.busyTony);
    } else if (lastTonyContext.kind === "taskStart") {
      const task = TASKS.find((item) => item.id === lastTonyContext.taskId);
      const copy = task ? getTaskCopy(task) : null;
      if (copy) setTony("FOCUSED", copy.startQuote, copy.rule);
    } else if (lastTonyContext.kind === "choiceReply") {
      const task = TASKS.find((item) => item.id === lastTonyContext.taskId);
      const copy = task ? getTaskCopy(task) : null;
      const choiceCopy = copy?.choices?.[lastTonyContext.choiceIndex];
      if (copy && choiceCopy) {
        setTony(choiceCopy.mood, choiceCopy.tonyReply, copy.doneQuote);
      }
    }
  }
}

genderButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    genderButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    selectedGender = btn.dataset.gender;
    badgeImage.src = selectedGender === "male" ? ASSETS.maleCard : ASSETS.femaleCard;
  });
});

internNameInput.addEventListener("input", () => {
  const val = internNameInput.value.trim();
  badgeNameOverlay.textContent = val ? val.toUpperCase() : I18N[currentLang].badgeDefault;
});

enterLabBtn.addEventListener("click", () => {
  if (accessOverlay && !accessOverlay.classList.contains("hidden")) return;
  const t = I18N[currentLang];
  internName = internNameInput.value.trim() || "Rookie";

  playFridayWelcomeOnce();
  accessSubtext.textContent = t.accessVerified(internName);
  accessOverlay.classList.remove("hidden");

  setTimeout(() => {
    accessOverlay.classList.add("hidden");
    entryScreen.classList.add("hidden");
    labScreen.classList.remove("hidden");
    activeInternBadge.textContent = `${t.internPrefix}: ${internName.toUpperCase()}`;
    showLabView();
    setTony(
      t.welcomeMood,
      t.welcomeTony(internName),
      t.welcomeRule,
      { popup: true, autoHideMs: 4500 },
      { kind: "welcome" }
    );
  }, 2200);
});

muteBtn.addEventListener("click", () => {
  isMuted = !isMuted;
  muteBtn.textContent = isMuted ? I18N[currentLang].soundOff : I18N[currentLang].soundOn;
  if (isMuted) {
    fridayAudio.pause();
    fridayAudio.currentTime = 0;
  }
});

langBtn?.addEventListener("click", () => {
  currentLang = currentLang === "en" ? "tr" : "en";
  applyLanguage();
});

tonyTriggerBtn.addEventListener("click", () => {
  if (isTonyOpen) closeTony();
  else openTony({ autoHideMs: 0, absurd: false });
});

taskList.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-task]");
  if (btn?.dataset.task) startTask(btn.dataset.task);
});

dialogueChoices.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-choice]");
  if (btn) handleChoice(Number(btn.dataset.choice));
});

labViewBtn.addEventListener("click", showLabView);

lockBtn.addEventListener("click", () => {
  fridayAudio.pause();
  fridayAudio.currentTime = 0;
  welcomePlayedThisEntry = false;
  endingShown = null;
  document.getElementById("endingOverlay")?.classList.add("hidden");
  closeTony();
  resetStageOverlays();
  labScreen.classList.add("hidden");
  entryScreen.classList.remove("hidden");
});

preloadCards();
applyLanguage();
