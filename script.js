/**
 * FOOTBALL SPY - لعبة تخمين الجاسوس في عالم كرة القدم
 * الإصدار 3.0 - مع عشوائية تامة وزر تغيير السؤال
 */

// ========== قائمة أسئلة المزاد ==========
const auctionQuestions = [
    "تقدر تقول كام لاعب لعب في ريال مدريد من سنة 2000 لـ 2026؟",
    "تقدر تقول كام لاعب حالي في ريال مدريد؟",
    "تقدر تقول كام لاعب أفريقي لعب في ريال مدريد؟",
    "تقدر تقول كام لاعب برتغالي لعب في ريال مدريد؟",
    "تقدر تقول كام لاعب فرنسي لعب في ريال مدريد؟",
    "تقدر تقول كام لاعب ألماني لعب في ريال مدريد؟",
    "تقدر تقول كام لاعب إنجليزي لعب في ريال مدريد؟",
    "تقدر تقول كام لاعب إيطالي لعب في ريال مدريد؟",
    "تقدر تقول كام لاعب برازيلي لعب في ريال مدريد？",
    "تقدر تقول كام لاعب أرجنتيني لعب في ريال مدريد؟",
    "تقدر تقول كام لاعب هولندي لعب في ريال مدريد？",
    "تقدر تقول كام لاعب كسب دوري الأبطال مع ريال مدريد؟",
    "تقدر تقول كام لاعب سجل أكثر من 100 هدف في ريال مدريد؟",
    "تقدر تقول كام لاعب لعب أكثر من 500 مباراة مع ريال مدريد？",
    "تقدر تقول كام لاعب كان قائداً لريال مدريد؟",
    "تقدر تقول كام لاعب لعب في ريال مدريد وبرشلونة معاً؟",
    "تقدر تقول كام لاعب لعب في ريال مدريد وأتلتيكو مدريد معاً؟",
    "تقدر تقول كام لاعب لعب في ريال مدريد ويوفنتوس معاً؟",
    "تقدر تقول كام لاعب لعب في ريال مدريد ومانشستر يونايتد معاً؟",
    "تقدر تقول كام لاعب لعب في ريال مدريد وبايرن ميونخ معاً؟",
    "تقدر تقول كام لاعب لعب في برشلونة من سنة 2000 لـ 2026？",
    "تقدر تقول كام لاعب حالي في برشلونة؟",
    "تقدر تقول كام لاعب هولندي لعب في برشلونة？",
    "تقدر تقول كام لاعب فرنسي لعب في برشلونة؟",
    "تقدر تقول كام لاعب برازيلي لعب في برشلونة？",
    "تقدر تقول كام لاعب أرجنتيني لعب في برشلونة？",
    "تقدر تقول كام لاعب كسب دوري الأبطال مع برشلونة？",
    "تقدر تقول كام لاعب سجل أكثر من 100 هدف في برشلونة？",
    "تقدر تقول كام لاعب لعب أكثر من 500 مباراة مع برشلونة？",
    "تقدر تقول كام لاعب كان قائداً لبرشلونة？",
    "تقدر تقول كام لاعب لعب في برشلونة وأتلتيكو مدريد معاً？",
    "تقدر تقول كام لاعب لعب في برشلونة وباريس سان جيرمان معاً？",
    "تقدر تقول كام لاعب لعب في برشلونة وليفربول معاً？",
    "تقدر تقول كام لاعب لعب في برشلونة وتشيلسي معاً？",
    "تقدر تقول كام لاعب لعب في برشلونة ومانشستر سيتي معاً？",
    "تقدر تقول كام لاعب لعب في برشلونة وميلان معاً？",
    "تقدر تقول كام لاعب لعب في برشلونة وإنتر معاً？",
    "تقدر تقول كام لاعب لعب في برشلونة وآرسنال معاً？",
    "تقدر تقول كام لاعب لعب في برشلونة وبايرن ميونخ معاً？",
    "تقدر تقول كام لاعب لعب في برشلونة وليون معاً？",
    "تقدر تقول كام لاعب لعب في مانشستر يونايتد وليفربول معاً？",
    "تقدر تقول كام لاعب لعب في مانشستر يونايتد ومانشستر سيتي معاً？",
    "تقدر تقول كام لاعب لعب في أرسنال وتشيلسي معاً؟",
    "تقدر تقول كام لاعب لعب في ليفربول وتشيلسي معاً؟",
    "تقدر تقول كام لاعب لعب في توتنهام وآرسنال معاً؟",
    "تقدر تقول كام لاعب لعب في إيفرتون وليفربول معاً？",
    "تقدر تقول كام لاعب كسب الدوري الإنجليزي 3 مرات أو أكثر؟",
    "تقدر تقول كام لاعب كسب الدوري الإنجليزي مع ناديين مختلفين؟",
    "تقدر تقول كام لاعب سجل أكثر من 100 هدف في الدوري الإنجليزي؟",
    "تقدر تقول كام لاعب لعب أكثر من 500 مباراة في الدوري الإنجليزي？"
];

// ========== الدفعة الأولى (1-100): أساطير العالم ==========
const playersBatch1 = [
    "ليونيل ميسي", "كريستيانو رونالدو", "دييغو مارادونا", "بيليه", "زين الدين زيدان",
    "يوهان كرويف", "فرانز بيكنباور", "رونالدينيو", "رونالدو البرازيلي", "ريفالدو",
    "كاكا", "زلاتان إبراهيموفيتش", "واين روني", "ستيفن جيرارد", "فرانك لامبارد",
    "أندريا بيرلو", "باولو مالديني", "فابيو كانافارو", "أليساندرو نيستا", "جيانلويجي بوفون",
    "لويس فيغو", "راؤول غونزاليس", "إيكر كاسياس", "تشافي هيرنانديز", "أندريس إنييستا",
    "سيرجيو راموس", "كارليس بويول", "فيليب لام", "باستيان شفاينشتايغر", "ميروسلاف كلوزه",
    "توماس مولر", "مانويل نوير", "آريين روبن", "ويسلي سنايدر", "كلارنس سيدورف",
    "باتريك كلايفرت", "دينيس بيركامب", "مارك أوفرمارس", "إدغار ديفيدز", "رود فان نيستلروي",
    "رود خوليت", "فرانك ريكارد", "ماركو فان باستن", "ياب ستام", "نايجل دي يونغ",
    "ديرك كاوت", "رافاييل فان در فارت", "جورجينيو فينالدوم", "ممفيس ديباي", "دالي بليند"
];

// ========== الدفعة الثانية (101-200): نجوم الدوري الإنجليزي ==========
const playersBatch2 = [
    "إيرلينغ هالاند", "محمد صلاح", "كيفين دي بروين", "فيل فودين", "بوكايو ساكا",
    "مارتين أوديغارد", "ديكلان رايس", "كاي هافيرتس", "ماركوس راشفورد", "برونو فرنانديز",
    "هاري كين", "سون هيونغ مين", "جيمس ماديسون", "ريتشارليسون", "كريستيان روميرو",
    "فيرجيل فان دايك", "أليسون بيكر", "ترينت ألكسندر أرنولد", "أندرو روبرتسون", "داروين نونيز",
    "كودي غاكبو", "لويس دياز", "دومينيك سوبوسلاي", "أليكسيس ماك أليستير", "جاك غريليش",
    "جيريمي دوكو", "جوليان ألفاريز", "إيدرسون", "جون ستونز", "روبين دياز",
    "مانويل أكانجي", "ناثان أكي", "كايل ووكر", "ريكو لويس", "ماتيو كوفاتشيتش",
    "كالفين فيليبس", "أوسكار بوب", "غابرييل جيسوس", "غابرييل مارتينيلي", "لياندرو تروسار",
    "إيدي نكيتياه", "ريس نيلسون", "فابيو فييرا", "إيميل سميث رووي", "جورجينيو"
];

// ========== الدفعة الثالثة (201-300): نجوم الدوري الإسباني ==========
const playersBatch3 = [
    "جود بيلينغهام", "فينيسيوس جونيور", "رودريغو غوس", "إدواردو كامافينغا", "أوريلين تشواميني",
    "تيبو كورتوا", "أنطونيو روديغر", "إيدير ميليتاو", "دافيد ألابا", "ناتشو فيرنانديز",
    "فيرلاند ميندي", "فران غارسيا", "لوكاس فاسكيز", "داني كارفاخال", "أردا غولر",
    "براهيم دياز", "خوسيلو", "إندريك", "كيليان مبابي", "روبرت ليفاندوفسكي",
    "بيدري", "غافي", "لامين يامال", "فيران توريس", "جواو فيليكس",
    "إلكاي غوندوغان", "فرينكي دي يونغ", "مارك أندريه تير شتيغن", "رونالد أراوخو", "جول كوندي",
    "أليخاندرو بالدي", "ماركوس ألونسو", "سيرجي روبيرتو", "إينيغو مارتينيز", "أندرياس كريستنسن",
    "باو كوبارسي", "فيرمين لوبيز", "فيتور روكي", "مارك جويو", "أنسو فاتي"
];

// ========== الدفعة الرابعة (301-400): نجوم الدوري الإيطالي ==========
const playersBatch4 = [
    "لوتارو مارتينيز", "نيكولو باريلا", "ماركوس تورام", "هاكان تشالهان أوغلو", "يان سومر",
    "أليساندرو باستوني", "بنجامين بافار", "ستيفان دي فري", "فرانشيسكو أتشيربي", "ماتيو دارميان",
    "دينزل دومفريس", "فيديريكو ديماركو", "رافائيل لياو", "مايك مينيان", "تيو هرنانديز",
    "كريستيان بوليسيتش", "روبن لوفتوس تشيك", "صامويل تشوكويزي", "دوسان فلاهوفيتش", "فيديريكو كييزا",
    "أدريان رابيو", "مانويل لوكاتيلي", "فويتشيك شتشيسني", "غليسون بريمر", "فيكتور أوسيمين",
    "خفيتشا كفاراتسخيليا", "بيوتر زيلينسكي", "جيوفاني دي لورينزو", "أمير رحماني", "باولو ديبالا",
    "لورينزو بيليغريني", "روميلو لوكاكو", "تامي أبراهام", "كريس سمولينغ", "سيرجي ميلينكوفيتش سافيتش"
];

// ========== الدفعة الخامسة (401-500): نجوم الدوري الألماني ==========
const playersBatch5 = [
    "هاري كين", "جمال موسيالا", "ليروي ساني", "كينغسلي كومان", "سيرج غنابري",
    "يوزوا كيميش", "ليون غوريتسكا", "دايوت أوباميكانو", "كيم مين جاي", "ألفونسو ديفيز",
    "رابيو غويريرو", "نوساير مزراوي", "كونراد لايمر", "نيكلاس فولكروغ", "جوليان براندت",
    "ماركو رويس", "كاريم أديمي", "دونييل مالين", "غريغور كوبل", "نيكو شلوتربيك",
    "فلوريان فيرتز", "جرانيت تشاكا", "باتريك شيك", "فيكتور بونيفاس", "يوناس هوفمان",
    "تشافي سيمونز", "تيمو فيرنر", "كريستوفر نكونكو", "داني أولمو", "بنجامين سيسكو",
    "لويس أوبيندا", "يوسف بولسن", "أندريه سيلفا", "كيفن تراب", "روبين كوخ"
];

// ========== الدفعة السادسة (501-600): نجوم الدوري الفرنسي ==========
const playersBatch6 = [
    "جيانلويجي دوناروما", "كيلور نافاس", "سيرخيو ريكو", "أشرف حكيمي", "نوردي موكيلي",
    "ماركينيوس", "ميلان شكرينيار", "بريسنيل كيمبيمبي", "دانيلو بيريرا", "خوان بيرنات",
    "نونو مينديز", "ماركو فيراتي", "فابيان رويز", "فيتينيا", "كارلوس سولير",
    "وارن زائير إيمري", "إسماعيل بن ناصر", "لياندرو باريديس", "برادلي باركولا", "غونسالو راموس",
    "هوجو إيتيكي", "إبراهيما مباي", "باو لوبيز", "روبين بلانكو", "شانسيل مبيمبا",
    "ليوناردو باليردي", "صامويل غيغو", "أمين حارث", "جوردان فيريتو", "جيفري كوندوغبيا",
    "فالنتين رونجيه", "جوناتان كلوس", "ناصر شادلي", "فيتورينو هيلتون", "سيرو غيراسي"
];

// ========== الدفعة السابعة (601-700): نجوم هولندا والبرتغال وبلجيكا ==========
const playersBatch7 = [
    "فرينكي دي يونغ", "ماتياس دي ليخت", "دينزل دومفريس", "ستيفن بيرغوين", "ديفي كلاسن",
    "جورجينيو فينالدوم", "دالي بليند", "يان فيرتونغن", "توبي ألدرفيريلد", "ريان جرافينبيرخ",
    "يوريان تيمبير", "جيريمي فريمبونغ", "برناردو سيلفا", "جواو كانسيلو", "روبين دياز",
    "نونو مينديز", "ديوغو جوتا", "جواو فيليكس", "رافاييل لياو", "روبين نيفيز",
    "ماتيوس نونيس", "أندريه سيلفا", "غونسالو راموس", "باولينيا", "جواو بالينيا",
    "دانيلو بيريرا", "بيبي", "روي باتريسيو", "ديوغو كوستا", "جوزيه سا",
    "كيفين دي بروين", "إيدين هازارد", "يوري تيليمانس", "يانيك كاراسكو", "دريس ميرتنز",
    "روميلو لوكاكو", "ميشي باتشوايي", "توماس فيرمايلين", "ووت فيسيل", "سيمون مينيوليه"
];

// ========== الدفعة الثامنة (701-800): نجوم إفريقيا والعرب ==========
const playersBatch8 = [
    "محمد صلاح", "رياض محرز", "حكيم زياش", "أشرف حكيمي", "ياسين بونو",
    "سفيان أمرابط", "نايف أكرد", "ساديو ماني", "كاليدو كوليبالي", "إدواردو ميندي",
    "إدريسا غي", "فيكتور أوسيمين", "بيير إيميريك أوباميانغ", "نيكولاس بيبي", "ويلفريد زاها",
    "إريك بايلي", "موسى ماريغا", "ديدييه دروغبا", "صامويل إيتو", "مايكل إيسيان",
    "جون أوبي ميكيل", "جاي جاي أوكوشا", "نوانكو كانو", "أسامواه جيان", "سولومون كالو",
    "يوسف بلايلي", "إسلام سليماني", "فرانك كيسيه", "سيكو فوفانا", "موسى سيسوكو",
    "سالم الدوسري", "فهد المولد", "نواف العقيدي", "ياسر الشهراني", "علي البليهي"
];

// ========== الدفعة التاسعة (801-900): نجوم أمريكا الجنوبية ==========
const playersBatch9 = [
    "إيميليانو مارتينيز", "كريستيان روميرو", "ليساندرو مارتينيز", "نيكولاس أوتامندي", "ماركوس أكونيا",
    "رودريغو دي بول", "جيوفاني لو سيلسو", "لياندرو باريديس", "أنجيل دي ماريا", "لاوتارو مارتينيز",
    "باولو ديبالا", "خواكين كوريا", "أليكسيس ماك أليستير", "إنزو فرنانديز", "جوليان ألفاريز",
    "أليسون بيكر", "إيدرسون", "ماركينيوس", "تياغو سيلفا", "إيدير ميليتاو",
    "بريمير", "أليكس تيليس", "دانيلو", "كاسيميرو", "فابينيو",
    "برونو غيمارايش", "لوكاس باكيتا", "جواو غوميز", "رافينيا", "أنتوني",
    "غابرييل جيسوس", "غابرييل مارتينيلي", "ريشارليسون", "رودريغو", "فينيسيوس جونيور",
    "نيمار جونيور", "لويس سواريز", "إدينسون كافاني", "داروين نونيز", "فيديريكو فالفيردي"
];

// ========== الدفعة العاشرة (901-1000): لاعبون متنوعون ==========
const playersBatch10 = [
    "جود بيلينغهام", "إيرلينغ هالاند", "كيليان مبابي", "إدواردو كامافينغا", "أوريلين تشواميني",
    "جمال موسيالا", "بيدري", "غافي", "لامين يامال", "أنسو فاتي",
    "يوسفا موكوكو", "كريم أديمي", "دونييل مالين", "كودي غاكبو", "ريان جرافينبيرخ",
    "يوريان تيمبير", "جيريمي فريمبونغ", "فكتور بونيفاس", "راندال كولو مواني", "ماركوس تورام",
    "كريستوفر نكونكو", "دوشان فلاهوفيتش", "ماتيس تيل", "بريان ساراغوستا", "توني كروس",
    "لوكا مودريتش", "ماركو فيراتي", "كريستيان إريكسن", "هنريك مخيتاريان", "أداما تراوري",
    "جيرارد ديولوفيو", "دينيس سواريز", "مارك روكا", "سيرجي غوميز", "إريك غارسيا",
    "لوكاس دينييه", "بنجامين مندي", "دافيد زاباتا", "لويس ألبرتو", "غونسالو غيديس",
    "ألكسندر غولوفين", "مالكوم", "هيكتور بيليرين", "أليكس غريمالدو", "خوسيه غايا"
];

// دمج جميع الدفعات
const footballPlayersList = [
    ...playersBatch1, ...playersBatch2, ...playersBatch3, ...playersBatch4,
    ...playersBatch5, ...playersBatch6, ...playersBatch7, ...playersBatch8,
    ...playersBatch9, ...playersBatch10
];

// إزالة التكرار
const uniquePlayersList = [...new Set(footballPlayersList)];

// ========== حالة اللعبة ==========
let gameState = {
    currentMode: null,
    players: [],
    spies: [],
    spyCount: 1,
    currentPlayerIndex: 0,
    roundScores: {},
    roundPoints: {},
    totalScores: {},
    spySecretPlayer: null,
    allPlayersList: uniquePlayersList,
    currentAccusations: {},
    spyGuessResult: null,
    timer: null,
    timeLeft: 30,
    selectedTimerDuration: 30,
    readyTimeLeft: 3,
    isPaused: false,
    currentBid: null,
    currentWinner: null,
    questionPairs: [],
    currentQuestionIndex: 0,
    currentSecretCode: null,
    player1: '',
    player2: '',
    player1SecretPlayer: '',
    player2SecretPlayer: '',
    current1v1Step: 0,
    winner1v1: null,
    hasSavedNames: false,
    savedPlayersForModes: { guess: [], auction: [] },
    savedSpyCount: 1,
    changePlayer1Count: 3,
    changePlayer2Count: 3
};

// ========== دوال مساعدة ==========
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => screen.classList.remove('active'));
    const targetScreen = document.getElementById(screenId);
    if (targetScreen) targetScreen.classList.add('active');
    
    const exitBtn = document.getElementById('globalExitBtn');
    const hideScreens = ['splashScreen', 'modeScreen', 'setupScreen', 'setup1v1Screen', 'resultScreen'];
    if (hideScreens.includes(screenId)) {
        if (exitBtn) exitBtn.style.display = 'none';
    } else {
        if (exitBtn) exitBtn.style.display = 'flex';
    }
}

function showPopup(message, onClose = null) {
    const popup = document.getElementById('popupOverlay');
    const popupMessage = document.getElementById('popupMessage');
    popupMessage.textContent = message;
    popup.classList.add('active');
    const closeBtn = document.getElementById('popupCloseBtn');
    const newCloseBtn = closeBtn.cloneNode(true);
    closeBtn.parentNode.replaceChild(newCloseBtn, closeBtn);
    newCloseBtn.addEventListener('click', () => {
        popup.classList.remove('active');
        if (onClose) onClose();
    });
}

function showSaveNamesPopup(onConfirm, onCancel) {
    const overlay = document.getElementById('saveNamesOverlay');
    overlay.style.display = 'flex';
    const yesBtn = document.getElementById('saveNamesYesBtn');
    const noBtn = document.getElementById('saveNamesNoBtn');
    const newYesBtn = yesBtn.cloneNode(true);
    const newNoBtn = noBtn.cloneNode(true);
    yesBtn.parentNode.replaceChild(newYesBtn, yesBtn);
    noBtn.parentNode.replaceChild(newNoBtn, noBtn);
    newYesBtn.onclick = () => {
        overlay.style.display = 'none';
        if (onConfirm) onConfirm();
    };
    newNoBtn.onclick = () => {
        overlay.style.display = 'none';
        if (onCancel) onCancel();
    };
}

function showExitConfirmPopup() {
    const overlay = document.getElementById('exitConfirmOverlay');
    overlay.style.display = 'flex';
    const confirmBtn = document.getElementById('confirmExitBtn');
    const cancelBtn = document.getElementById('cancelExitBtn');
    const newConfirmBtn = confirmBtn.cloneNode(true);
    const newCancelBtn = cancelBtn.cloneNode(true);
    confirmBtn.parentNode.replaceChild(newConfirmBtn, confirmBtn);
    cancelBtn.parentNode.replaceChild(newCancelBtn, cancelBtn);
    newConfirmBtn.onclick = () => {
        overlay.style.display = 'none';
        exitCurrentGame();
    };
    newCancelBtn.onclick = () => {
        overlay.style.display = 'none';
    };
}

function exitCurrentGame() {
    if (gameState.timer) {
        clearInterval(gameState.timer);
        gameState.timer = null;
    }
    gameState.currentMode = null;
    gameState.players = [];
    gameState.spies = [];
    gameState.roundScores = {};
    gameState.roundPoints = {};
    gameState.currentPlayerIndex = 0;
    gameState.currentQuestionIndex = 0;
    gameState.questionPairs = [];
    gameState.player1 = '';
    gameState.player2 = '';
    
    const currentScreen = document.querySelector('.screen.active');
    if (currentScreen) {
        currentScreen.style.animation = 'fadeOut 0.3s ease forwards';
        setTimeout(() => {
            showScreen('modeScreen');
        }, 300);
    } else {
        showScreen('modeScreen');
    }
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function shuffleArray(array) {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

function getRandomPlayer() {
    return uniquePlayersList[Math.floor(Math.random() * uniquePlayersList.length)];
}

function getRandomPlayers(count) {
    const shuffled = shuffleArray([...uniquePlayersList]);
    return shuffled.slice(0, count);
}

function saveNamesToLocalStorage() {
    const data = {
        guessPlayers: gameState.savedPlayersForModes.guess,
        auctionPlayers: gameState.savedPlayersForModes.auction,
        spyCount: gameState.savedSpyCount,
        hasSaved: true
    };
    localStorage.setItem('footballSpySavedNames', JSON.stringify(data));
    gameState.hasSavedNames = true;
}

function loadNamesFromLocalStorage() {
    const saved = localStorage.getItem('footballSpySavedNames');
    if (saved) {
        try {
            return JSON.parse(saved);
        } catch(e) { return null; }
    }
    return null;
}

function clearSavedNames() {
    localStorage.removeItem('footballSpySavedNames');
    gameState.hasSavedNames = false;
    gameState.savedPlayersForModes = { guess: [], auction: [] };
}

function getMaxSpies() {
    const count = gameState.players.length;
    if (count <= 4) return 1;
    if (count <= 7) return 2;
    return 3;
}

function validateSpiesCount() {
    const maxSpies = getMaxSpies();
    if (gameState.spyCount > maxSpies) {
        gameState.spyCount = maxSpies;
        document.getElementById('spiesCount').textContent = gameState.spyCount;
    }
    const hint = document.getElementById('spiesHint');
    const playersCount = gameState.players.length;
    if (playersCount <= 4) hint.textContent = `⚠️ مع ${playersCount} لاعبين، يمكنك اختيار جاسوس واحد فقط`;
    else if (playersCount <= 7) hint.textContent = `يمكنك اختيار من 1 إلى 2 جاسوس`;
    else hint.textContent = `يمكنك اختيار من 1 إلى 3 جاسوس`;
    document.getElementById('incrementSpies').disabled = gameState.spyCount >= maxSpies;
    document.getElementById('decrementSpies').disabled = gameState.spyCount <= 1;
}

function renderPlayersList() {
    const container = document.getElementById('playersList');
    container.innerHTML = '';
    if (gameState.players.length === 0) {
        container.innerHTML = '<div class="empty-state"><i class="fas fa-users"></i><p>أضف لاعبين للبدء</p></div>';
        return;
    }
    gameState.players.forEach((player, index) => {
        const playerDiv = document.createElement('div');
        playerDiv.className = 'player-item';
        playerDiv.innerHTML = `<span class="player-name">${escapeHtml(player)}</span><button class="remove-player" data-index="${index}"><i class="fas fa-times"></i></button>`;
        container.appendChild(playerDiv);
    });
    document.querySelectorAll('.remove-player').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const index = parseInt(btn.dataset.index);
            gameState.players.splice(index, 1);
            renderPlayersList();
            validateSpiesCount();
            document.getElementById('nextToGameBtn').disabled = gameState.players.length < 3;
            if (gameState.players.length >= 3 && gameState.currentMode === 'guess') {
                document.getElementById('spiesConfig').style.display = 'block';
            } else {
                document.getElementById('spiesConfig').style.display = 'none';
            }
        });
    });
}

function addPlayer() {
    const input = document.getElementById('newPlayerName');
    const name = input.value.trim();
    if (name && gameState.players.length < 12) {
        if (!gameState.players.includes(name)) {
            gameState.players.push(name);
            renderPlayersList();
            input.value = '';
            validateSpiesCount();
            document.getElementById('nextToGameBtn').disabled = gameState.players.length < 3;
            if (gameState.players.length >= 3 && gameState.currentMode === 'guess') {
                document.getElementById('spiesConfig').style.display = 'block';
            }
        } else {
            showPopup('هذا الاسم موجود بالفعل!');
        }
    }
}

function generateQuestionPairs() {
    const players = [...gameState.players];
    const playerCount = players.length;
    if (playerCount < 2) return;
    const shuffled = shuffleArray(players);
    gameState.questionPairs = [];
    for (let i = 0; i < playerCount; i++) {
        const asker = shuffled[i];
        const target = shuffled[(i + 1) % playerCount];
        gameState.questionPairs.push({ asker, target });
    }
    gameState.questionPairs = shuffleArray(gameState.questionPairs);
}

function initGuessMode() {
    gameState.spySecretPlayer = getRandomPlayer();
    
    const targetSpyCount = Math.min(gameState.spyCount, gameState.players.length - 1);
    const availablePlayers = [...gameState.players];
    gameState.spies = [];
    
    for (let i = 0; i < targetSpyCount && availablePlayers.length > 0; i++) {
        const randomIndex = Math.floor(Math.random() * availablePlayers.length);
        gameState.spies.push(availablePlayers[randomIndex]);
        availablePlayers.splice(randomIndex, 1);
    }
    
    gameState.roundScores = {};
    gameState.roundPoints = {};
    gameState.players.forEach(p => {
        gameState.roundScores[p] = 0;
        gameState.roundPoints[p] = 0;
    });
    gameState.currentPlayerIndex = 0;
    gameState.currentQuestionIndex = 0;
    startCodeDistribution();
}

function startCodeDistribution() {
    gameState.currentPlayerIndex = 0;
    showNextCode();
}

function showNextCode() {
    if (gameState.currentPlayerIndex >= gameState.players.length) {
        generateQuestionPairs();
        startQuestionPhase();
        return;
    }
    const currentPlayer = gameState.players[gameState.currentPlayerIndex];
    const secretCode = Math.floor(10 + Math.random() * 90).toString();
    gameState.currentSecretCode = secretCode;
    document.getElementById('codePlayerName').textContent = currentPlayer;
    document.getElementById('secretCodeDisplay').textContent = secretCode;
    document.getElementById('secretCodeInput').value = '';
    document.getElementById('playerCounter').textContent = `اللاعب ${gameState.currentPlayerIndex + 1} من ${gameState.players.length}`;
    showScreen('codeScreen');
    document.getElementById('confirmCodeBtn').onclick = () => {
        const enteredCode = document.getElementById('secretCodeInput').value;
        if (enteredCode === secretCode) {
            const isSpy = gameState.spies.includes(currentPlayer);
            let message = '';
            if (isSpy) {
                if (gameState.spies.length === 1) {
                    message = `🕵️ أنت الجاسوس!\n\nعليك اكتشاف اللاعب السري من خلال الأسئلة فقط`;
                } else {
                    const otherSpies = gameState.spies.filter(s => s !== currentPlayer);
                    message = `🕵️ أنت جاسوس مع:\n${otherSpies.join('، ')}\n\nعليك اكتشاف اللاعب السري من خلال الأسئلة فقط`;
                }
            } else {
                message = `✅ أنت لست جاسوساً\n\nاللاعب السري الذي يحاول الجاسوس اكتشافه هو:\n🏆 ${gameState.spySecretPlayer}`;
            }
            showPopup(message, () => {
                gameState.currentPlayerIndex++;
                showNextCode();
            });
        } else {
            showPopup('❌ الكود غير صحيح! حاول مرة أخرى');
        }
    };
}

function startQuestionPhase() {
    gameState.currentQuestionIndex = 0;
    showNextQuestion();
}

function showNextQuestion() {
    if (gameState.currentQuestionIndex >= gameState.questionPairs.length) {
        startExtraQuestionPhase();
        return;
    }
    const question = gameState.questionPairs[gameState.currentQuestionIndex];
    document.getElementById('questionPlayerName').textContent = question.asker;
    document.getElementById('questionTargetInfo').innerHTML = `<i class="fas fa-arrow-left"></i> يسأل ${question.target}`;
    document.getElementById('questionProgress').textContent = `السؤال ${gameState.currentQuestionIndex + 1} من ${gameState.questionPairs.length}`;
    showScreen('questionScreen');
    document.getElementById('nextQuestionBtn').onclick = () => {
        gameState.currentQuestionIndex++;
        showNextQuestion();
    };
}

function startExtraQuestionPhase() {
    gameState.currentPlayerIndex = 0;
    showExtraQuestionForPlayer();
}

function showExtraQuestionForPlayer() {
    if (gameState.currentPlayerIndex >= gameState.players.length) {
        startAccusationPhase();
        return;
    }
    const currentPlayer = gameState.players[gameState.currentPlayerIndex];
    document.getElementById('extraPlayerName').textContent = currentPlayer;
    document.getElementById('extraProgress').textContent = `اللاعب ${gameState.currentPlayerIndex + 1} من ${gameState.players.length}`;
    const extraList = document.getElementById('extraPlayersList');
    extraList.innerHTML = '';
    const otherPlayers = gameState.players.filter(player => player !== currentPlayer);
    const shuffledOther = shuffleArray(otherPlayers);
    shuffledOther.forEach(player => {
        const btn = document.createElement('button');
        btn.className = 'extra-player-btn';
        btn.innerHTML = `<i class="fas fa-question"></i> ${escapeHtml(player)}`;
        btn.onclick = () => {
            gameState.currentPlayerIndex++;
            showExtraQuestionForPlayer();
        };
        extraList.appendChild(btn);
    });
    document.getElementById('skipExtraBtn').onclick = () => {
        gameState.currentPlayerIndex++;
        showExtraQuestionForPlayer();
    };
    showScreen('extraQuestionScreen');
}

function startAccusationPhase() {
    gameState.currentPlayerIndex = 0;
    gameState.currentAccusations = {};
    showNextAccusation();
}

function showNextAccusation() {
    if (gameState.currentPlayerIndex >= gameState.players.length) {
        startRevealSpyTimer();
        return;
    }
    const currentPlayer = gameState.players[gameState.currentPlayerIndex];
    document.getElementById('accusePlayerName').textContent = currentPlayer;
    document.getElementById('accuseProgress').textContent = `التصويت ${gameState.currentPlayerIndex + 1} من ${gameState.players.length}`;
    const accuseList = document.getElementById('accuseList');
    accuseList.innerHTML = '';
    const otherPlayers = gameState.players.filter(player => player !== currentPlayer);
    const shuffledOther = shuffleArray(otherPlayers);
    shuffledOther.forEach(player => {
        const btn = document.createElement('button');
        btn.className = 'accuse-btn';
        btn.innerHTML = `<i class="fas fa-user-secret"></i> ${escapeHtml(player)}`;
        btn.onclick = () => {
            gameState.currentAccusations[currentPlayer] = player;
            gameState.currentPlayerIndex++;
            showNextAccusation();
        };
        accuseList.appendChild(btn);
    });
    showScreen('accuseScreen');
}

function startRevealSpyTimer() {
    let timeLeft = 5;
    document.getElementById('revealTimerDisplay').textContent = timeLeft;
    showScreen('revealSpyTimerScreen');
    const timerInterval = setInterval(() => {
        timeLeft--;
        document.getElementById('revealTimerDisplay').textContent = timeLeft;
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            showRevealSpy();
        }
    }, 1000);
}

function showRevealSpy() {
    const spyNames = gameState.spies.join('، ');
    document.getElementById('spyNameDisplay').textContent = spyNames;
    showScreen('revealSpyScreen');
    document.getElementById('nextToGuessBtn').onclick = () => {
        startSpyGuessPhase();
    };
}

function startSpyGuessPhase() {
    const spyGuessList = document.getElementById('spyGuessList');
    spyGuessList.innerHTML = '';
    let options = getRandomPlayers(20);
    if (!options.includes(gameState.spySecretPlayer)) {
        options[0] = gameState.spySecretPlayer;
    }
    options = shuffleArray(options).slice(0, 10);
    if (!options.includes(gameState.spySecretPlayer)) {
        options[0] = gameState.spySecretPlayer;
        options = shuffleArray(options);
    }
    options.forEach(playerName => {
        const btn = document.createElement('button');
        btn.className = 'spy-guess-btn';
        btn.innerHTML = `<i class="fas fa-futbol"></i> ${escapeHtml(playerName)}`;
        btn.onclick = () => {
            gameState.spyGuessResult = playerName;
            calculateGuessModeResults();
        };
        spyGuessList.appendChild(btn);
    });
    showScreen('spyGuessScreen');
}

function calculateGuessModeResults() {
    const spyCorrect = (gameState.spyGuessResult === gameState.spySecretPlayer);
    gameState.spies.forEach(spy => {
        if (spyCorrect) {
            gameState.roundPoints[spy] += 2;
            gameState.roundScores[spy] += 2;
        }
    });
    gameState.players.forEach(player => {
        if (!gameState.spies.includes(player)) {
            const accused = gameState.currentAccusations[player];
            if (gameState.spies.includes(accused)) {
                gameState.roundPoints[player] += 1;
                gameState.roundScores[player] += 1;
            }
        }
    });
    gameState.players.forEach(player => {
        if (!gameState.totalScores[player]) gameState.totalScores[player] = 0;
        gameState.totalScores[player] += gameState.roundPoints[player];
    });
    showResults();
}

function initAuctionMode() {
    gameState.roundScores = {};
    gameState.roundPoints = {};
    gameState.players.forEach(p => {
        gameState.roundScores[p] = 0;
        gameState.roundPoints[p] = 0;
    });
    const randomQuestion = auctionQuestions[Math.floor(Math.random() * auctionQuestions.length)];
    document.getElementById('auctionQuestion').textContent = randomQuestion;
    const winnerSelect = document.getElementById('winnerSelect');
    winnerSelect.innerHTML = '';
    gameState.players.forEach(player => {
        const option = document.createElement('option');
        option.value = player;
        option.textContent = player;
        winnerSelect.appendChild(option);
    });
    document.getElementById('bidNumber').value = '';
    document.getElementById('verificationPanel').style.display = 'none';
    document.getElementById('bidderCard').style.display = 'block';
    document.getElementById('readyTimerCard').style.display = 'none';
    document.getElementById('mainTimerCard').style.display = 'none';
    gameState.selectedTimerDuration = 30;
    showScreen('auctionScreen');
    
    document.querySelectorAll('.timer-preset-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.time == 30) btn.classList.add('active');
        btn.onclick = () => {
            document.querySelectorAll('.timer-preset-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            gameState.selectedTimerDuration = parseInt(btn.dataset.time);
            document.getElementById('customTimerInput').value = '';
        };
    });
    document.getElementById('customTimerInput').oninput = (e) => {
        const val = parseInt(e.target.value);
        if (val >= 5 && val <= 120) {
            document.querySelectorAll('.timer-preset-btn').forEach(b => b.classList.remove('active'));
            gameState.selectedTimerDuration = val;
        }
    };
    
    document.getElementById('startAuctionBtn').onclick = () => {
        const winner = document.getElementById('winnerSelect').value;
        const bidNumber = parseInt(document.getElementById('bidNumber').value);
        if (!winner || isNaN(bidNumber)) {
            showPopup('الرجاء اختيار الفائز وإدخال الرقم');
            return;
        }
        gameState.currentWinner = winner;
        gameState.currentBid = bidNumber;
        document.getElementById('bidderCard').style.display = 'none';
        startReadyTimer();
    };
    
    // زر تغيير السؤال
    const changeQuestionBtn = document.getElementById('changeQuestionBtn');
    if (changeQuestionBtn) {
        const newChangeBtn = changeQuestionBtn.cloneNode(true);
        changeQuestionBtn.parentNode.replaceChild(newChangeBtn, changeQuestionBtn);
        newChangeBtn.onclick = () => {
            const newQuestion = auctionQuestions[Math.floor(Math.random() * auctionQuestions.length)];
            document.getElementById('auctionQuestion').textContent = newQuestion;
            showPopup('✅ تم تغيير السؤال بنجاح!');
        };
    }
}

function startReadyTimer() {
    gameState.readyTimeLeft = 3;
    document.getElementById('readyTimerDisplay').textContent = gameState.readyTimeLeft;
    document.getElementById('readyTimerCard').style.display = 'block';
    const readyInterval = setInterval(() => {
        gameState.readyTimeLeft--;
        document.getElementById('readyTimerDisplay').textContent = gameState.readyTimeLeft;
        if (gameState.readyTimeLeft <= 0) {
            clearInterval(readyInterval);
            document.getElementById('readyTimerCard').style.display = 'none';
            startMainTimer();
        }
    }, 1000);
}

function startMainTimer() {
    gameState.timeLeft = gameState.selectedTimerDuration;
    gameState.isPaused = false;
    updateTimerDisplay();
    document.getElementById('mainTimerCard').style.display = 'block';
    if (gameState.timer) clearInterval(gameState.timer);
    gameState.timer = setInterval(() => {
        if (!gameState.isPaused && gameState.timeLeft > 0) {
            gameState.timeLeft--;
            updateTimerDisplay();
            if (gameState.timeLeft === 0) {
                clearInterval(gameState.timer);
                showVerification();
            }
        }
    }, 1000);
}

function updateTimerDisplay() {
    document.getElementById('countdownTimer').textContent = gameState.timeLeft;
    if (gameState.timeLeft <= 10) {
        document.getElementById('countdownTimer').style.color = '#ef4444';
        document.getElementById('countdownTimer').style.animation = 'shake 0.5s infinite';
    } else {
        document.getElementById('countdownTimer').style.color = '#6366f1';
        document.getElementById('countdownTimer').style.animation = 'none';
    }
}

function showVerification() {
    clearInterval(gameState.timer);
    document.getElementById('mainTimerCard').style.display = 'none';
    document.getElementById('verificationText').textContent = `هل اللاعب ${gameState.currentWinner} حصل على ${gameState.currentBid} بشكل صحيح؟`;
    document.getElementById('verificationPanel').style.display = 'block';
    document.getElementById('verifyYesBtn').onclick = () => calculateAuctionPoints(true);
    document.getElementById('verifyNoBtn').onclick = () => calculateAuctionPoints(false);
}

function calculateAuctionPoints(isCorrect) {
    if (isCorrect) {
        let points = 0;
        if (gameState.currentBid >= 1 && gameState.currentBid <= 9) points = 1;
        else if (gameState.currentBid >= 10 && gameState.currentBid <= 19) points = 3;
        else if (gameState.currentBid >= 20 && gameState.currentBid <= 29) points = 4;
        else if (gameState.currentBid >= 30 && gameState.currentBid <= 39) points = 5;
        else if (gameState.currentBid >= 40 && gameState.currentBid <= 49) points = 6;
        else points = 7;
        gameState.roundPoints[gameState.currentWinner] += points;
        gameState.roundScores[gameState.currentWinner] += points;
        showPopup(`✅ صحيح! ${gameState.currentWinner} حصل على ${points} نقاط`);
    } else {
        gameState.players.forEach(player => {
            if (player !== gameState.currentWinner) {
                gameState.roundPoints[player] += 1;
                gameState.roundScores[player] += 1;
            }
        });
        showPopup(`❌ خطأ! بقية اللاعبين حصلوا على نقطة لكل منهم`);
    }
    gameState.players.forEach(player => {
        if (!gameState.totalScores[player]) gameState.totalScores[player] = 0;
        gameState.totalScores[player] += gameState.roundPoints[player];
    });
    setTimeout(() => showResults(), 1500);
}

function init1v1Mode() {
    gameState.player1SecretPlayer = getRandomPlayer();
    gameState.player2SecretPlayer = getRandomPlayer();
    while (gameState.player1SecretPlayer === gameState.player2SecretPlayer) {
        gameState.player2SecretPlayer = getRandomPlayer();
    }
    gameState.current1v1Step = 0;
    gameState.roundPoints = {};
    gameState.roundPoints[gameState.player1] = 0;
    gameState.roundPoints[gameState.player2] = 0;
    gameState.changePlayer1Count = 3;
    gameState.changePlayer2Count = 3;
    start1v1CodePhase();
}

function start1v1CodePhase() {
    const secretCode = Math.floor(10 + Math.random() * 90).toString();
    gameState.currentSecretCode = secretCode;
    document.getElementById('code1v1PlayerName').textContent = gameState.player1;
    document.getElementById('secretCode1v1Display').textContent = secretCode;
    document.getElementById('secretCode1v1Input').value = '';
    showScreen('code1v1Screen');
    document.getElementById('confirmCode1v1Btn').onclick = () => {
        const enteredCode = document.getElementById('secretCode1v1Input').value;
        if (enteredCode === secretCode) {
            showPopup(`✅ مرحباً ${gameState.player1}!\n\nستظهر لك الآن لاعب كرة القدم الخاص بخصمك`, () => {
                gameState.current1v1Step = 1;
                showPlayer1Secret();
            });
        } else {
            showPopup('❌ الكود غير صحيح! حاول مرة أخرى');
        }
    };
}

function changePlayer1() {
    if (gameState.changePlayer1Count <= 0) {
        showPopup('❌ لقد استنفذت جميع محاولات تغيير اللاعب!');
        return;
    }
    let newPlayer = getRandomPlayer();
    while (newPlayer === gameState.player1SecretPlayer) {
        newPlayer = getRandomPlayer();
    }
    gameState.player1SecretPlayer = newPlayer;
    gameState.changePlayer1Count--;
    document.getElementById('playerCardName').textContent = newPlayer;
    document.getElementById('changePlayerCount').textContent = gameState.changePlayer1Count;
    showPopup(`✅ تم تغيير لاعب كرة القدم إلى: ${newPlayer}\n\nتبقى ${gameState.changePlayer1Count} محاولات`);
}

function changePlayer2() {
    if (gameState.changePlayer2Count <= 0) {
        showPopup('❌ لقد استنفذت جميع محاولات تغيير اللاعب!');
        return;
    }
    let newPlayer = getRandomPlayer();
    while (newPlayer === gameState.player2SecretPlayer) {
        newPlayer = getRandomPlayer();
    }
    gameState.player2SecretPlayer = newPlayer;
    gameState.changePlayer2Count--;
    document.getElementById('playerCardName').textContent = newPlayer;
    document.getElementById('changePlayerCount').textContent = gameState.changePlayer2Count;
    showPopup(`✅ تم تغيير لاعب كرة القدم إلى: ${newPlayer}\n\nتبقى ${gameState.changePlayer2Count} محاولات`);
}

function showPlayer1Secret() {
    document.getElementById('revealPlayerName').textContent = gameState.player1;
    document.getElementById('playerCardLabel').textContent = 'ده لاعب كرة القدم الخاص ب';
    document.getElementById('playerCardName').textContent = gameState.player1SecretPlayer;
    document.getElementById('changePlayerCount').textContent = gameState.changePlayer1Count;
    const changeBtn = document.getElementById('changePlayer1v1Btn');
    const newChangeBtn = changeBtn.cloneNode(true);
    changeBtn.parentNode.replaceChild(newChangeBtn, changeBtn);
    newChangeBtn.onclick = () => changePlayer1();
    showScreen('showPlayer1v1Screen');
    document.getElementById('nextToSecondPlayerBtn').onclick = () => {
        gameState.current1v1Step = 2;
        startSecondPlayerCodePhase();
    };
}

function startSecondPlayerCodePhase() {
    const secretCode = Math.floor(10 + Math.random() * 90).toString();
    gameState.currentSecretCode = secretCode;
    document.getElementById('code1v1PlayerName').textContent = gameState.player2;
    document.getElementById('secretCode1v1Display').textContent = secretCode;
    document.getElementById('secretCode1v1Input').value = '';
    showScreen('code1v1Screen');
    document.getElementById('confirmCode1v1Btn').onclick = () => {
        const enteredCode = document.getElementById('secretCode1v1Input').value;
        if (enteredCode === secretCode) {
            showPopup(`✅ مرحباً ${gameState.player2}!\n\nستظهر لك الآن لاعب كرة القدم الخاص بخصمك`, () => {
                gameState.current1v1Step = 3;
                showPlayer2Secret();
            });
        } else {
            showPopup('❌ الكود غير صحيح! حاول مرة أخرى');
        }
    };
}

function showPlayer2Secret() {
    document.getElementById('revealPlayerName').textContent = gameState.player2;
    document.getElementById('playerCardLabel').textContent = 'ده لاعب كرة القدم الخاص ب';
    document.getElementById('playerCardName').textContent = gameState.player2SecretPlayer;
    document.getElementById('changePlayerCount').textContent = gameState.changePlayer2Count;
    const changeBtn = document.getElementById('changePlayer1v1Btn');
    const newChangeBtn = changeBtn.cloneNode(true);
    changeBtn.parentNode.replaceChild(newChangeBtn, changeBtn);
    newChangeBtn.onclick = () => changePlayer2();
    showScreen('showPlayer1v1Screen');
    document.getElementById('nextToSecondPlayerBtn').onclick = () => {
        startFinalGuessPhase();
    };
}

function startFinalGuessPhase() {
    const finalGuessOptions = document.getElementById('finalGuessOptions');
    finalGuessOptions.innerHTML = '';
    const btn1 = document.createElement('button');
    btn1.className = 'final-guess-btn';
    btn1.innerHTML = `<i class="fas fa-user"></i> ${escapeHtml(gameState.player1)}`;
    btn1.onclick = () => { gameState.winner1v1 = gameState.player1; calculate1v1Result(); };
    const btn2 = document.createElement('button');
    btn2.className = 'final-guess-btn';
    btn2.innerHTML = `<i class="fas fa-user"></i> ${escapeHtml(gameState.player2)}`;
    btn2.onclick = () => { gameState.winner1v1 = gameState.player2; calculate1v1Result(); };
    finalGuessOptions.appendChild(btn1);
    finalGuessOptions.appendChild(btn2);
    showScreen('finalGuess1v1Screen');
}

function calculate1v1Result() {
    if (!gameState.totalScores[gameState.player1]) gameState.totalScores[gameState.player1] = 0;
    if (!gameState.totalScores[gameState.player2]) gameState.totalScores[gameState.player2] = 0;
    gameState.roundPoints[gameState.winner1v1] += 1;
    gameState.totalScores[gameState.winner1v1] += 1;
    showPopup(`🏆 الفائز هو ${gameState.winner1v1}! حصل على نقطة`);
    setTimeout(() => showResults(), 1500);
}

function showResults() {
    const scoresContainer = document.getElementById('scoresList');
    scoresContainer.innerHTML = '';
    let playersToShow = [];
    if (gameState.currentMode === 'vs1') playersToShow = [gameState.player1, gameState.player2];
    else playersToShow = [...gameState.players];
    const sortedPlayers = [...playersToShow].sort((a, b) => (gameState.totalScores[b] || 0) - (gameState.totalScores[a] || 0));
    sortedPlayers.forEach((player, index) => {
        const roundPoint = gameState.roundPoints[player] || 0;
        const pointDisplay = roundPoint > 0 ? `(+${roundPoint})` : `(=0)`;
        const pointClass = roundPoint > 0 ? 'positive' : 'zero';
        const scoreDiv = document.createElement('div');
        scoreDiv.className = 'score-item';
        scoreDiv.innerHTML = `
            <span class="score-name">${index === 0 ? '<i class="fas fa-crown" style="color: #f59e0b;"></i> ' : ''}${escapeHtml(player)}</span>
            <div class="score-points-wrapper">
                <span class="score-points">${gameState.totalScores[player] || 0} نقاط</span>
                <span class="score-round-points ${pointClass}">${pointDisplay}</span>
            </div>
        `;
        scoresContainer.appendChild(scoreDiv);
    });
    showScreen('resultScreen');
}

function newRound() {
    if (gameState.currentMode === 'guess') initGuessMode();
    else if (gameState.currentMode === 'auction') initAuctionMode();
    else if (gameState.currentMode === 'vs1') init1v1Mode();
}

function changeMode() {
    if (gameState.timer) clearInterval(gameState.timer);
    
    if (gameState.currentMode === 'guess' && gameState.players.length > 0) {
        gameState.savedPlayersForModes.guess = [...gameState.players];
        gameState.savedSpyCount = gameState.spyCount;
    } else if (gameState.currentMode === 'auction' && gameState.players.length > 0) {
        gameState.savedPlayersForModes.auction = [...gameState.players];
    }
    
    const hasPlayers = (gameState.currentMode === 'vs1' && gameState.player1 && gameState.player2) || 
                       (gameState.currentMode !== 'vs1' && gameState.players.length > 0);
    
    if (hasPlayers && !gameState.hasSavedNames) {
        showSaveNamesPopup(() => {
            saveNamesToLocalStorage();
            gameState.currentMode = null;
            gameState.players = [];
            gameState.totalScores = {};
            gameState.player1 = '';
            gameState.player2 = '';
            renderPlayersList();
            showScreen('modeScreen');
        }, () => {
            clearSavedNames();
            gameState.currentMode = null;
            gameState.players = [];
            gameState.totalScores = {};
            gameState.player1 = '';
            gameState.player2 = '';
            renderPlayersList();
            showScreen('modeScreen');
        });
    } else {
        gameState.currentMode = null;
        gameState.players = [];
        gameState.totalScores = {};
        gameState.player1 = '';
        gameState.player2 = '';
        renderPlayersList();
        showScreen('modeScreen');
    }
}

function loadSavedNamesToMode(selectedMode) {
    const savedData = loadNamesFromLocalStorage();
    
    if (selectedMode === 'guess' && savedData && savedData.guessPlayers && savedData.guessPlayers.length >= 3) {
        gameState.players = [...savedData.guessPlayers];
        gameState.spyCount = savedData.spyCount || 1;
        gameState.hasSavedNames = true;
        renderPlayersList();
        document.getElementById('nextToGameBtn').disabled = false;
        document.getElementById('spiesConfig').style.display = 'block';
        document.getElementById('spiesCount').textContent = gameState.spyCount;
        validateSpiesCount();
        document.getElementById('setupTitle').textContent = 'إعداد اللاعبين';
        document.getElementById('setupSubtitle').textContent = 'أضف أسماء اللاعبين (3 على الأقل)';
        showScreen('setupScreen');
        return true;
    }
    else if (selectedMode === 'auction' && savedData && savedData.auctionPlayers && savedData.auctionPlayers.length >= 2) {
        gameState.players = [...savedData.auctionPlayers];
        gameState.hasSavedNames = true;
        renderPlayersList();
        document.getElementById('nextToGameBtn').disabled = false;
        document.getElementById('spiesConfig').style.display = 'none';
        document.getElementById('setupTitle').textContent = 'إعداد المزاد';
        document.getElementById('setupSubtitle').textContent = 'أضف أسماء اللاعبين للمزاد';
        showScreen('setupScreen');
        return true;
    }
    return false;
}

function initEventListeners() {
    document.getElementById('startBtn').onclick = () => showScreen('modeScreen');
    document.getElementById('aboutBtn').onclick = () => document.getElementById('aboutOverlay').style.display = 'flex';
    document.getElementById('closeAboutBtn').onclick = () => document.getElementById('aboutOverlay').style.display = 'none';
    document.getElementById('backFromModeBtn').onclick = () => showScreen('splashScreen');
    document.getElementById('backFromSetupBtn').onclick = () => showScreen('modeScreen');
    document.getElementById('backFromAuctionBtn').onclick = () => changeMode();
    document.getElementById('backFrom1v1Btn').onclick = () => changeMode();
    document.getElementById('addPlayerBtn').onclick = addPlayer;
    document.getElementById('newPlayerName').addEventListener('keypress', (e) => { if (e.key === 'Enter') addPlayer(); });
    document.getElementById('nextToGameBtn').onclick = () => {
        if (gameState.currentMode === 'guess') {
            if (gameState.players.length < 3) { showPopup('يجب إضافة 3 لاعبين على الأقل'); return; }
            initGuessMode();
        } else if (gameState.currentMode === 'auction') {
            if (gameState.players.length < 2) { showPopup('يجب إضافة لاعبين على الأقل'); return; }
            initAuctionMode();
        }
    };
    document.getElementById('newRoundBtn').onclick = newRound;
    document.getElementById('changeModeBtn').onclick = changeMode;
    
    const exitBtn = document.getElementById('globalExitBtn');
    if (exitBtn) {
        exitBtn.onclick = () => showExitConfirmPopup();
    }
    
    const player1Input = document.getElementById('player1Name');
    const player2Input = document.getElementById('player2Name');
    const start1v1Btn = document.getElementById('start1v1Btn');
    function check1v1Inputs() {
        const p1 = player1Input.value.trim();
        const p2 = player2Input.value.trim();
        start1v1Btn.disabled = !(p1 && p2 && p1 !== p2);
    }
    player1Input.addEventListener('input', check1v1Inputs);
    player2Input.addEventListener('input', check1v1Inputs);
    start1v1Btn.onclick = () => {
        gameState.player1 = player1Input.value.trim();
        gameState.player2 = player2Input.value.trim();
        gameState.totalScores = {};
        gameState.totalScores[gameState.player1] = 0;
        gameState.totalScores[gameState.player2] = 0;
        gameState.currentMode = 'vs1';
        init1v1Mode();
    };
    
    document.querySelectorAll('.mode-card').forEach(card => {
        card.addEventListener('click', () => {
            const selectedMode = card.dataset.mode;
            gameState.currentMode = selectedMode;
            
            if (selectedMode === 'vs1') {
                gameState.player1 = '';
                gameState.player2 = '';
                document.getElementById('player1Name').value = '';
                document.getElementById('player2Name').value = '';
                document.getElementById('start1v1Btn').disabled = true;
                showScreen('setup1v1Screen');
            } else {
                const loaded = loadSavedNamesToMode(selectedMode);
                if (loaded) return;
                
                gameState.players = [];
                gameState.totalScores = {};
                gameState.spyCount = 1;
                gameState.hasSavedNames = false;
                renderPlayersList();
                document.getElementById('nextToGameBtn').disabled = true;
                document.getElementById('spiesConfig').style.display = 'none';
                document.getElementById('spiesCount').textContent = '1';
                if (selectedMode === 'auction') {
                    document.getElementById('setupTitle').textContent = 'إعداد المزاد';
                    document.getElementById('setupSubtitle').textContent = 'أضف أسماء اللاعبين للمزاد';
                } else {
                    document.getElementById('setupTitle').textContent = 'إعداد اللاعبين';
                    document.getElementById('setupSubtitle').textContent = 'أضف أسماء اللاعبين (3 على الأقل)';
                }
                showScreen('setupScreen');
            }
        });
    });
    
    document.getElementById('incrementSpies').onclick = () => {
        let val = parseInt(document.getElementById('spiesCount').textContent);
        const maxSpies = getMaxSpies();
        if (val < maxSpies) { val++; document.getElementById('spiesCount').textContent = val; gameState.spyCount = val; validateSpiesCount(); }
    };
    document.getElementById('decrementSpies').onclick = () => {
        let val = parseInt(document.getElementById('spiesCount').textContent);
        if (val > 1) { val--; document.getElementById('spiesCount').textContent = val; gameState.spyCount = val; validateSpiesCount(); }
    };
    
    document.getElementById('pauseTimerBtn').onclick = () => {
        gameState.isPaused = !gameState.isPaused;
        const btn = document.getElementById('pauseTimerBtn');
        btn.innerHTML = gameState.isPaused ? '<i class="fas fa-play"></i> استئناف' : '<i class="fas fa-pause"></i> إيقاف';
    };
    document.getElementById('skipTimerBtn').onclick = () => { if (gameState.timer) { clearInterval(gameState.timer); showVerification(); } };
}

const savedOnStart = loadNamesFromLocalStorage();
if (savedOnStart && savedOnStart.hasSaved) {
    gameState.hasSavedNames = true;
    if (savedOnStart.guessPlayers) gameState.savedPlayersForModes.guess = savedOnStart.guessPlayers;
    if (savedOnStart.auctionPlayers) gameState.savedPlayersForModes.auction = savedOnStart.auctionPlayers;
    if (savedOnStart.spyCount) gameState.savedSpyCount = savedOnStart.spyCount;
}

setTimeout(() => {
    const loadingScreen = document.getElementById('loadingScreen');
    if (loadingScreen) loadingScreen.style.display = 'none';
    showScreen('splashScreen');
}, 1500);
initEventListeners();