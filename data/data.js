const SCHED = [
  { w: 1, d: "2027-01-14", t: "Test 1", f: "Topics to be announced" },
  { w: 2, d: "2027-01-21", t: "Test 2", f: "Topics to be announced" },
  { w: 3, d: "2027-01-28", t: "Test 3", f: "Topics to be announced" },
  { w: 4, d: "2027-02-04", t: "Test 4", f: "Topics to be announced" },
  { w: 5, d: "2027-02-11", t: "Test 5", f: "Topics to be announced", scope: [5] },
  { w: 6, d: "2027-02-18", t: "Test 6", f: "Topics to be announced" },
  { w: 7, d: "2027-02-25", t: "Test 7", f: "Topics to be announced" },
  { w: 8, d: "2027-03-04", t: "MIDTERM", f: "Cumulative review of Weeks 1–7", big: 1, scope: [1, 2, 3, 4, 5, 6, 7] },
  { w: 0, d: "2027-03-11", t: "NO LLAB", f: "Spring Break" },
  { w: 9, d: "2027-04-01", t: "Test 9", f: "Topics to be announced", scope: [9] },
  { w: 10, d: "2027-04-08", t: "Test 10", f: "Topics to be announced" },
  { w: 11, d: "2027-04-15", t: "Test 11", f: "Topics to be announced" },
  { w: 12, d: "2027-04-22", t: "Test 12", f: "Topics to be announced" },
  { w: 13, d: "2027-04-29", t: "FINAL", f: "Comprehensive, all material", big: 1, scope: [1, 2, 3, 4, 5, 6, 7, 9, 10, 11, 12] }
];

const WEEKS = [1, 2, 3, 4, 5, 6, 7, 9, 10, 11, 12];
const PHONETIC = "Alpha Bravo Charlie Delta Echo Foxtrot Golf Hotel India Juliet Kilo Lima Mike November Oscar Papa Quebec Romeo Sierra Tango Uniform Victor Whiskey X-Ray Yankee Zulu".split(" ");

const C = [];
const TERM_NAME = "Spring 2027";

const add = (w, g, list, kind) =>
  list.forEach(([q, a]) => C.push({ w, g, q, a, kind: kind || "" }));

add(1, "Det 195 Leadership", [
  ["Det 195 Commander", "Lieutenant Colonel Andrew Metelko"],
  ["Director of Operations", "Major Alec Dinh"],
  ["Operations Flight Commander", "Captain Jacob Barnhorst"],
  ["Personnel NCOIC", "Technical Sergeant Mikhail Gordon"],
  ["Administration NCOIC", "Staff Sergeant Alexandria Burton"],
  ["Cadet Wing Commander (CW/CC)", "Cadet Colonel Rishi Purayil"],
  ["Cadet Wing Vice Commander (CW/CD)", "Cadet Colonel Carlos Garcia"],
  ["A1 Commander / Director of Mission Support (DMS)", "Cadet Lieutenant Colonel Helen Pacheco"],
  ["A3 Commander / Director of Operations (DO)", "Cadet Lieutenant Colonel Fritz Whalen"],
  ["A5 Commander / Director of Training Readiness (DTR)", "Cadet Lieutenant Colonel Iain Pontious"],
  ["Cadet Wing Executive Officer (CW/XO)", "Cadet Lieutenant Colonel Kaia Woolfe"],
  ["Physical Fitness Officer (PFO)", "Cadet Major Brent Grafmuller"]
]);

add(1, "POC Ranks", [
  ["POC rank #1 (lowest)", "Cadet Second Lieutenant (C/2d Lt)"],
  ["POC rank #2", "Cadet First Lieutenant (C/1st Lt)"],
  ["POC rank #3", "Cadet Captain (C/Capt)"],
  ["POC rank #4", "Cadet Major (C/Maj)"],
  ["POC rank #5", "Cadet Lieutenant Colonel (C/Lt Col)"],
  ["POC rank #6 (highest)", "Cadet Colonel (C/Col)"]
]);

add(1, "Basic Responses", [
  ["How many basic responses are there?", "Seven"],
  ["Basic response when you have nothing to add but agreement", "Yes, Sir (Ma'am)"],
  ["Basic response that takes ownership with no explanation", "No excuse, Sir (Ma'am)"],
  ["Basic response to ask permission to speak a question", "Sir (Ma'am), may I ask a question?"],
  ["Basic response to ask permission to say something", "Sir (Ma'am), may I make a statement?"],
  ["Basic response when you didn't follow what was said", "Sir (Ma'am), I do not understand."],
  ["Basic response when you don't have the answer", "Sir (Ma'am), I do not know."]
]);

add(2, "AF Enlisted", [
  ["Air Force E-1", "Airman Basic (AB)"],
  ["Air Force E-2", "Airman (Amn)"],
  ["Air Force E-3", "Airman First Class (A1C)"],
  ["Air Force E-4", "Senior Airman (SrA)"],
  ["Air Force E-5", "Staff Sergeant (SSgt)"],
  ["Air Force E-6", "Technical Sergeant (TSgt)"],
  ["Air Force E-7", "Master Sergeant (MSgt)\n/ First Sergeant (E-7)*"],
  ["Air Force E-8", "Senior Master Sergeant (SMSgt)\n/ First Sergeant (E-8)*"],
  ["Air Force E-9", "Chief Master Sergeant (CMSgt)\n/ First Sergeant (E-9)* / Command Chief Master Sergeant (CCM)* / Chief Master Sergeant of the Air Force (CMSAF)*"]
]);

add(2, "SF Enlisted", [
  ["Space Force E-1", "Specialist 1 (Spc 1)"],
  ["Space Force E-2", "Specialist 2 (Spc 2)"],
  ["Space Force E-3", "Specialist 3 (Spc 3)"],
  ["Space Force E-4", "Specialist 4 (Spc 4)"],
  ["Space Force E-5", "Sergeant (Sgt)"],
  ["Space Force E-6", "Technical Sergeant (TSgt)"],
  ["Space Force E-7", "Master Sergeant (MSgt)"],
  ["Space Force E-8", "Senior Master Sergeant (SMSgt)"],
  ["Space Force E-9", "Chief Master Sergeant (CMSgt)\n/ Chief Master Sergeant of the Space Force (CMSSF)*"]
]);

add(2, "AF Officer", [
  ["O-1", "Second Lieutenant (2d Lt)"],
  ["O-2", "First Lieutenant (1st Lt)"],
  ["O-3", "Captain (Capt)"],
  ["O-4", "Major (Maj)"],
  ["O-5", "Lieutenant Colonel (Lt Col)"],
  ["O-6", "Colonel (Col)"],
  ["O-7", "Brigadier General (Brig Gen)"],
  ["O-8", "Major General (Maj Gen)"],
  ["O-9", "Lieutenant General (Lt Gen)"],
  ["O-10", "General (Gen)"]
]);

add(2, "SF Officer", [
  ["O-1", "Second Lieutenant (2d Lt)"],
  ["O-2", "First Lieutenant (1st Lt)"],
  ["O-3", "Captain (Capt)"],
  ["O-4", "Major (Maj)"],
  ["O-5", "Lieutenant Colonel (Lt Col)"],
  ["O-6", "Colonel (Col)"],
  ["O-7", "Brigadier General (Brig Gen)"],
  ["O-8", "Major General (Maj Gen)"],
  ["O-9", "Lieutenant General (Lt Gen)"],
  ["O-10", "General (Gen)"]
]);

add(3, "Missions", [
  ["Air Force Mission", "To fly, fight, and win… airpower, anytime, anywhere."],
  ["Holm Center Mission", "We build leaders."],
  ["Air Force ROTC Mission", "Develop Air and Space Force Leaders of Character whom we expect to fight and win our nation's wars."],
  ["Space Force Mission", "Secure our Nation's interests in, from, and to space."]
]);

add(3, "Honor Code & Core Values", [
  ["The Honor Code", "We will not lie, steal, or cheat, nor tolerate among us anyone who does."],
  ["Core Value #1", "Integrity first"],
  ["Core Value #2", "Service before self"],
  ["Core Value #3", "Excellence in all we do"]
]);

add(3, "Branch Roles", [
  ["US Army role", "Conducts land-based military operations and secures territory."],
  ["US Navy role", "Secures global maritime freedom; projects power through sea-based operations and global strike (nuclear) capabilities."],
  ["US Air Force role", "Maintains air and cyberspace superiority; provides global strike (nuclear) capabilities and strategic mobility."],
  ["US Marine Corps role", "Specializes in rapid response, expeditionary, and amphibious actions."],
  ["US Coast Guard role", "Enforces maritime law, conducts search and rescue, and maintains homeland security in coastal areas."],
  ["US Space Force role", "Manages military operations in space and protects US interests in space."]
]);

add(
  3,
  "Phonetic Alphabet",
  "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map((letter, i) => [
    "Phonetic for " + letter,
    PHONETIC[i]
  ])
);

add(4, "Adversaries", [
  ["What regulation lists the US adversaries?", "Title 15 of the Code of Federal Regulations"],
  ["The six US adversaries listed in Title 15 CFR", "China (PRC), Russia, Iran, North Korea (DPRK), Venezuela, Cuba"],
  ["Per the 2024 Annual Estimate of the Strategic Security Environment, which adversary \"continues to dominate the strategic narrative\"?", "The People's Republic of China"],
  ["Source of the quote: China \"continues to dominate the strategic narrative\"", "The 2024 Annual Estimate of the Strategic Security Environment"]
]);

add(6, "Chain of Command", [
  ["President", "The Honorable Donald J. Trump"],
  ["Secretary of War", "The Honorable Pete Hegseth"],
  ["Secretary of the Air Force", "The Honorable Troy Meink"],
  ["Chairman of the Joint Chiefs of Staff", "General Dan Caine"],
  ["Chief of Staff of the Air Force", "General Kenneth S. Wilsbach"],
  ["Chief of Space Operations", "General Douglas Schiess"],
  ["Air Education and Training Command/CC", "Lieutenant General Clark J. Quinn"],
  ["Air Force Accessions Center/CC", "Major General Jeffrey W. Nelson"],
  ["Holm Center/CC", "Brigadier General Christopher Lay"],
  ["AFROTC/CC", "Colonel Michael G. Fleming"]
]);

add(6, "Counseling", [
  ["Counseling level 1 (least severe)", "Verbal Counseling (V)"],
  ["Counseling level 2", "Memorandum for Record (MFR)"],
  ["Counseling level 3", "Letter of Counseling (LOC)"],
  ["Counseling level 4", "Letter of Admonition (LOA)"],
  ["Counseling level 5 (most severe)", "Letter of Reprimand (LOR)"],
  ["Given on the spot, no paperwork required, noted in the discipline tracker", "Verbal Counseling (V)"],
  ["Cadet writes it, references the relevant AFI section(s), due one week after being assigned", "Memorandum for Record (MFR)"],
  ["Written by the supervisor for a recurring mistake; supervisor holds a face-to-face to review and approve it", "Letter of Counseling (LOC)"],
  ["Written by the IG, given in the presence of the CW/CC and/or CV", "Letter of Admonition (LOA)"],
  ["Wing Commander use only; cadet signs it at a meeting with the Ops Officer, CW/CC, CV, and XO", "Letter of Reprimand (LOR)"]
]);

add(6, "AF History", [
  ["The USAF originated as what organization (and year)?", "The Aeronautical Division of the Signal Corps, US Army, 1907"],
  ["Year the Army Air Forces formed", "1941"],
  ["Law that created the US Air Force as a separate branch", "The National Security Act of 1947"],
  ["Date the USAF became a separate branch", "September 18, 1947"],
  ["Two Cold War capabilities the USAF developed", "Nuclear deterrence and air superiority"]
]);

add(7, "Competencies", [
  ["Define competencies", "A combination of knowledge, skills, and abilities that manifest in patterns of behavior. Foundational competencies are universally applicable to all Airmen."],
  ["The four Foundational Competency categories", "Developing Self, Developing Others, Developing Ideas, Developing Organizations"]
]);

add(7, "AFIs", [
  ["AFI 36-2903", "Uniform appearance and grooming standards for Air Force personnel"],
  ["AFI 36-2905", "The USAF fitness program and how it should be implemented"],
  ["AFI 36-2618", "The USAF Enlisted force structure, including expectations/responsibilities for each rank"]
]);

add(7, "Code of Conduct", [
  ["Code of Conduct Article I", "I am an American, fighting in the forces which guard my country and our way of life. I am prepared to give my life in their defense."],
  ["Code of Conduct Article II", "I will never surrender of my own free will. If in command, I will never surrender the members of my command while they still have the means to resist."],
  ["Code of Conduct Article III", "If I am captured, I will continue to resist by all means available. I will make every effort to escape and aid others to escape. I will accept neither parole nor special favors from the enemy."]
]);

add(8, "ACE", [
  ["What is Agile Combat Employment (ACE)?", "A doctrinal strategy designed to increase the survivability and effectiveness of the USAF in highly contested environments."],
  ["The five key elements of ACE", "Disperse Operations, Rapid Mobility, Multi-Capable Airmen, Prepositioned Equipment, Command and Control Flexibility"],
  ["How does ACE complicate enemy planning?", "Principally through force decentralization, increasing survivability where traditional base operations may be at risk"]
]);

add(8, "Creed", [
  ["Airman's Creed: how does every paragraph begin?", "I am an American Airman."],
  ["Airman's Creed: \"My mission is to…\"", "fly, fight, and win."],
  ["Airman's Creed: \"My nation's sword and shield, its…\"", "sentry and avenger."],
  ["Airman's Creed: final three lines", "I will never leave an Airman behind,\nI will never falter,\nAnd I will not fail!"]
]);

[
  [1, [
    ["Hello", "你好", "Nǐ hǎo"],
    ["Goodbye", "再见", "Zàijiàn"],
    ["Thank you", "谢谢", "Xièxiè"],
    ["Please", "请", "Qǐng"],
    ["You're welcome (full vocab list)", "不客气", "Bú kèqi"]
  ]],
  [2, [
    ["How are you?", "你好吗？", "Nǐ hǎo ma?"],
    ["I'm fine / I'm good", "我很好", "Wǒ hěn hǎo"],
    ["Yes", "是", "Shì"],
    ["No", "不是", "Bú shì"]
  ]],
  [3, [
    ["My name is…", "我叫…", "Wǒ jiào…"],
    ["What is your name?", "你叫什么名字？", "Nǐ jiào shénme míngzi?"],
    ["Nice to meet you", "很高兴认识你", "Hěn gāoxìng rènshi nǐ"]
  ]],
  [4, [
    ["Sorry", "对不起", "Duìbùqǐ"],
    ["Excuse me", "不好意思", "Bù hǎoyìsi"],
    ["I don't understand", "我不明白", "Wǒ bù míngbái"],
    ["Good morning", "早上好", "Zǎoshang hǎo"],
    ["Good evening", "晚上好", "Wǎnshang hǎo"]
  ]],
  [6, [
    ["1", "一", "yī"],
    ["2", "二", "èr"],
    ["3", "三", "sān"],
    ["4", "四", "sì"],
    ["5", "五", "wǔ"]
  ]],
  [7, [
    ["6", "六", "liù"],
    ["7", "七", "qī"],
    ["8", "八", "bā"],
    ["9", "九", "jiǔ"],
    ["10", "十", "shí"]
  ]],
  [8, [
    ["Where is the bathroom?", "洗手间在哪里？", "Xǐshǒujiān zài nǎlǐ?"],
    ["How much is this?", "多少钱？", "Duōshǎo qián?"],
    ["Can you speak English?", "你会说英语吗？", "Nǐ huì shuō yīngyǔ ma?"],
    ["I can't speak Chinese", "我不会说中文", "Wǒ bú huì shuō zhōngwén"]
  ]]
].forEach(([w, list]) =>
  list.forEach(([en, zh, py]) =>
    C.push({
      w,
      g: "Chinese",
      q: en,
      a: zh + "\n" + py,
      kind: "zh"
    })
  )
);

add(8, "Aircraft", [
  ["F-15/E/EX", "Eagle / Strike Eagle / Eagle II · Air superiority/multirole"],
  ["F-16", "Fighting Falcon · Multirole"],
  ["F-22", "Raptor · Stealth air superiority"],
  ["F-35", "Lightning II · Stealth multirole"],
  ["A-10", "Thunderbolt II · Ground attack/CAS"],
  ["AC-130J", "Ghostrider · Ground attack/CAS"],
  ["B-1", "Lancer · Strategic bomber"],
  ["B-2", "Spirit · Stealth strategic bomber"],
  ["B-52", "Stratofortress · Strategic bomber"],
  ["E-3", "Sentry · AWACS"],
  ["E-4", "Nightwatch · Command and control"],
  ["EC-130H/J", "Compass Call / Commando Solo · Electronic warfare"],
  ["EA-37B", "Compass Call · Electronic warfare"],
  ["RC-135", "Rivet Joint · ISR"],
  ["U-2", "Dragon Lady · ISR"],
  ["U-28A", "Draco · ISR/transport"],
  ["MC-12W", "Liberty · ISR"],
  ["KC-46", "Pegasus · Aerial refueling"],
  ["KC-135", "Stratotanker · Aerial refueling"],
  ["HC-130J", "Super Hercules · SAR/transport/tanker"],
  ["MC-130J", "Commando II· Electronic warfare/transport/tanker"],
  ["C-130H/J", "Hercules / Super Hercules · Transport/airlift"],
  ["C-17", "Globemaster III · Strategic airlift"],
  ["C-5", "Galaxy · Strategic airlift"],
  ["HH-60W", "Jolly Green II · CSAR"],
  ["UH-1N", "Huey · Utility"],
  ["CV-22B", "Osprey · Special Operations"],
  ["MQ-9", "Reaper · Multi-mission UAV"],
  ["RQ-4", "Global Hawk · ISR UAV"],
  ["RQ-170", "Sentinel · ISR UAV"]
], "ac");

const R = [
  {
    w: 1,
    t: "Seven Basic Responses",
    l: [
      "Yes, Sir (Ma'am)",
      "No, Sir (Ma'am)",
      "No excuse, Sir (Ma'am)",
      "Sir (Ma'am), may I ask a question?",
      "Sir (Ma'am), may I make a statement?",
      "Sir (Ma'am), I do not understand.",
      "Sir (Ma'am), I do not know."
    ]
  },
  {
    w: 1,
    t: "POC Ranks (lowest to highest)",
    l: [
      "Cadet Second Lieutenant (C/2d Lt)",
      "Cadet First Lieutenant (C/1st Lt)",
      "Cadet Captain (C/Capt)",
      "Cadet Major (C/Maj)",
      "Cadet Lieutenant Colonel (C/Lt Col)",
      "Cadet Colonel (C/Col)"
    ]
  },
  {
    w: 2,
    t: "Air Force Enlisted Ranks",
    l: C.filter(c => c.g === "AF Enlisted")
      .map(c => c.q.replace("Air Force ", "") + ": " + c.a.split("\n")[0])
  },
  {
    w: 2,
    t: "Space Force Enlisted Ranks",
    l: C.filter(c => c.g === "SF Enlisted")
      .map(c => c.q.replace("Space Force ", "") + ": " + c.a.split("\n")[0])
  },
  {
    w: 2,
    t: "Air Force Officer Ranks",
    l: C.filter(c => c.g === "AF Officer")
      .map(c => c.q + ": " + c.a)
  },
  {
    w: 2,
    t: "Space Force Officer Ranks",
    l: C.filter(c => c.g === "SF Officer")
      .map(c => c.q + ": " + c.a)
  },
  {
    w: 3,
    t: "Missions",
    l: C.filter(c => c.g === "Missions")
      .map(c => c.q + ": " + c.a)
  },
  {
    w: 3,
    t: "Honor Code",
    l: [
      "We will not lie, steal, or cheat,",
      "nor tolerate among us anyone who does."
    ]
  },
  {
    w: 3,
    t: "Core Values",
    l: [
      "Integrity first",
      "Service before self",
      "Excellence in all we do"
    ]
  },
  {
    w: 3,
    t: "NATO Phonetic Alphabet",
    l: PHONETIC
  },
  {
    w: 4,
    t: "Air Force Song (first verse)",
    l: SONGS.af
  },
  {
    w: 4,
    t: "Space Force Song",
    l: SONGS.sf
  },
  {
    w: 6,
    t: "National Chain of Command",
    l: C.filter(c => c.g === "Chain of Command")
      .map(c => c.q + ": " + c.a)
  },
  {
    w: 6,
    t: "Counseling Levels",
    l: [
      "1. Verbal Counseling (V)",
      "2. Memorandum for Record (MFR)",
      "3. Letter of Counseling (LOC)",
      "4. Letter of Admonition (LOA)",
      "5. Letter of Reprimand (LOR)"
    ]
  },
  {
    w: 7,
    t: "Code of Conduct (Articles I–III)",
    l: [
      "#Article I",
      "I am an American, fighting in the forces which guard my country and our way of life.",
      "I am prepared to give my life in their defense.",
      "#Article II",
      "I will never surrender of my own free will. If in command, I will never surrender the members of my command while they still have the means to resist.",
      "#Article III",
      "If I am captured, I will continue to resist by all means available. I will make every effort to escape and aid others to escape. I will accept neither parole nor special favors from the enemy."
    ]
  },
  {
    w: 7,
    t: "Foundational Competencies",
    l: [
      "Developing Self",
      "Developing Others",
      "Developing Ideas",
      "Developing Organizations"
    ]
  },
  {
    w: 8,
    t: "Airman's Creed",
    l: [
      "#First Paragraph",
      "I am an American Airman.",
      "I am a Warrior.",
      "I have answered my nation's call.",
      "#Second Paragraph",
      "I am an American Airman.",
      "My mission is to fly, fight, and win.",
      "I am faithful to a proud heritage,",
      "A tradition of honor,",
      "And a legacy of valor.",
      "#Third Paragraph",
      "I am an American Airman.",
      "Guardian of freedom and justice,",
      "My nation's sword and shield,",
      "Its sentry and avenger.",
      "I defend my country with my life.",
      "#Fourth Paragraph",
      "I am an American Airman.",
      "Wingman, Leader, Warrior.",
      "I will never leave an Airman behind,",
      "I will never falter,",
      "And I will not fail!"
    ]
  },
  {
    w: 8,
    t: "ACE Key Elements",
    l: [
      "Disperse Operations",
      "Rapid Mobility",
      "Multi-Capable Airmen",
      "Prepositioned Equipment",
      "Command and Control Flexibility"
    ]
  }
];

const IMG = {
  "Chain of Command": {
    "President": "images/nationalcoc/president.webp",
    "Secretary of War": "images/nationalcoc/secwar.webp",
    "Secretary of the Air Force": "images/nationalcoc/secaf.webp",
    "Chairman of the Joint Chiefs of Staff": "images/nationalcoc/cjcs.webp",
    "Chief of Staff of the Air Force": "images/nationalcoc/csaf.webp",
    "Chief of Space Operations": "images/nationalcoc/cso.webp",
    "Air Education and Training Command/CC": "images/nationalcoc/aetc.webp",
    "Air Force Accessions Center/CC": "images/nationalcoc/accessions.webp",
    "Holm Center/CC": "images/nationalcoc/holm.webp",
    "AFROTC/CC": "images/nationalcoc/afrotc.webp"
  },
  "Chinese": {
    "My name is…": "images/nato/wojiao.webp"
  },
  "POC Ranks": {
    "POC rank #1 (lowest)": {
      uurp: "images/pocrank/uurp/uurpc-2dlt.webp",
      erb: "images/pocrank/erb/erb-2dlt.webp"
    },
    "POC rank #2": {
      uurp: "images/pocrank/uurp/uurpc-1stlt.webp",
      erb: "images/pocrank/erb/erb-1stlt.webp"
    },
    "POC rank #3": {
      uurp: "images/pocrank/uurp/uurpc-capt.webp",
      erb: "images/pocrank/erb/erb-capt.webp"
    },
    "POC rank #4": {
      uurp: "images/pocrank/uurp/uurpc-maj.webp",
      erb: "images/pocrank/erb/erb-maj.webp"
    },
    "POC rank #5": {
      uurp: "images/pocrank/uurp/uurpc-ltcol.webp",
      erb: "images/pocrank/erb/erb-ltcol.webp"
    },
    "POC rank #6 (highest)": {
      uurp: "images/pocrank/uurp/uurpc-col.webp",
      erb: "images/pocrank/erb/erb-col.webp"
    }
  },
  "Phonetic Alphabet": {
    "Phonetic for A": "images/nato/alpha.webp",
    "Phonetic for B": "images/nato/bravo.webp",
    "Phonetic for C": "images/nato/charlie.webp",
    "Phonetic for D": "images/nato/delta.webp",
    "Phonetic for E": "images/nato/echo.webp",
    "Phonetic for F": "images/nato/foxtrot.webp",
    "Phonetic for G": "images/nato/golf.webp",
    "Phonetic for H": "images/nato/hotel.webp",
    "Phonetic for I": "images/nato/india.webp",
    "Phonetic for J": "images/nato/juliet.webp",
    "Phonetic for K": "images/nato/kilo.webp",
    "Phonetic for L": "images/nato/lima.webp",
    "Phonetic for M": "images/nato/mike.webp",
    "Phonetic for N": "images/nato/november.webp",
    "Phonetic for O": "images/nato/oscar.webp",
    "Phonetic for P": "images/nato/papa.webp",
    "Phonetic for Q": "images/nato/quebec.webp",
    "Phonetic for R": "images/nato/romeo.webp",
    "Phonetic for S": "images/nato/sierra.webp",
    "Phonetic for T": "images/nato/tango.webp",
    "Phonetic for U": "images/nato/uniform.webp",
    "Phonetic for V": "images/nato/victor.webp",
    "Phonetic for W": "images/nato/whiskey.webp",
    "Phonetic for X": "images/nato/xray.webp",
    "Phonetic for Y": "images/nato/yankee.webp",
    "Phonetic for Z": "images/nato/zulu.webp"
  },
  "AF Enlisted": {
    "Air Force E-1": "images/airforcerank/e1.webp",
    "Air Force E-2": "images/airforcerank/e2.webp",
    "Air Force E-3": "images/airforcerank/e3.webp",
    "Air Force E-4": "images/airforcerank/e4.webp",
    "Air Force E-5": "images/airforcerank/e5.webp",
    "Air Force E-6": "images/airforcerank/e6.webp",
    "Air Force E-7": "images/airforcerank/e7.webp",
    "Air Force E-8": "images/airforcerank/e8.webp",
    "Air Force E-9": [
      ["images/airforcerank/e9-cmsgt.webp", "Chief Master Sergeant"],
      ["images/airforcerank/e9-ccm.webp", "Command Chief Master Sergeant"],
      ["images/airforcerank/e9-cmsaf.webp", "Chief Master Sergeant of the Air Force"]
    ]
  },
  "SF Enlisted": {
    "Space Force E-1": "images/spaceforcerank/e1.webp",
    "Space Force E-2": "images/spaceforcerank/e2.webp",
    "Space Force E-3": "images/spaceforcerank/e3.webp",
    "Space Force E-4": "images/spaceforcerank/e4.webp",
    "Space Force E-5": "images/spaceforcerank/e5.webp",
    "Space Force E-6": "images/spaceforcerank/e6.webp",
    "Space Force E-7": "images/spaceforcerank/e7.webp",
    "Space Force E-8": "images/spaceforcerank/e8.webp",
    "Space Force E-9": [
      ["images/spaceforcerank/e9-cmsgt.webp", "Chief Master Sergeant"],
      ["images/spaceforcerank/e9-cmssf.webp", "Chief Master Sergeant of the Space Force"],
      ["images/spaceforcerank/e9-seac.webp", "Senior Enlisted Advisor to the Chairman"]
    ]
  },
  "AF Officer": {
    "O-1": "images/airforcerank/o1.webp",
    "O-2": "images/airforcerank/o2.webp",
    "O-3": "images/airforcerank/o3.webp",
    "O-4": "images/airforcerank/o4.webp",
    "O-5": "images/airforcerank/o5.webp",
    "O-6": "images/airforcerank/o6.webp",
    "O-7": "images/airforcerank/o7.webp",
    "O-8": "images/airforcerank/o8.webp",
    "O-9": "images/airforcerank/o9.webp",
    "O-10": "images/airforcerank/o10.webp"
  },
  "SF Officer": {
    "O-1": "images/spaceforcerank/o1.webp",
    "O-2": "images/spaceforcerank/o2.webp",
    "O-3": "images/spaceforcerank/o3.webp",
    "O-4": "images/spaceforcerank/o4.webp",
    "O-5": "images/spaceforcerank/o5.webp",
    "O-6": "images/spaceforcerank/o6.webp",
    "O-7": "images/spaceforcerank/o7.webp",
    "O-8": "images/spaceforcerank/o8.webp",
    "O-9": "images/spaceforcerank/o9.webp",
    "O-10": "images/spaceforcerank/o10.webp"
  },
  "Aircraft": {
    "F-15/E/EX": "images/aircraft/f-15-e-ex.webp",
    "F-16": "images/aircraft/f-16.webp",
    "F-22": "images/aircraft/f-22.webp",
    "F-35": "images/aircraft/f-35.webp",
    "A-10": "images/aircraft/a-10.webp",
    "AC-130J": "images/aircraft/ac-130j.webp",
    "B-1": "images/aircraft/b-1.webp",
    "B-2": "images/aircraft/b-2.webp",
    "B-52": "images/aircraft/b-52.webp",
    "E-3": "images/aircraft/e-3.webp",
    "E-4": "images/aircraft/e-4.webp",
    "EC-130H/J": "images/aircraft/ec-130h-j.webp",
    "EA-37B": "images/aircraft/ea-37b.webp",
    "RC-135": "images/aircraft/rc-135.webp",
    "U-2": "images/aircraft/u-2.webp",
    "U-28A": "images/aircraft/u-28a.webp",
    "MC-12W": "images/aircraft/mc-12w.webp",
    "KC-46": "images/aircraft/kc-46.webp",
    "KC-135": "images/aircraft/kc-135.webp",
    "HC-130J": "images/aircraft/hc-130j.webp",
    "MC-130J": "images/aircraft/mc-130j.webp",
    "C-130H/J": "images/aircraft/c-130h-j.webp",
    "C-17": "images/aircraft/c-17.webp",
    "C-5": "images/aircraft/c-5.webp",
    "HH-60W": "images/aircraft/hh-60w.webp",
    "UH-1N": "images/aircraft/uh-1n.webp",
    "CV-22B": "images/aircraft/cv-22b.webp",
    "MQ-9": "images/aircraft/mq-9.webp",
    "RQ-4": "images/aircraft/rq-4.webp",
    "RQ-170": "images/aircraft/rq-170.webp"
  }
};

const HANGAR = {
  "F-15/E/EX": {
    cat: "Fighter and attack",
    mfr: "McDonnell Douglas, now Boeing",
    first: "1972 (F-15); 2021 (F-15EX)",
    crew: "1 (F-15C) or 2 (F-15E/EX)",
    fact: "The F-15E Strike Eagle adds a second crew member, a weapon systems officer, so it can strike ground targets as well as fight other aircraft.",
    model: "models/f-15-e-ex.glb",
    credit: {  t: "F-15E Strike Eagle - Fighter Jet - Free", by: "bohmerang", src: "https://skfb.ly/oOEoZ", lic: "CC BY-NC-SA 4.0", licUrl: "http://creativecommons.org/licenses/by-nc-sa/4.0/"},
    orbit: "40deg 72deg auto",
    spots: [
      { p: "-22m 19m -17.9m", n: "0.04m 0.06m -0.9m", t: "Twin vertical stabilizers", d: "Provides directional stability and high-alpha control." },
      { p: "31m -4.9m 20.8m", n: "-0.03m -0.003m 0.9m", t: "Conformal fuel tanks (E/EX)", d: "Adds extra internal fuel with minimal drag penalty on Strike Eagle and EX variants." },
      { p: "-25.9m -1.4m 0.17m", n: "-1m 0m 0m", t: "Twin turbofan nozzles", d: "High thrust-to-weight ratio enables rapid acceleration and high top speed." }
    ]
  },
  "F-16": {
    cat: "Fighter and attack",
    mfr: "General Dynamics, now Lockheed Martin",
    first: "1974",
    crew: "1 (2 in the two-seat model)",
    fact: "The pilot's seat is tilted back 30 degrees to help the pilot handle high g-forces.",
    model: "models/f-16.glb",
    credit: {  t: "F-16 Fighting Falcon - Fighter Jet - Free", by: "bohmerang", src: "https://skfb.ly/oOR6O", lic: "CC BY-NC-SA 4.0", licUrl: "http://creativecommons.org/licenses/by-nc-sa/4.0/"},
    orbit: "40deg 72deg auto",
    spots: [
      { p: "65m 9.6m 0.4m", n: "0.4m 0.8m 0.173m", t: "Bubble canopy", d: "Frameless design gives a wide field of view for air combat and ground attack." },
      { p: "50m -3.2m 0.2m", n: "-0.02m -0.9m -0.02m", t: "Ventral intake", d: "Under-fuselage air intake feeds the single engine cleanly at high angles of attack." },
      { p: "56m 5.4m 4.7m", n: "0.05m 0.57m 0.8m", t: "Side-stick & reclined seat", d: "30-degree seat recline and fly-by-wire side-stick help counter high-g strain." }
    ]
  },
  "F-22": {
    cat: "Fighter and attack",
    mfr: "Lockheed Martin",
    first: "1997",
    crew: "1",
    fact: "It can cruise faster than the speed of sound without using afterburner, which is called supercruise.",
    model: "models/f-22.glb",
    credit: {  t: "F-22 Raptor - Fighter Jet - Free", by: "bohmerang", src: "https://skfb.ly/oJECw", lic: "CC BY-NC-SA 4.0", licUrl: "http://creativecommons.org/licenses/by-nc-sa/4.0/" },
    orbit: "38deg 70deg auto",
    spots: [
      { p: "-27.3m 3.3m 6.8m", n: "-0.37m 0.9m 0.1m", t: "2D thrust-vectoring nozzles", d: "Deflects engine thrust vertically for tight post-stall maneuvering." },
      { p: "49m -8.9m 1.35m", n: "-2.1544822486234077e-7m -0.9m 3.64952729595429e-7m", t: "Internal weapons bays", d: "Carries missiles and precision munitions internally to preserve low radar cross-section." },
      { p: "7.7m 1.7m 42.2m", n: "0.02m 0.9m 0.01m", t: "Stealth planform & coatings", d: "Aligned edges and radar-absorbent materials reduce detection." }
    ]
  },
  "F-35": {
    cat: "Fighter and attack",
    mfr: "Lockheed Martin",
    first: "2006",
    crew: "1",
    fact: "The Air Force flies the F-35A. Other versions fly for the Marine Corps and Navy.",
    model: "models/f-35.glb",
    credit: {  t: "F-35A Lightning II", by: "shangus930", src: "https://skfb.ly/oyrLA", lic: "CC BY-NC-SA 4.0", licUrl: "http://creativecommons.org/licenses/by-nc-sa/4.0/"},
    orbit: "40deg 72deg auto",
    spots: [
      { p: "-0.9m 0.38m 0.46m", n: "0m -0.9m 0m", t: "Lift fan / internal bays", d: "F-35B uses a shaft-driven lift fan; all variants carry internal weapons for stealth." },
      { p: "-0.03m 0.6m 11.9m", n: "-0.1m -0.9m 0.18m", t: "Electro-Optical Targeting System (EOTS)", d: "Faceted under-nose sensor window supports long-range targeting and reconnaissance." },
      { p: "0.1m 1.2m -11m", n: "-0.2m 0.9m 0.28m", t: "Stealth exhaust & tail surfaces", d: "Shaped to lower infrared and radar signatures across variants." }
    ]
  },
  "A-10": {
    cat: "Fighter and attack",
    mfr: "Fairchild Republic",
    first: "1972",
    crew: "1",
    fact: "It was built around its 30 mm GAU-8 cannon, and the pilot sits in a titanium armored cockpit nicknamed the bathtub. Crews call it the Warthog.",
    model: "models/a-10.glb",
    credit: {  t: "A-10 Thunderbolt II - Free", by: "bohmerang", src: "https://skfb.ly/oLXBn", lic: "CC BY-NC-SA 4.0", licUrl: "http://creativecommons.org/licenses/by-nc-sa/4.0/"},
    orbit: "42deg 74deg auto",
    spots: [
      { p: "89m -1.8m -0.9m", n: "0.06m -0.6m 0.7m", t: "GAU-8/A 30 mm cannon", d: "Seven-barrel rotary cannon mounted along the nose centerline for close air support." },
      { p: "56.6m 19.2m -0.019m", n: "-0.02m 0.98m -0.15m", t: "Titanium 'bathtub' cockpit", d: "Heavy armor tub protects the pilot and critical flight controls from ground fire." },
      { p: "-9.6m 13.3m -14.6m", n: "0.8m 0.47m -0.2m", t: "High-mounted turbofans", d: "Positioned high and aft to shield engines from debris and reduce heat signature." }
    ]
  },
  "AC-130J": {
    cat: "Special ops and rescue",
    mfr: "Lockheed Martin",
    first: "1954 (C-130 airframe)",
    crew: "8 (2 pilots, 2 CSOs, 4 special mission aviators)",
    fact: "This gunship carries a 30 mm cannon and a 105 mm howitzer, and is built on the same airframe as the C-130 cargo plane.",
    model: "models/ac-130j.glb",
    credit: {  t: "Lockheed AC-130J Ghostrider", by: "timonfreud", src: "https://skfb.ly/6VTWB", lic: "CC BY-NC-SA 4.0", licUrl: "http://creativecommons.org/licenses/by-nc-sa/4.0/"},
    orbit: "45deg 72deg auto",
    spots: [
      { p: "-312m -192m -226m", n: "-0.9m 0.25m -0.05m", t: "Side-firing weapons & sensors", d: "Precision strike cannons and electro-optical/IR targeting suites." },
      { p: "1023m -174m -211m", n: "0.06m -0.5m -0.8m", t: "Precision strike & sensor suite", d: "Supports all-weather target acquisition and standoff precision weapons." },
      { p: "636m 70m 1080m", n: "0.4m 0.08m 0.9m", t: "Four turboprop engines", d: "Provides long loiter time and short-field capability on a C-130J airframe." }
    ]
  },
  "B-1": {
    cat: "Bomber",
    mfr: "Rockwell, now Boeing",
    first: "1974",
    crew: "4",
    fact: "Its wings sweep back for high speed and forward for slow flight and takeoff. Crews call it the Bone, from B-One.",
    model: "models/b-1.glb",
    credit: {  t: "Rockwell B-1 Lancer", by: "MaX3Dd", src: "https://skfb.ly/6TqJW", lic: "CC BY-NC-SA 4.0", licUrl: "http://creativecommons.org/licenses/by-nc-sa/4.0/"},
    orbit: "42deg 72deg auto",
    spots: [
      { p: "16.4m -2.1m -5.5m", n: "0.4m 0.8m 0.27m", t: "Variable-sweep wings", d: "Adjusts sweep angle between 15 and 67.5 degrees across flight regimes." },
      { p: "-0.3m -4.3m 11.1m", n: "0m -0.9m -0.01m", t: "Three internal bomb bays", d: "Carries a large payload of precision and standoff munitions internally." },
      { p: "12.4m -6.8m -30.9m", n: "0m 0m -1m", t: "Four afterburning turbofans", d: "Delivers high subsonic/supersonic dash speed for low-level penetration." }
    ]
  },
  "B-2": {
    cat: "Bomber",
    mfr: "Northrop Grumman",
    first: "1989",
    crew: "2",
    fact: "Only 21 were built. Its flying-wing shape helps it avoid radar.",
    model: "models/b-2.glb",
    credit: {  t: "Northrop Grumman B-2 Spirit - FREE", by: "bohmerang", src: "https://skfb.ly/oR9yV", lic: "CC BY-NC-SA 4.0", licUrl: "http://creativecommons.org/licenses/by-nc-sa/4.0/"},
    orbit: "35deg 65deg auto",
    spots: [
      { p: "3.8m 1.5m -120m", n: "0.3m 0.9m -0.2m", t: "Flying-wing planform", d: "Blended wing-body with recessed engines reduces radar signature." },
      { p: "-100m 0.2m 0.6m", n: "-0.1m 0.9m 0.08m", t: "Sawtooth trailing edge", d: "Reflects radar energy in narrow directions rather than back toward emitters." },
      { p: "-14.5m -10.4m 37.6m", n: "-0.04m -0.9m 0.09m", t: "Internal rotary launchers", d: "Houses conventional and nuclear weapons inside the central fuselage." }
    ]
  },
  "B-52": {
    cat: "Bomber",
    mfr: "Boeing",
    first: "1952",
    crew: "5",
    fact: "It entered service in the 1950s and is expected to keep flying for decades. Crews call it the BUFF.",
    model: "models/b-52.glb",
    credit: {  t: "Boeing B-52 Stratofortress", by: "bohmerang", src: "https://skfb.ly/oLo8p", lic: "CC BY-NC-SA 4.0", licUrl: "http://creativecommons.org/licenses/by-nc-sa/4.0/"},
    orbit: "45deg 74deg auto",
    spots: [
      { p: "0.00m 4.17m 11.57m", n: "0.61m 0.52m -0.60m", t: "Tall vertical fin", d: "Houses rudder control surfaces for the long-range heavy bomber." },
      { p: "10.65m -0.49m -13.14m", n: "-0.28m 0.81m -0.51m", t: "Eight wing-mounted turbofans", d: "Paired in four pods under the swept wings for intercontinental range." },
      { p: "-5.82m 0.10m -7.87m", n: "-0.02m -1.00m 0.00m", t: "Internal bay & wing pylons", d: "Carries gravity bombs, cruise missiles, and precision-guided munitions." }
    ]
  },
  "E-3": {
    cat: "Command and intel",
    mfr: "Boeing",
    first: "1972 (EC-137D); 1976 (E-3)",
    crew: "4 flight crew + 13-19 mission specialists",
    fact: "The radar dome on top is 30 feet across and rotates about once every 10 seconds.",
    model: "models/e-3.glb",
    credit: {  t: "Boeing E-3A Sentry AWACS", by: "Muhamad Mirza Arrafi", src: "https://skfb.ly/pyHBY", lic: "CC BY-NC-SA 4.0", licUrl: "http://creativecommons.org/licenses/by-nc-sa/4.0/"},
    orbit: "45deg 70deg auto",
    spots: [
      { p: "10.44m 10.86m 0.03m", n: "-0.02m 1.00m 0.00m", t: "Rotating radome", d: "30-foot-wide surveillance radar dome mounted above the aft fuselage." },
      { p: "-11.47m 3.87m 2.07m", n: "-0.04m 0.00m 1.00m", t: "Battle management cabin", d: "Mission crew consoles track airborne and surface targets and coordinate fighters." },
      { p: "-13.98m 5.48m 0.04m", n: "-0.13m 0.99m 0.08m", t: "Aerial refueling receptacle", d: "Extends endurance for long-duration airborne warning orbits." }
    ]
  },
  "E-4": {
    cat: "Command and intel",
    mfr: "Boeing",
    first: "1973",
    crew: "Up to 112 total (flight + mission crew)",
    fact: "It is built on the 747 and serves as a flying command center for the nation's leaders in an emergency.",
    model: "models/e-4.glb",
    credit: null,
    orbit: "45deg 72deg auto",
    spots: [
      { p: "0.00m 10.85m 14.30m", n: "0.00m 0.87m 0.49m", t: "Upper deck & SATCOM hump", d: "Houses command stations and hardened satellite communications gear." },
      { p: "2.74m 7.77m -17.82m", n: "0.85m 0.53m 0.00m", t: "EMP & thermal hardening", d: "Airframe and electronics are shielded against electromagnetic pulse and thermal effects." },
      { p: "2.94m 7.39m 12.04m", n: "0.91m 0.41m 0.00m", t: "Multi-deck command center", d: "Provides work, briefing, and communications spaces for senior decision-makers." }
    ]
  },
  "EC-130H/J": {
    cat: "Command and intel",
    mfr: "Lockheed Martin",
    first: "1954 (C-130 airframe)",
    crew: "Mission-dependent (typically 4+ flight/mission crew)",
    note: "The model shown is the HC-130J. The EC-130J looks almost identical, but it is covered in massive, highly distinct antenna structures.",
    fact: "The EC-130H Compass Call disrupts enemy communications, and the EC-130J Commando Solo can broadcast radio and TV from the air.",
    model: "models/hc-130j.glb",
    credit: {  t: "Lockheed Martin C-130J 'Super Hercules' ", by: "KOG_THORNS", src: "https://skfb.ly/pAXJw", lic: "CC BY-NC-SA 4.0", licUrl: "http://creativecommons.org/licenses/by-nc-sa/4.0/"},
    orbit: "45deg 72deg auto",
    spots: [
      { p: "-95.42m 98.30m -30.40m", n: "0.00m 1.00m -0.03m", t: "Electronic/broadcast antennas", d: "Configured for electronic attack or airborne broadcast missions." },
      { p: "-0.85m 204.08m -288.51m", n: "-0.52m 0.41m 0.75m", t: "Wire & blade antenna arrays", d: "Supports high-power radio/TV transmission or communications jamming." },
      { p: "31.04m 83.23m -139.29m", n: "0.73m 0.68m 0.04m", t: "Mission operator stations", d: "Controls signal jamming or media broadcast waveforms in flight." }
    ]
  },
  "EA-37B": {
    cat: "Command and intel",
    mfr: "Gulfstream (airframe) / L3Harris & BAE Systems (mission systems)",
    first: "2023",
    crew: "Mission-dependent (flight + EW crew)",
    note: "Model shown is the Gulfstream G550. The EA-37B executes tactical electromagnetic attack, jamming, and SEAD.",
    fact: "Built on a Gulfstream G550 business jet, it is replacing the EC-130H Compass Call.",
    model: "models/ea-37b/ea-37b.glb",
    credit: {  t: "Gulfstream 550", by: "DPMA", src: "https://skfb.ly/nlkjecb", lic: "CC BY-NC-SA 4.0", licUrl: "http://creativecommons.org/licenses/by-nc-sa/4.0/" },
    orbit: "42deg 72deg auto",
    spots: [
      { p: "-0.23m 4.36m 15.75m", n: "-0.21m 0.98m 0.01m", t: "Electronic warfare pods", d: "Fairings along the fuselage house standoff jamming and EW hardware." },
      { p: "-25.43m -2.13m -16.55m", n: "-0.01m 1.00m 0.02m", t: "G550 high-altitude jet airframe", d: "Flies higher and faster than legacy turboprops to reach standoff ranges." },
      { p: "-0.24m 4.55m -22.94m", n: "-0.13m 0.99m -0.05m", t: "Standoff jamming suite", d: "Disrupts enemy command, radar, and communications systems." }
    ]
  },
  "RC-135": {
    cat: "Command and intel",
    mfr: "Boeing",
    first: "1962",
    crew: "Flight crew + 20+ intelligence/mission specialists",
    fact: "Built on the same Boeing airframe family as the KC-135, the Rivet Joint collects electronic signals for intelligence.",
    model: "models/rc-135.glb",
    credit: {  t: "RC-135", by: "Tim Samedov", src: "https://skfb.ly/p8MrA", lic: "CC BY-NC-SA 4.0", licUrl: "http://creativecommons.org/licenses/by-nc-sa/4.0/"},
    orbit: "45deg 72deg auto",
    spots: [
      { p: "0.04m 1.25m 15.81m", n: "0.00m -1.00m 0.05m", t: "Chin & cheek sensor fairings", d: "Houses signals-intelligence antennas and radomes." },
      { p: "1.80m 4.09m -1.77m", n: "0.92m 0.38m 0.00m", t: "SIGINT mission workstations", d: "Operators intercept, locate, and analyze electronic emissions in real time." },
      { p: "1.51m 4.56m -11.43m", n: "0.80m 0.60m -0.04m", t: "Aft fuselage antenna arrays", d: "Supports directional reception and communications relay." }
    ]
  },
  "U-2": {
    cat: "Command and intel",
    mfr: "Lockheed",
    first: "1955",
    crew: "1",
    fact: "It flies above 70,000 feet, so the pilot wears a pressure suit much like an astronaut.",
    model: "models/u-2.glb",
    credit: {  t: "U-2 Dragonlady - FREE", by: "bohmerang", src: "https://skfb.ly/pysq6", lic: "CC BY-NC-SA 4.0", licUrl: "http://creativecommons.org/licenses/by-nc-sa/4.0/"},
    orbit: "40deg 74deg auto",
    spots: [
      { p: "8.2m 0.2m -0.57m", n: "0m 0.9m -0.09m", t: "High-aspect-ratio glider wing", d: "Long, slender wing optimized for sustained high-altitude flight." },
      { p: "-4.18m -0.69m -0.14m", n: "0.00m -1.00m 0.02m", t: "Modular sensor bays", d: "Carries optical, radar, or atmospheric sampling payloads." },
      { p: "0.02m -0.75m -3.29m", n: "0.10m -1.00m 0.01m", t: "Bicycle landing gear & pogo wheels", d: "Uses centerline gear and removable wingtip pogos that drop off after takeoff." }
    ]
  },
  "U-28A": {
    cat: "Special ops and rescue",
    mfr: "Pilatus",
    first: "1991 (PC-12 airframe)",
    crew: "4 (2 pilots, 1 CSO, 1 tactical systems operator)",
    note: "The model shown is a Pilatus PC-12.The U-28A is outfitted with intelligence, surveillance, and reconnaissance sensors.",
    fact: "Built on the Swiss Pilatus PC-12 airframe, some U-28A Dracos fly in civilian-style paint schemes instead of standard military grey to keep a low profile during discreet missions.",
    model: "models/u-28a.glb",
    credit: {  t: "pc12", by: "manilov.ap", src: "https://skfb.ly/YXDX", lic: "CC BY-NC-SA 4.0", licUrl: "http://creativecommons.org/licenses/by-nc-sa/4.0/" },
    orbit: "42deg 74deg auto",
    spots: [
      { p: "2.13m 1.18m -1.31m", n: "0.23m -0.97m -0.04m", t: "ISR sensor turret", d: "Under-fuselage optical/infrared surveillance payload." },
      { p: "-1.49m 2.66m 0.68m", n: "-0.06m 0.99m -0.11m", t: "PC-12 single-turboprop airframe", d: "Operates from short or austere runways with low acoustic signature." },
      { p: "1.15m 2.64m -0.83m", n: "-0.17m 0.98m -0.13m", t: "Communications & data-link gear", d: "Streams full-motion video and intelligence directly to ground teams." }
    ]
  },
  "MC-12W": {
    cat: "Command and intel",
    mfr: "Beechcraft",
    first: "2009",
    crew: "4",
    fact: "A converted King Air 350 business turboprop, built to give ground forces live surveillance video.",
    model: "models/mc-12w/mc-12w.glb",
    credit: {  t: "King Air 350", by: "smart1", src: "https://skfb.ly/L9CU", lic: "CC BY-NC-SA 4.0", licUrl: "http://creativecommons.org/licenses/by-nc-sa/4.0/" },
    orbit: "42deg 74deg auto",
    spots: [
      { p: "0.03m -1.12m -1.27m", n: "0.05m -1.00m 0.00m", t: "Full-motion video turret", d: "Provides real-time reconnaissance imagery to ground units." },
      { p: "-2.64m -0.53m -3.35m", n: "-0.79m -0.45m -0.43m", t: "Twin PT6A turboprops", d: "Enables quiet, fuel-efficient orbit endurance at medium altitudes." },
      { p: "-0.27m 0.60m 4.46m", n: "-0.32m 0.94m 0.10m", t: "Tactical relay & sensor suite", d: "Links airborne sensors with ground tactical operations centers." }
    ]
  },
  "KC-46": {
    cat: "Airlift and tanker",
    mfr: "Boeing",
    first: "2015",
    crew: "3 standard (up to 15 crew seats)",
    fact: "Built on the Boeing 767, it can refuel aircraft with either a boom or a hose and drogue.",
    model: "models/kc-46.glb",
    credit: {  t: "Boeing KC-46A Pegasus", by: "Muhamad Mirza Arrafi", src: "https://skfb.ly/pHWr9", lic: "CC BY-NC-SA 4.0", licUrl: "http://creativecommons.org/licenses/by-nc-sa/4.0/"},
    orbit: "45deg 72deg auto",
    spots: [
      { p: "-0.07m 2.18m -18.15m", n: "0.34m -0.91m 0.25m", t: "Fly-by-wire refueling boom", d: "Transfers fuel from the tail while wing/centerline pods offer drogue refueling." },
      { p: "-2.02m 6.12m 8.88m", n: "-0.65m 0.46m 0.61m", t: "Remote vision system (RVS)", d: "Cameras and displays let the boom operator guide refueling from the cabin." },
      { p: "-2.17m 5.86m -9.56m", n: "-0.90m 0.44m 0.00m", t: "Main-deck cargo & passenger bay", d: "Carries pallets, aeromedical patients, or passengers alongside fuel." }
    ]
  },
  "KC-135": {
    cat: "Airlift and tanker",
    mfr: "Boeing",
    first: "1956",
    crew: "3 (pilot, copilot, boom operator)",
    fact: "First delivered in the 1950s, it is still a backbone of Air Force aerial refueling.",
    model: "models/kc-135.glb",
    credit: {  t: "Boeing KC-135R Stratotanker", by: "Muhamad Mirza Arrafi", src: "https://skfb.ly/pyuR8", lic: "CC BY-NC-SA 4.0", licUrl: "http://creativecommons.org/licenses/by-nc-sa/4.0/"},
    orbit: "45deg 72deg auto",
    spots: [
      { p: "-0.12m 1.77m -12.83m", n: "-0.34m -0.76m -0.55m", t: "Flying boom station", d: "Boom operator views receivers from the rear compartment." },
      { p: "-0.06m 1.03m 0.92m", n: "0.00m -1.00m 0.00m", t: "Internal fuel tanks", d: "Large fuselage and wing tanks supply fuel for long-range air bridges." },
      { p: "0.03m 4.41m 15.61m", n: "0.15m 0.88m 0.45m", t: "Avionics & cockpit upgrades", d: "Modernized glass cockpit and navigation systems keep the fleet flying." }
    ]
  },
  "HC-130J": {
    cat: "Special ops and rescue",
    mfr: "Lockheed Martin",
    first: "1954 (C-130 airframe); 2010 (HC-130J)",
    crew: "Mission-dependent (flight crew + rescue/load crew)",
    fact: "Your guide calls it the Super Hercules, the name for the whole C-130J family. The HC-130J is the rescue version, called the Combat King II, which refuels rescue helicopters in the air and drops rescue teams.",
    model: "models/hc-130j.glb",
    credit: {  t: "Lockheed Martin C-130J 'Super Hercules' ", by: "KOG_THORNS", src: "https://skfb.ly/pAXJw", lic: "CC BY-NC-SA 4.0", licUrl: "http://creativecommons.org/licenses/by-nc-sa/4.0/"},
    orbit: "45deg 72deg auto",
    spots: [
      { p: "-113.46m 84.18m -76.82m", n: "0.00m -1.00m -0.09m", t: "Wing refueling pod", d: "Enables helicopter air-to-air refueling." },
      { p: "186.83m 87.75m -57.73m", n: "0.06m -1.00m -0.05m", t: "Port wing drogue station", d: "Supports simultaneous or flexible helicopter refueling orbits." },
      { p: "-0.90m 59.39m -235.43m", n: "-0.03m -0.92m -0.39m", t: "Rear ramp & pararescue drop", d: "Deploys pararescuemen and rescue equipment into austere sites." }
    ]
  },
  "MC-130J": {
    cat: "Special ops and rescue",
    mfr: "Lockheed Martin",
    first: "1954 (C-130 airframe); 2011 (MC-130J)",
    crew: "5 (2 pilots, 1 CSO, 2 loadmasters)",
    note: "The model shown is the HC-130J. The MC-130J looks almost identical, so use the role to tell them apart.",
    fact: "The Commando II flies special operations teams and supplies into hostile areas and can refuel helicopters.",
    model: "models/hc-130j.glb",
    credit: {  t: "Lockheed Martin C-130J 'Super Hercules' ", by: "KOG_THORNS", src: "https://skfb.ly/pAXJw", lic: "CC BY-NC-SA 4.0", licUrl: "http://creativecommons.org/licenses/by-nc-sa/4.0/"},
    orbit: "45deg 72deg auto",
    spots: [
      { p: "0.38m 28.84m 202.38m", n: "0.14m -0.93m 0.33m", t: "Terrain-following radar nose", d: "Supports low-level night and adverse-weather infiltration." },
      { p: "141.67m 85.67m -71.19m", n: "0.06m -1.00m -0.07m", t: "Aerial refueling pods", d: "Refuels special operations helicopters and tiltrotors." },
      { p: "1.77m 65.49m -249.43m", n: "0.02m -0.92m -0.40m", t: "Low-level cargo & team drop", d: "Delivers special forces and resupply via ramp or airdrop." }
    ]
  },
  "C-130H/J": {
    cat: "Airlift and tanker",
    mfr: "Lockheed Martin",
    first: "1954",
    crew: "3-5 (varies by variant and mission)",
    fact: "The C-130 design has been in production since the 1950s, longer than any other military aircraft.",
    model: "models/c-130h.glb",
    credit: {  t: "Lockheed C-130 Hercules", by: "mgg8", src: "https://skfb.ly/pPPvp", lic: "CC BY-NC-SA 4.0", licUrl: "http://creativecommons.org/licenses/by-nc-sa/4.0/" },
    orbit: "45deg 72deg auto",
    spots: [
      { p: "-0.08m 2.85m -10.14m", n: "0.00m -0.92m -0.40m", t: "Rear cargo ramp", d: "Allows vehicle roll-on/roll-off and airdrop operations." },
      { p: "-10.13m 4.00m 5.92m", n: "0.13m -0.72m 0.68m", t: "Four turboprop engines", d: "Provides strong short-takeoff and landing performance on rough strips." },
      { p: "4.07m 4.59m -12.76m", n: "0.04m 0.99m 0.09m", t: "High-wing tactical airframe", d: "Keeps cargo floor low to the ground and propellers clear of obstacles." }
    ]
  },
  "C-17": {
    cat: "Airlift and tanker",
    mfr: "McDonnell Douglas, now Boeing",
    first: "1991",
    crew: "3 (2 pilots, 1 loadmaster)",
    fact: "It can carry an M1 Abrams tank and land on short runways.",
    model: "models/c-17.glb",
    credit: { t: "C-17A Globemaster III", by: "VTX", src: "https://skfb.ly/pMPSY", lic: "CC BY-NC-SA 4.0", licUrl: "https://creativecommons.org/licenses/by-nc-sa/4.0/" },
    orbit: "45deg 70deg auto",
    spots: [
      { p: "0.09m -6.9m 14.28m", n: "0m -0.97m 0.2m", t: "Cargo bay", d: "Holds up to 170,900 lb (77,519 kg) with a 2,400 NM range at ~450 knots (Mach 0.74)." },
      { p: "14.9m -5.8m -1.6m", n: "0.9m -0.37m 0.23m", t: "Rear ramp & thrust reversers", d: "Enables rapid backing/short-field stops and heavy vehicle roll-on/roll-off." },
      { p: "-18m -4.6m 2.7m", n: "0.05m -0.9m -0.02m", t: "Winglets & blown-flap wing", d: "Boosts lift and handling for steep approaches into short runways." }
    ]
  },
  "C-5": {
    cat: "Airlift and tanker",
    mfr: "Lockheed",
    first: "1968",
    crew: "7 (2 pilots, 2 flight engineers, 3 loadmasters)",
    fact: "One of the largest aircraft in the world, built to carry very large cargo over long distances.",
    model: "models/c-5.glb",
    credit: {  t: "Lockheed Martin C-5b Galaxy", by: "piggyrockstarYT", src: "https://skfb.ly/pQCoG", lic: "CC BY-NC-SA 4.0", licUrl: "http://creativecommons.org/licenses/by-nc-sa/4.0/" },
    orbit: "45deg 72deg auto",
    spots: [
      { p: "30.32m 5.10m -0.20m", n: "0.53m 0.84m -0.10m", t: "Visor nose & ramp", d: "Opens at both ends for drive-through outsize cargo loading." },
      { p: "-0.38m -3.86m -3.79m", n: "0.88m -0.47m 0.00m", t: "28-wheel landing gear", d: "Distributes heavy outsize loads to operate from standard airfields." },
      { p: "-7.05m 5.11m -1.78m", n: "0.03m 0.80m -0.60m", t: "Upper & lower cargo decks", d: "Accommodates oversize equipment above and troop seating or cargo below." }
    ]
  },
  "HH-60W": {
    cat: "Special ops and rescue",
    mfr: "Sikorsky",
    first: "2019",
    crew: "4-5 (pilots, flight engineer, aerial gunners/para-rescue support)",
    fact: "The Jolly Green II replaces the HH-60G Pave Hawk for combat search and rescue, and carries on the name of the Jolly Green Giant rescue helicopters of the Vietnam War.",
    model: "models/hh-60w/hh-60w.glb",
    credit: {  t: "HH-60W", by: "Fabbri", src: "https://skfb.ly/oSyVH", lic: "CC BY-NC-SA 4.0", licUrl: "http://creativecommons.org/licenses/by-nc-sa/4.0/" },
    orbit: "40deg 75deg auto",
    spots: [
      { p: "-0.01m 0.62m 0.33m", n: "-0.06m 0.99m -0.09m", t: "Main rotor & rescue hoist", d: "Supports vertical lift and personnel recovery." },
      { p: "-0.23m 0.11m 1.43m", n: "-0.99m 0.00m 0.16m", t: "Retractable refueling probe", d: "Allows aerial refueling for extended combat rescue range." },
      { p: "0.12m 0.23m -0.17m", n: "0.82m 0.03m -0.57m", t: "Expanded fuel & cabin capacity", d: "Holds more fuel than the HH-60G for longer reach and survival gear." }
    ]
  },
  "UH-1N": {
    cat: "Special ops and rescue",
    mfr: "Bell",
    first: "1969",
    crew: "3-4",
    fact: "Known as the Twin Huey, it moves people and supplies and supports security of missile fields.",
    model: "models/uh-1n.glb",
    credit: {  t: "Bell UH-1N Twin Huey", by: "helijah", src: "https://skfb.ly/6WOCr", lic: "CC BY-NC-SA 4.0", licUrl: "http://creativecommons.org/licenses/by-nc-sa/4.0/" },
    orbit: "40deg 75deg auto",
    spots: [
      { p: "-4.99m 0.80m -0.09m", n: "-0.78m 0.60m -0.16m", t: "Twin-engine rotor system", d: "Provides twin-turbine redundancy over the original single-engine Huey." },
      { p: "4.28m 1.57m -0.67m", n: "0.42m 0.91m 0.00m", t: "Tail rotor boom", d: "Counters main rotor torque and provides yaw control." },
      { p: "-5.85m -1.06m 1.19m", n: "-0.20m 0.00m 0.98m", t: "Sliding cabin doors", d: "Allows fast loading of crews, supplies, or defensive mounts." }
    ]
  },
  "CV-22B": {
    cat: "Special ops and rescue",
    mfr: "Bell Boeing",
    first: "1989 (V-22)",
    crew: "4 (2 pilots, 2 special mission aviators)",
    fact: "A tiltrotor: its rotors tilt up to take off like a helicopter and forward to fly like an airplane.",
    model: "models/cv-22b.glb",
    credit: {  t: "Bell Boeing V-22 Osprey Military Helicopter", by: "Muhamad Mirza Arrafi", src: "https://skfb.ly/psTXv", lic: "CC BY-NC-SA 4.0", licUrl: "http://creativecommons.org/licenses/by-nc-sa/4.0/" },
    orbit: "42deg 73deg auto",
    spots: [
      { p: "258.20m 177.45m -66.94m", n: "-0.22m -0.13m -0.97m", t: "Tiltrotor nacelle", d: "Rotates between vertical helicopter mode and horizontal airplane mode." },
      { p: "6.02m 42.70m -269.97m", n: "0.16m -0.19m -0.97m", t: "Terrain-following radar nose", d: "Supports low-altitude night and bad-weather special operations." },
      { p: "-231.83m 169.46m -24.40m", n: "0.04m 0.99m 0.10m", t: "Proprotor & wing fold", d: "Combines high cruise speed with vertical takeoff and landing." }
    ]
  },
  "MQ-9": {
    cat: "Drone",
    mfr: "General Atomics",
    first: "2001",
    crew: "2 on the ground (pilot and sensor operator)",
    fact: "There is no one on board. Its crew flies it from a ground control station, sometimes from the other side of the world.",
    model: "models/mq-9.glb",
    credit: {  t: "MQ-9 Reaper", by: "Tyler V Howell", src: "https://skfb.ly/6RtWo", lic: "CC BY-NC-SA 4.0", licUrl: "http://creativecommons.org/licenses/by-nc-sa/4.0/" },
    orbit: "40deg 74deg auto",
    spots: [
      { p: "-2.75m 0.05m -0.05m", n: "-0.50m 0.54m -0.67m", t: "Pusher turboprop & V-tail", d: "Rear-mounted propeller and inverted V-tail layout." },
      { p: "1.57m -0.50m 0.00m", n: "0.52m -0.85m -0.06m", t: "Multi-spectral targeting ball", d: "Stabilized electro-optical/infrared camera and laser designator." },
      { p: "2.17m 0.23m -0.01m", n: "0.24m 0.97m -0.08m", t: "SATCOM data-link dome", d: "Enables beyond-line-of-sight control via satellite." }
    ]
  },
  "RQ-4": {
    cat: "Drone",
    mfr: "Northrop Grumman",
    first: "1998",
    crew: "0 on board (3 remote ground operators)",
    fact: "It can fly at about 60,000 feet for more than 30 hours at a time.",
    model: "models/rq-4.glb",
    credit: {  t: "Northrop Grumman RQ-4B Global Hawk", by: "mgg8", src: "https://skfb.ly/pR7VD", lic: "CC BY-NC-SA 4.0", licUrl: "http://creativecommons.org/licenses/by-nc-sa/4.0/" },
    orbit: "42deg 72deg auto",
    spots: [
      { p: "0.04m 2.68m 6.48m", n: "0.03m 0.86m 0.51m", t: "Nose radome & long wings", d: "High-endurance airframe built for long-range ISR." },
      { p: "-0.09m 2.40m 0.90m", n: "-0.02m 1.00m -0.07m", t: "Dorsal SATCOM radome", d: "Maintains satellite command and sensor data relay at high altitude." },
      { p: "-0.03m 0.65m -3.64m", n: "-0.04m -1.00m 0.00m", t: "Wide-area radar & EO/IR suite", d: "Surveys large regions persistently from high altitude." }
    ]
  },
  "RQ-170": {
    cat: "Drone",
    mfr: "Lockheed Martin",
    first: "2005 (publicly reported)",
    crew: "0 on board (remote ground control)",
    fact: "Few details about this stealth drone are public.",
    model: "models/rq-170/rq-170.glb",
    credit: {  t: "RQ_170_Sentinel", by: "Viktor_", src: "https://skfb.ly/prrE6", lic: "CC BY-NC-SA 4.0", licUrl: "http://creativecommons.org/licenses/by-nc-sa/4.0/" },
    orbit: "38deg 70deg auto",
    spots: [
      { p: "1.77m 0.08m -2.18m", n: "0.25m 0.96m -0.09m", t: "Tailless stealth planform", d: "Low-observable flying-wing profile." },
      { p: "-3.82m 1.22m -0.13m", n: "-0.03m 0.98m -0.20m", t: "Flush sensor & antenna apertures", d: "Blended openings help preserve low-observable geometry." },
      { p: "2.67m 0.03m -0.05m", n: "0.04m 1.00m 0.00m", t: "Shielded rear exhaust", d: "Designed to reduce rear thermal and radar signatures." }
    ]
  }
};