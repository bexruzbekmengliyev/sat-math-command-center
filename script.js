// ==========================================
// 1. SAT MATH MAVZULARI (TO'LIQ RO'YXAT)
// ==========================================
const topicsCatalog = [
    {
        id: "linear-eq-slope",
        title: "Chiziqli tenglamalar, Slope va Intercepts",
        section: "Algebra",
        weight: "~20% savollar",
        points: [
            "y = mx + b (slope-intercept) va Ax + By = C (standard form)",
            "Slope formulasi m = (y2 - y1) / (x2 - x1) va rate of change ma'nosi",
            "Parallel chiziqlar (m1 = m2) va perpendicular chiziqlar (m1 * m2 = -1)",
            "x-intercept (y = 0) hamda y-intercept (x = 0) ni matnli masalada o‘qish"
        ],
        cheatSheet: [
            { label: "Slope (qiyalik)", formula: "m = (y₂ - y₁) / (x₂ - x₁)" },
            { label: "Chiziq tenglamasi", formula: "y - y₁ = m(x - x₁)" },
            { label: "Perpendikulyar", formula: "m⊥ = -1 / m" }
        ],
        workedExamples: [
            {
                title: "Misol 1: Matnli masalada slope va y-intercept",
                problem: "A water tank initially contains 180 gallons of water and is drained at a constant rate of 12 gallons per minute. What does 180 represent in g(t) = 180 - 12t?",
                steps: "t = 0 da (boshlang‘ich vaqtda) g(0) = 180. Demak, 180 — boshlang‘ich suv miqdori (y-intercept), -12 esa har daqiqada kamayish tezligi (slope)."
            },
            {
                title: "Misol 2: Perpendikulyar chiziq tenglamasi",
                problem: "Line L passes through (0, 4) and (2, 0). A line perpendicular to L passes through (2, 3). What is its y-intercept?",
                steps: "L ning slope'i: (0 - 4)/(2 - 0) = -2. Perpendikulyar chiziq slope'i: 1/2. Nuqta (2, 3) ni y = (1/2)x + b ga qo‘yamiz: 3 = 1 + b => b = 2."
            }
        ]
    },
    {
        id: "systems-inequalities",
        title: "Tenglamalar sistemasi va Tengsizliklar",
        section: "Algebra",
        weight: "~15% savollar",
        points: [
            "Yechimlar soni: bitta yechim, yechimi yo‘q (no solution), cheksiz ko‘p yechim (infinitely many)",
            "Koeffitsiyentlar nisbati orqali no solution va infinitely many shartlarini topish",
            "Chiziqli tengsizliklar sistemasi va (x, y) nuqtaning yechim sohasiga kirishini tekshirish"
        ],
        cheatSheet: [
            { label: "Cheksiz ko‘p yechim", formula: "a₁/a₂ = b₁/b₂ = c₁/c₂" },
            { label: "Yechimi yo‘q", formula: "a₁/a₂ = b₁/b₂ ≠ c₁/c₂" },
            { label: "Desmos usuli", formula: "Ikkala tenglamani yozib kesishmani bosing" }
        ],
        workedExamples: [
            {
                title: "Misol 1: Yechimi yo‘q sistema (No Solution)",
                problem: "In the system 4x - 6y = 9 and ax + 9y = 5, for what value of a does the system have no solution?",
                steps: "y koeffitsiyentlari nisbati: 9 / (-6) = -3/2. x koeffitsiyentlari nisbati ham -3/2 bo‘lishi kerak: a / 4 = -3/2 => a = -6. Tekshiramiz: 9 / 5 ≠ -3/2, demak yechimi yo‘q."
            }
        ]
    },
    {
        id: "quadratics-parabolas",
        title: "Kvadrat tenglamalar, Parabola va Diskriminant",
        section: "Advanced Math",
        weight: "~18% savollar",
        points: [
            "Standard form ax² + bx + c, Vertex form a(x - h)² + k, Factored form a(x - r₁)(x - r₂)",
            "Parabola cho‘qqisi (vertex): x = -b / (2a) — maksimum yoki minimum qiymat",
            "Diskriminant D = b² - 4ac: haqiqiy ildizlar soni (2 ta, 1 ta, 0 ta)",
            "Ildizlar yig‘indisi r₁ + r₂ = -b/a va ko‘paytmasi r₁·r₂ = c/a"
        ],
        cheatSheet: [
            { label: "Vertex x-koordinata", formula: "x = -b / (2a)" },
            { label: "Diskriminant", formula: "D = b² - 4ac" },
            { label: "Ildizlar yig‘indisi", formula: "x₁ + x₂ = -b / a" }
        ],
        workedExamples: [
            {
                title: "Misol 1: Vertex form va minimum qiymat",
                problem: "A function is defined by f(x) = 3(x - 4)² - 11. What is the minimum value of f(x)?",
                steps: "3 > 0 bo‘lgani uchun parabola yuqoriga qaragan. (x - 4)² ≥ 0, shuning uchun eng kichik qiymat x = 4 da olinadi va u -11 ga teng."
            },
            {
                title: "Misol 2: Diskriminant orqali parametr topish",
                problem: "If x² - 10x + k = 0 has two distinct real solutions, what is the range of k?",
                steps: "D = (-10)² - 4(1)(k) > 0 => 100 - 4k > 0 => 4k < 100 => k < 25."
            }
        ]
    },
    {
        id: "polynomials-exponents-radicals",
        title: "Ko‘phadlar, Ko‘rsatkichli, Ildizli va Ratsional ifodalar",
        section: "Advanced Math",
        weight: "~17% savollar",
        points: [
            "Daraja va ildiz qoidalari: x^(a/b) = ᵇ√(x^a), x^(-n) = 1/x^n",
            "Ko‘phad ildizi va ko‘paytuvchisi: agar P(c) = 0 bo‘lsa, (x - c) ko‘paytuvchi",
            "Exponential growth va decay: y = a(1 + r)^t va y = a(1 - r)^t",
            "Ildizli va ratsional tenglamalarda chet ildiz (extraneous solution) ni tekshirish"
        ],
        cheatSheet: [
            { label: "Kasr daraja", formula: "x^(m/n) = ⁿ√(x^m)" },
            { label: "Exponential o‘sish", formula: "y = a(1 + r)^t" },
            { label: "Remainder theorem", formula: "P(x) ni (x-c) ga bo‘lganda qoldiq = P(c)" }
        ],
        workedExamples: [
            {
                title: "Misol 1: Extraneous solution (chet ildiz) tuzog‘i",
                problem: "Solve √(x + 6) = x. What is the valid solution?",
                steps: "Kvadratga oshiramiz: x + 6 = x² => x² - x - 6 = 0 => (x - 3)(x + 2) = 0. x = 3 yoki x = -2. Tekshiramiz: x = -2 da √4 = -2 XATO. Faqat x = 3 to‘g‘ri!"
            }
        ]
    },
    {
        id: "ratios-percent-stats-prob",
        title: "Foizlar, Nisbatlar, Statistika va Ehtimollik",
        section: "Problem-Solving & Data Analysis",
        weight: "~15% savollar",
        points: [
            "Foiz o‘zgarishi: (Yangi - Eski) / Eski × 100%, ketma-ket foizlarni ko‘paytirib hisoblash",
            "Mean (o‘rtacha), Median (o‘rtadagi qiymat), Range (max - min), Standard Deviation (tarqalish)",
            "Conditional probability (shartli ehtimollik — jadvaldagi 'given' shartga qarab)",
            "Sample size va margin of error: namuna kattalashsa xatolik kamayadi"
        ],
        cheatSheet: [
            { label: "Mean", formula: "Mean = (Sum of values) / n" },
            { label: "Ehtimollik", formula: "P(A) = Favorable / Total" },
            { label: "Foizga ko‘paytma", formula: "+p% => ×(1 + p/100)" }
        ],
        workedExamples: [
            {
                title: "Misol 1: Ketma-ket foiz o‘zgarishi",
                problem: "A jacket is discounted by 20%, and then the sale price is discounted by another 25%. What is the total percent discount?",
                steps: "Boshlang‘ich narxni 100 deylik. 20% dan keyin 80. Yana 25% arzonlashsa: 80 × (1 - 0.25) = 60. Umumiy chegirma: (100 - 60)/100 = 40%."
            }
        ]
    },
    {
        id: "geometry-circles-trig",
        title: "Geometriya, Aylana tenglamasi va Trigonometriya",
        section: "Geometry & Trigonometry",
        weight: "~15% savollar",
        points: [
            "Aylana tenglamasi: (x - h)² + (y - k)² = r² — markaz (h, k), radius r",
            "Radian va gradus: π rad = 180°, yoy uzunligi s = rθ (θ radianda), sektor yuzi A = (1/2)r²θ",
            "To‘g‘ri burchakli uchburchak: SOH-CAH-TOA va sin(x°) = cos(90° - x°)",
            "O‘xshash uchburchaklar (similar triangles) va hajm formulalari"
        ],
        cheatSheet: [
            { label: "Aylana tenglamasi", formula: "(x - h)² + (y - k)² = r²" },
            { label: "Complementary trig", formula: "sin(x°) = cos(90° - x°)" },
            { label: "Yoy uzunligi (rad)", formula: "s = r · θ" }
        ],
        workedExamples: [
            {
                title: "Misol 1: Aylana markazi va radiusi",
                problem: "Find the center and radius of x² + 8x + y² - 4y = 5.",
                steps: "(x + 4)² - 16 + (y - 2)² - 4 = 5 => (x + 4)² + (y - 2)² = 25. Markaz: (-4, 2), radius: r = 5."
            }
        ]
    }
];

// ==========================================
// 2. SAVOLLAR BAZASI (TAKRORLASH + IMTIHON)
// ==========================================
const questionsBank = [
    // linear-eq-slope
    {
        id: "q1",
        topicId: "linear-eq-slope",
        topicLabel: "Linear & Slope",
        difficulty: "Medium",
        question: "A line passes through (-2, 7) and (4, -5). What is the equation of the line in slope-intercept form?",
        options: ["y = -2x + 3", "y = 2x + 11", "y = -2x - 5", "y = -1/2x + 6"],
        answer: 0,
        explanation: "m = (-5 - 7) / (4 - (-2)) = -12 / 6 = -2. (4, -5) ni y = -2x + b ga qo‘ysak: -5 = -2(4) + b => b = 3. Demak y = -2x + 3."
    },
    {
        id: "q2",
        topicId: "linear-eq-slope",
        topicLabel: "Linear & Slope",
        difficulty: "Hard",
        question: "In the xy-plane, line p has slope 3/4 and passes through (8, 1). Which of the following points lies on line p?",
        options: ["(4, -2)", "(12, 5)", "(0, -4)", "(16, 6)"],
        answer: 0,
        explanation: "Tenglama: y - 1 = (3/4)(x - 8) => y = (3/4)x - 5. x = 4 qo‘ysak: y = (3/4)(4) - 5 = 3 - 5 = -2. Nuqta (4, -2) to‘g‘ri."
    },
    // systems-inequalities
    {
        id: "q3",
        topicId: "systems-inequalities",
        topicLabel: "Systems & Inequalities",
        difficulty: "Hard",
        question: "The system 6x - 9y = 15 and kx - 6y = 10 has infinitely many solutions. What is the value of k?",
        options: ["4", "-4", "6", "9"],
        answer: 0,
        explanation: "y koeffitsiyentlari nisbati: (-6) / (-9) = 2/3. x koeffitsiyentlari ham 2/3 bo‘lishi kerak: k / 6 = 2/3 => k = 4."
    },
    {
        id: "q4",
        topicId: "systems-inequalities",
        topicLabel: "Systems & Inequalities",
        difficulty: "Medium",
        question: "For the system y > 2x - 3 and y < -x + 6, which point is a valid solution?",
        options: ["(2, 2)", "(4, 1)", "(1, -2)", "(5, 2)"],
        answer: 0,
        explanation: "(2, 2) uchun: 2 > 2(2) - 3 (2 > 1, to‘g‘ri) va 2 < -2 + 6 (2 < 4, to‘g‘ri)."
    },
    // quadratics-parabolas
    {
        id: "q5",
        topicId: "quadratics-parabolas",
        topicLabel: "Quadratics & Parabolas",
        difficulty: "Hard",
        question: "If 3x² + bx + 12 = 0 has a repeated real root (exactly one solution) and b > 0, what is b?",
        options: ["12", "6", "-12", "144"],
        answer: 0,
        explanation: "D = b² - 4(3)(12) = 0 => b² = 144. b > 0 bo‘lgani uchun b = 12."
    },
    {
        id: "q6",
        topicId: "quadratics-parabolas",
        topicLabel: "Quadratics & Parabolas",
        difficulty: "Medium",
        question: "What are the x-intercepts of the graph y = x² - 5x - 14?",
        options: ["(7, 0) and (-2, 0)", "(-7, 0) and (2, 0)", "(14, 0) and (-1, 0)", "(5, 0) and (-14, 0)"],
        answer: 0,
        explanation: "x² - 5x - 14 = (x - 7)(x + 2) = 0 => x = 7 yoki x = -2."
    },
    // polynomials-exponents-radicals
    {
        id: "q7",
        topicId: "polynomials-exponents-radicals",
        topicLabel: "Poly, Exp & Radicals",
        difficulty: "Hard",
        question: "If (x - 4) is a factor of P(x) = x³ - 2x² - 11x + k, what is the value of k?",
        options: ["12", "-12", "20", "-20"],
        answer: 0,
        explanation: "P(4) = 0 bo‘lishi kerak: 4³ - 2(4²) - 11(4) + k = 0 => 64 - 32 - 44 + k = 0 => -12 + k = 0 => k = 12."
    },
    {
        id: "q8",
        topicId: "polynomials-exponents-radicals",
        topicLabel: "Poly, Exp & Radicals",
        difficulty: "Medium",
        question: "A car depreciates by 15% each year. If its value today is $24,000, which function models its value V after t years?",
        options: ["V(t) = 24000(0.85)^t", "V(t) = 24000(1.15)^t", "V(t) = 24000(0.15)^t", "V(t) = 24000 - 0.15t"],
        answer: 0,
        explanation: "15% kamayishda qolgan ulush 1 - 0.15 = 0.85 bo‘ladi. Formula: 24000(0.85)^t."
    },
    // ratios-percent-stats-prob
    {
        id: "q9",
        topicId: "ratios-percent-stats-prob",
        topicLabel: "Data & Stats",
        difficulty: "Medium",
        question: "Data set A: {4, 6, 8, 10, 12}. Data set B: {4, 6, 8, 10, 50}. Which statement is true?",
        options: [
            "Both sets have the same median, but B has a greater mean",
            "Both sets have the same mean, but B has a greater median",
            "Set A has a greater mean and greater standard deviation",
            "Both sets have the same mean and median"
        ],
        answer: 0,
        explanation: "Ikkalasida ham 5 ta son bor va o‘rtadagisi 8 (median bir xil). B da 50 soni borligi uchun mean va standard deviation katta."
    },
    {
        id: "q10",
        topicId: "ratios-percent-stats-prob",
        topicLabel: "Data & Stats",
        difficulty: "Hard",
        question: "Out of 200 surveyed students, 120 prefer online classes. Among those preferring online classes, 3/4 are juniors. How many juniors prefer online classes?",
        options: ["90", "60", "150", "45"],
        answer: 0,
        explanation: "Online'ni tanlaganlar 120 ta. Ularning 3/4 qismi: 120 × (3/4) = 90."
    },
    // geometry-circles-trig
    {
        id: "q11",
        topicId: "geometry-circles-trig",
        topicLabel: "Geometry & Trig",
        difficulty: "Hard",
        question: "A circle has equation (x - 2)² + (y + 5)² = 49. What are the coordinates of the center and the length of its diameter?",
        options: [
            "Center (2, -5), diameter 14",
            "Center (-2, 5), diameter 7",
            "Center (2, -5), diameter 7",
            "Center (-2, 5), diameter 49"
        ],
        answer: 0,
        explanation: "Markaz (2, -5). r² = 49 => r = 7. Savolda DIAMETR so‘ralgan: 2r = 14."
    },
    {
        id: "q12",
        topicId: "geometry-circles-trig",
        topicLabel: "Geometry & Trig",
        difficulty: "Medium",
        question: "In right triangle ABC, ∠C = 90°. If cos(A) = 5/13, what is sin(B)?",
        options: ["5/13", "12/13", "13/5", "12/5"],
        answer: 0,
        explanation: "A va B o‘tkir burchaklar yig‘indisi 90° (B = 90° - A). sin(B) = sin(90° - A) = cos(A) = 5/13."
    }
];

// ==========================================
// 3. INGLIZCHA MATEMATIK LUG'AT
// ==========================================
const vocabListData = [
    { en: "At least / At most", uz: "Kamida / Ko‘pi bilan", cat: "Word Problem Clues", note: "At least = ≥ ; At most = ≤." },
    { en: "Perpendicular", uz: "Perpendikulyar", cat: "Geometry & Trig", note: "90° burchak ostida kesishadi; slope'lar ko‘paytmasi -1." },
    { en: "Tangent (to a circle)", uz: "Urinma", cat: "Geometry & Trig", note: "Aylanaga faqat 1 nuqtada tegadi; radius urinmaga perpendikulyar." },
    { en: "Inscribed angle", uz: "Ichki chizilgan burchak", cat: "Geometry & Trig", note: "Uchi aylanada bo‘lgan burchak; yoyning yarmiga teng." },
    { en: "Vertex", uz: "Cho‘qqi / Uchi", cat: "Advanced Math", note: "Parabola maksimum yoki minimum nuqtasi." },
    { en: "Remainder", uz: "Qoldiq", cat: "Advanced Math", note: "Bo‘lishdan keyin ortib qolgan qism." },
    { en: "Extraneous solution", uz: "Chet ildiz", cat: "Advanced Math", note: "Algebrada chiqadi, lekin asl tenglamani qanoatlantirmaydi." },
    { en: "Coefficient", uz: "Koeffitsiyent", cat: "Algebra", note: "O‘zgaruvchi oldidagi son (masalan, 7x da 7)." },
    { en: "Constant", uz: "O‘zgarmas son", cat: "Algebra", note: "O‘zgaruvchisiz alohida turgan son." },
    { en: "System of equations", uz: "Tenglamalar sistemasi", cat: "Algebra", note: "Bir vaqtda yechiladigan ikki yoki undan ortiq tenglama." },
    { en: "Median vs Mean", uz: "Mediana va O‘rta arifmetik", cat: "Data & Stats", note: "Median ekstremal (juda katta/kichik) sonlarga chidamli." },
    { en: "Margin of error", uz: "Xatolik chegarasi", cat: "Data & Stats", note: "So‘rovnoma natijasining mumkin bo‘lgan og‘ish oralig‘i." },
    { en: "Random sample", uz: "Tasodifiy namuna", cat: "Data & Stats", note: "Umumlashtirish uchun xolis tanlangan guruh." },
    { en: "Equivalent expression", uz: "Ekvivalent ifoda", cat: "Algebra", note: "Barcha x qiymatlarida bir xil qiymat qaytaradigan ifoda." }
];

// ==========================================
// 4. DESMOS REAL SENARIYLARI
// ==========================================
const desmosScenarios = [
    {
        title: "Senariy 1: Ikki tenglama kesishmasi (System of Equations)",
        desc: "Chiziqli yoki kvadrat/chiziqli sistemani qo‘lda ishlashga vaqt ketkazmang. Ikkalasini kiriting va kesishma nuqtasiga bosing.",
        expressions: ["3x + 2y = 14", "y = 2x - 7"],
        hint: "Kesishma nuqtasidagi x va y qiymatlarini ko‘ring."
    },
    {
        title: "Senariy 2: Parametr (k) ni slayder bilan topish",
        desc: "Tenglamada noma'lum koeffitsiyent bo‘lsa, 'k' ni yozib slider qo‘shing va shart bajariladigan holatni toping.",
        expressions: ["y = x^2 + k*x + 9", "k = 6"],
        hint: "k = 6 va k = -6 da parabola x o‘qiga bitta nuqtada tegadi."
    },
    {
        title: "Senariy 3: Ekvivalent ifodalarni grafik ustma-ustligi bilan tekshirish",
        desc: "Asl ifoda va javob variantidagi ifodani alohida qatorga yozing. Grafiklar bir xil chiziq bo‘lib tushsa — javob to‘g‘ri.",
        expressions: ["(x^2 - 9)/(x + 3)", "x - 3"],
        hint: "Ikkinchi ifodani o‘zgartirib, grafik mos tushishini kuzating."
    },
    {
        title: "Senariy 4: Aylana tenglamasi va markaz/radiusni ko‘rish",
        desc: "Kvadratlarni ajratishga qiynalsangiz, aylana tenglamasini to‘g‘ridan-to‘g‘ri kiriting — grafigi darhol chiziladi.",
        expressions: ["(x - 2)^2 + (y + 5)^2 = 49", "(2, -5)"],
        hint: "(2, -5) markaz nuqtasi, eng o‘ng va chap nuqtalar orasidagi masofa diametr."
    }
];

// ==========================================
// HOLAT (STATE) VA DESMOS INITSIALIZATSIYASI
// ==========================================
let inlineCalc = null;
let floatingCalc = null;
let drillAnswers = {};

let examIndex = 0;
let examAnswers = {};
let examTimerId = null;
let examSecondsLeft = 20 * 60;

window.addEventListener("DOMContentLoaded", () => {
    document.getElementById("stat-topics-count").textContent = topicsCatalog.length;
    document.getElementById("stat-questions-count").textContent = questionsBank.length;
    document.getElementById("exam-q-total").textContent = questionsBank.length;

    renderTopics();
    populateTopicSelect();
    renderTopicReview();
    renderVocab();
    renderDesmosScenarios();
    initDesmosCalculators();
});

function initDesmosCalculators() {
    if (!window.Desmos) return;

    const inlineEl = document.getElementById("desmos-inline-container");
    if (inlineEl && !inlineCalc) {
        inlineCalc = Desmos.GraphingCalculator(inlineEl, {
            keypad: true,
            expressions: true,
            settingsMenu: true
        });
    }

    const floatingEl = document.getElementById("desmos-floating-container");
    if (floatingEl && !floatingCalc) {
        floatingCalc = Desmos.GraphingCalculator(floatingEl, {
            keypad: true,
            expressions: true,
            settingsMenu: false
        });
    }
}

function switchTab(tabId, btnEl) {
    document.querySelectorAll(".panel").forEach(p => p.classList.remove("active"));
    document.querySelectorAll(".pill").forEach(b => b.classList.remove("active"));

    const targetPanel = document.getElementById(tabId);
    if (targetPanel) targetPanel.classList.add("active");
    if (btnEl) btnEl.classList.add("active");

    if (tabId === "desmos" && inlineCalc) {
        setTimeout(() => inlineCalc.resize(), 50);
    }
}

function openTopicInReview(topicId) {
    const select = document.getElementById("review-topic-select");
    select.value = topicId;
    renderTopicReview();

    const reviewPill = document.querySelector('.pill[data-tab="review"]');
    switchTab("review", reviewPill);
}

// ==========================================
// 1. MAVZULAR RENDER
// ==========================================
function renderTopics() {
    const container = document.getElementById("topics-list");
    container.innerHTML = topicsCatalog.map(t => `
        <article class="glass-card topic-card">
            <div class="topic-card-top">
                <span class="tag" style="margin-bottom:0;">${t.section}</span>
                <span class="topic-weight">${t.weight}</span>
            </div>
            <h3>${t.title}</h3>
            <ul class="topic-list">
                ${t.points.map(pt => `<li>${pt}</li>`).join("")}
            </ul>
            <button class="btn ghost-btn small-btn" onclick="openTopicInReview('${t.id}')">
                Mavzuni takrorlash va misollar →
            </button>
        </article>
    `).join("");
}

// ==========================================
// 2. MAVZU BO'YICHA TAKRORLASH
// ==========================================
function populateTopicSelect() {
    const select = document.getElementById("review-topic-select");
    select.innerHTML = topicsCatalog.map(t =>
        `<option value="${t.id}">${t.title}</option>`
    ).join("");
}

function resetCurrentTopicDrill() {
    const topicId = document.getElementById("review-topic-select").value;
    questionsBank
        .filter(q => q.topicId === topicId)
        .forEach(q => delete drillAnswers[q.id]);
    renderTopicReview();
}

function renderTopicReview() {
    const topicId = document.getElementById("review-topic-select").value;
    const topic = topicsCatalog.find(t => t.id === topicId) || topicsCatalog[0];

    // Eslatma va formulalar
    const cheatBox = document.getElementById("topic-cheat-sheet");
    cheatBox.innerHTML = `
        <span class="tag">TEZKOR ESLATMA</span>
        <h2>${topic.title}</h2>
        <div class="cheat-grid">
            ${topic.cheatSheet.map(item => `
                <div class="formula-chip">
                    <div>${item.label}</div>
                    <code>${item.formula}</code>
                </div>
            `).join("")}
        </div>
    `;

    // Ishlangan misollar
    const examplesBox = document.getElementById("topic-examples-box");
    examplesBox.innerHTML = topic.workedExamples.map(ex => `
        <div class="example-card">
            <div class="example-badge">${ex.title}</div>
            <p><strong>Savol:</strong> ${ex.problem}</p>
            <div class="example-steps"><strong>Yechim:</strong> ${ex.steps}</div>
        </div>
    `).join("");

    // Shu mavzu savollari
    const drillsBox = document.getElementById("topic-drills-box");
    const relatedQuestions = questionsBank.filter(q => q.topicId === topic.id);

    drillsBox.innerHTML = relatedQuestions.map((q, idx) => {
        const chosen = drillAnswers[q.id];
        const answered = chosen !== undefined;

        return `
            <div class="glass-card">
                <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem;">
                    <span class="tag" style="margin-bottom:0;">SAVOL #${idx + 1}</span>
                    <span class="topic-weight">${q.difficulty}</span>
                </div>
                <p class="q-text">${q.question}</p>
                <div class="options-list">
                    ${q.options.map((opt, optIdx) => {
                        let cls = "opt-btn";
                        if (answered) {
                            if (optIdx === q.answer) cls += " correct";
                            else if (optIdx === chosen) cls += " wrong";
                        }
                        return `
                            <button class="${cls}" ${answered ? "disabled" : ""}
                                onclick="answerTopicDrill('${q.id}', ${optIdx})">
                                <strong>${String.fromCharCode(65 + optIdx)}.</strong> ${opt}
                            </button>
                        `;
                    }).join("")}
                </div>
                ${answered ? `
                    <div class="exp-box">
                        <strong>Tushuntirish:</strong> ${q.explanation}
                    </div>
                ` : ""}
            </div>
        `;
    }).join("");
}

function answerTopicDrill(qId, optIdx) {
    drillAnswers[qId] = optIdx;
    renderTopicReview();
}

// ==========================================
// 3. LUG'AT RENDER VA QIDIRUV
// ==========================================
function renderVocab() {
    const query = (document.getElementById("vocab-search").value || "").trim().toLowerCase();
    const cat = document.getElementById("vocab-category-select").value;
    const container = document.getElementById("vocab-list");

    const filtered = vocabListData.filter(item => {
        const matchesCat = cat === "all" || item.cat === cat;
        const matchesText = !query ||
            item.en.toLowerCase().includes(query) ||
            item.uz.toLowerCase().includes(query) ||
            item.note.toLowerCase().includes(query);
        return matchesCat && matchesText;
    });

    if (filtered.length === 0) {
        container.innerHTML = `<div class="glass-card">Mos atama topilmadi.</div>`;
        return;
    }

    container.innerHTML = filtered.map(item => `
        <div class="vocab-card">
            <div class="vocab-top">
                <span class="vocab-en">${item.en}</span>
                <span class="vocab-cat">${item.cat}</span>
            </div>
            <div class="vocab-uz">${item.uz}</div>
            <div class="vocab-note">${item.note}</div>
        </div>
    `).join("");
}

// ==========================================
// 4. REAL IMTIHON REJIMI
// ==========================================
function startRealExam() {
    examIndex = 0;
    examAnswers = {};
    examSecondsLeft = 20 * 60;

    document.getElementById("exam-start-card").style.display = "none";
    document.getElementById("exam-result-box").style.display = "none";
    document.getElementById("exam-active-box").style.display = "block";

    renderExamQuestion();
    startExamTimer();
}

function startExamTimer() {
    clearInterval(examTimerId);
    updateTimerLabel();

    examTimerId = setInterval(() => {
        examSecondsLeft--;
        updateTimerLabel();
        if (examSecondsLeft <= 0) {
            finishRealExam();
        }
    }, 1000);
}

function updateTimerLabel() {
    const mins = Math.floor(examSecondsLeft / 60);
    const secs = examSecondsLeft % 60;
    document.getElementById("exam-timer").textContent =
        `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function renderExamQuestion() {
    const q = questionsBank[examIndex];
    document.getElementById("exam-progress-text").textContent =
        `Savol ${examIndex + 1} / ${questionsBank.length} (${q.topicLabel})`;

    // Savol raqamlari navigatori
    const navEl = document.getElementById("exam-q-nav");
    navEl.innerHTML = questionsBank.map((item, idx) => {
        let cls = "q-num-btn";
        if (examAnswers[idx] !== undefined) cls += " answered";
        if (idx === examIndex) cls += " current";
        return `<button class="${cls}" onclick="jumpToExamQuestion(${idx})">${idx + 1}</button>`;
    }).join("");

    // Savol kartasi
    const cardEl = document.getElementById("exam-question-card");
    cardEl.innerHTML = `
        <span class="tag">${q.difficulty}</span>
        <p class="q-text">${q.question}</p>
        <div class="options-list">
            ${q.options.map((opt, idx) => {
                const selected = examAnswers[examIndex] === idx ? "selected" : "";
                return `
                    <button class="opt-btn ${selected}" onclick="selectExamAnswer(${idx})">
                        <strong>${String.fromCharCode(65 + idx)}.</strong> ${opt}
                    </button>
                `;
            }).join("")}
        </div>
    `;

    document.getElementById("exam-prev-btn").disabled = examIndex === 0;
    document.getElementById("exam-next-btn").textContent =
        examIndex === questionsBank.length - 1 ? "Yakunlash ✓" : "Keyingi →";
}

function selectExamAnswer(optIdx) {
    examAnswers[examIndex] = optIdx;
    renderExamQuestion();
}

function jumpToExamQuestion(idx) {
    examIndex = idx;
    renderExamQuestion();
}

function moveExamQuestion(delta) {
    if (examIndex + delta >= questionsBank.length) {
        finishRealExam();
        return;
    }
    if (examIndex + delta < 0) return;
    examIndex += delta;
    renderExamQuestion();
}

function finishRealExam() {
    clearInterval(examTimerId);
    document.getElementById("exam-active-box").style.display = "none";

    let correct = 0;
    const reviewItems = questionsBank.map((q, idx) => {
        const picked = examAnswers[idx];
        const ok = picked === q.answer;
        if (ok) correct++;

        return `
            <div style="padding:0.9rem 0; border-bottom:1px solid var(--border);">
                <p><strong>${idx + 1}. ${q.question}</strong></p>
                <p style="margin-top:0.35rem; color:${ok ? "#34d399" : "#fb7185"};">
                    Sizning javobingiz: ${picked !== undefined ? q.options[picked] : "Javob berilmagan"}
                    ${ok ? " (To‘g‘ri)" : ` — To‘g‘ri javob: ${q.options[q.answer]}`}
                </p>
                <p style="font-size:0.88rem; color:var(--text-muted); margin-top:0.25rem;">${q.explanation}</p>
            </div>
        `;
    }).join("");

    const scaledScore = 200 + Math.round((correct / questionsBank.length) * 600);
    const resultBox = document.getElementById("exam-result-box");
    resultBox.style.display = "block";
    resultBox.innerHTML = `
        <span class="tag">EXAM REPORT</span>
        <h2>Imtihon yakunlandi</h2>
        <p style="font-size:1.4rem; margin:0.6rem 0;">
            Taxminiy SAT Math natija: <strong style="color:var(--accent);">${scaledScore} / 800</strong>
        </p>
        <p style="color:var(--text-muted);">To‘g‘ri javoblar: <strong>${correct}</strong> / ${questionsBank.length}</p>
        <button class="btn primary-btn" style="margin:1rem 0;" onclick="startRealExam()">Qayta ishlash</button>
        <h3 style="margin-top:0.5rem;">Savollar tahlili</h3>
        ${reviewItems}
    `;
}

// ==========================================
// 5. DESMOS LAB VA SUZUVCHI KALKULYATOR
// ==========================================
function renderDesmosScenarios() {
    const container = document.getElementById("desmos-scenarios");
    container.innerHTML = desmosScenarios.map((sc, i) => `
        <div class="glass-card scenario-card">
            <h3>${sc.title}</h3>
            <p style="color:var(--text-muted); font-size:0.92rem; margin-top:0.35rem;">${sc.desc}</p>
            <code>${sc.expressions.join("\n")}</code>
            <p style="font-size:0.84rem; color:#94a3b8; margin-bottom:0.75rem;">${sc.hint}</p>
            <button class="btn ghost-btn small-btn" onclick="loadScenarioIntoDesmos(${i})">
                Grafikka yuklash
            </button>
        </div>
    `).join("");
}

function loadScenarioIntoDesmos(idx) {
    const sc = desmosScenarios[idx];
    if (!sc) return;

    const targetCalc = inlineCalc || floatingCalc;
    if (!targetCalc) {
        initDesmosCalculators();
    }
    const activeCalc = inlineCalc || floatingCalc;
    if (!activeCalc) return;

    activeCalc.setBlank();
    sc.expressions.forEach((expr, index) => {
        activeCalc.setExpression({ id: `expr-${Date.now()}-${index}`, latex: expr });
    });
    activeCalc.resize();
}

function clearDesmos() {
    if (inlineCalc) inlineCalc.setBlank();
    if (floatingCalc) floatingCalc.setBlank();
}

function openCalculator() {
    const modal = document.getElementById("floating-calc-modal");
    modal.style.display = "block";
    if (!floatingCalc) initDesmosCalculators();
    if (floatingCalc) setTimeout(() => floatingCalc.resize(), 50);
}

function toggleCalculator() {
    const modal = document.getElementById("floating-calc-modal");
    const isOpen = modal.style.display === "block";
    if (isOpen) {
        modal.style.display = "none";
    } else {
        openCalculator();
    }
}
