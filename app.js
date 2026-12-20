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
    id: "natasha_gossip",
    type: "choice",
    scene: ASSETS.meetingScene,
    avatar: ASSETS.natashaAvatar,
    done: false,
    choicesMeta: [
      { trustDelta: -4, chaosDelta: 0, popup: true, absurd: false },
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
        rule
