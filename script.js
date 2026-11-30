// NutriQuest: simple JavaScript arrays, functions, events and localStorage.

const vitamins = [
    ["Vitamin A", "Supports vision, immune function and normal cell growth.", "Low intake may contribute to difficulty seeing in dim light and affect immune function.", "Carrots, sweet potatoes, spinach and fortified foods.", "🥕"],
    ["Vitamin B1 (Thiamin)", "Helps cells use energy and supports nerve function.", "Severe deficiency can affect the nervous system and heart.", "Whole grains, legumes, seeds and fortified foods.", "🌾"],
    ["Vitamin B2 (Riboflavin)", "Supports energy metabolism and normal cell function.", "Deficiency can affect the skin, mouth and eyes.", "Almonds, mushrooms, fortified foods and dairy products.", "🍄"],
    ["Vitamin B3 (Niacin)", "Supports energy metabolism and skin and nervous system function.", "Severe deficiency can cause pellagra.", "Peanuts, whole grains, mushrooms and legumes.", "🥜"],
    ["Vitamin B5 (Pantothenic acid)", "Helps form coenzyme A, used in many metabolic processes.", "Deficiency is rare and symptoms are nonspecific.", "Mushrooms, avocados, legumes and whole grains.", "🥑"],
    ["Vitamin B6", "Supports amino acid metabolism and neurotransmitter production.", "Deficiency may affect blood, skin and nervous system health.", "Chickpeas, potatoes, bananas and fortified foods.", "🍌"],
    ["Vitamin B7 (Biotin)", "Helps enzymes process fats, carbohydrates and proteins.", "Deficiency is rare but can affect skin and hair.", "Nuts, seeds, legumes and cooked foods containing biotin.", "🌰"],
    ["Vitamin B9 (Folate)", "Supports cell division and DNA formation.", "Deficiency can contribute to megaloblastic anemia.", "Lentils, leafy greens, beans and fortified grains.", "🥬"],
    ["Vitamin B12", "Supports blood cell formation and nervous system function.", "Deficiency can cause anemia and neurological problems.", "Fortified foods and supplements are key options for vegan diets; also found in animal foods.", "🧬"],
    ["Vitamin C", "Supports collagen formation and helps absorb non-heme iron.", "Deficiency can impair connective tissue and wound healing.", "Guava, citrus fruit, bell peppers, berries and tomatoes.", "🍊"],
    ["Vitamin D", "Helps absorb calcium and supports bone health.", "Deficiency may affect bone health.", "Sunlight, fortified foods and selected supplements.", "☀️"],
    ["Vitamin E", "Antioxidant that helps protect cells.", "Deficiency is uncommon but may affect nerves and muscles.", "Nuts, seeds and plant oils.", "🥜"],
    ["Vitamin K", "Supports blood clotting and bone-related processes.", "Deficiency can impair blood clotting.", "Leafy greens, broccoli and cabbage.", "🥦"]
];

const minerals = [
    ["Calcium", "Supports bones, teeth, muscle contraction and nerve signalling.", "Low intake over time may compromise bone health.", "Calcium-set tofu, fortified plant milks, selected greens and sesame.", "🦴"],
    ["Iron", "Needed to make hemoglobin, which carries oxygen.", "Iron-deficiency anemia can occur.", "Lentils, beans, tofu, seeds and fortified cereals.", "🫘"],
    ["Magnesium", "Participates in many enzyme reactions and muscle and nerve function.", "Low levels can cause symptoms; severe deficiency can be serious.", "Nuts, seeds, whole grains and leafy greens.", "🌰"],
    ["Zinc", "Supports immune function, growth and wound healing.", "Deficiency can affect growth, taste and immune function.", "Beans, nuts, seeds, whole grains and tofu.", "🌱"],
    ["Potassium", "Helps with fluid balance, nerve signalling and muscle function.", "Low potassium may affect muscles and heart rhythm.", "Potatoes, beans, bananas, vegetables and fruit.", "🍌"],
    ["Iodine", "Needed to make thyroid hormones.", "Deficiency can disrupt thyroid function.", "Iodized salt and some seafood; seaweed levels vary widely.", "🧂"],
    ["Phosphorus", "Helps form bones and teeth and is part of energy-related molecules.", "Disorders usually relate to broader health issues or severe imbalances.", "Beans, nuts, whole grains and many foods.", "🫘"],
    ["Selenium", "Supports antioxidant enzymes and thyroid metabolism.", "Deficiency is uncommon; excessive intake can also be harmful.", "Grains, legumes and nuts; amounts vary with soil.", "🌾"],
    ["Copper", "Helps with iron metabolism and connective tissue formation.", "Deficiency is uncommon and may affect blood and nerves.", "Nuts, seeds, legumes and whole grains.", "🥜"],
    ["Manganese", "Participates in enzymes involved in metabolism and bone formation.", "Deficiency is rare in people eating varied diets.", "Whole grains, nuts, legumes and tea.", "🌿"],
    ["Fluoride", "Helps protect teeth from decay.", "Insufficient exposure can increase risk of tooth decay.", "Fluoridated water and dental products; do not ingest dental products.", "🦷"],
    ["Chloride", "Helps maintain fluid balance and forms part of stomach acid.", "Imbalances are usually related to medical conditions.", "Salt and many foods.", "🧂"],
    ["Sodium", "Helps regulate fluid balance and nerve signalling.", "Very low blood sodium is a medical issue; excess dietary sodium can be a concern.", "Foods naturally contain sodium; table salt adds more.", "💧"]
];

const macros = [
    ["Carbohydrates", "A major energy source. Fibre-rich carbohydrate foods support digestive health.", "No single deficiency condition; dietary balance and energy needs matter.", "Whole grains, fruit, vegetables and legumes.", "🍞"],
    ["Protein", "Provides amino acids for tissue, enzymes and many body functions.", "Inadequate intake over time can affect tissue maintenance.", "Beans, lentils, tofu, soy foods, nuts and seeds.", "🫘"],
    ["Fats", "Provide energy, support cell membranes and help absorb fat-soluble vitamins.", "Dietary fat is important; quality and overall pattern matter.", "Nuts, seeds, avocados and plant oils.", "🥑"]
];

const categories = [
    { name: "Vitamins", type: "vitamin", items: vitamins },
    { name: "Minerals", type: "mineral", items: minerals },
    { name: "Macros", type: "macro", items: macros }
];

const foodItems = [
    ["🍊", "Vitamin C", "Guava, citrus, bell peppers and berries", "vitamin c citrus guava"],
    ["🥕", "Vitamin A", "Carrots, pumpkin, sweet potatoes and leafy greens", "vitamin a carrots"],
    ["🫘", "Iron", "Lentils, beans, tofu and pumpkin seeds", "iron beans lentils"],
    ["🥜", "Vitamin E", "Sunflower seeds, almonds and plant oils", "vitamin e nuts"],
    ["🥬", "Vitamin K", "Spinach, kale, broccoli and cabbage", "vitamin k greens"],
    ["🧃", "Vitamin B12", "Fortified foods; supplements may be needed for vegan diets", "b12 fortified vegan"],
    ["🦴", "Calcium", "Fortified plant milk, calcium-set tofu and selected greens", "calcium tofu"],
    ["🌰", "Magnesium", "Pumpkin seeds, cashews, whole grains and legumes", "magnesium"],
    ["🥔", "Potassium", "Potatoes, bananas, beans and vegetables", "potassium"],
    ["🌱", "Zinc", "Beans, lentils, nuts and seeds", "zinc"]
];

const questions = [
    {
        q: "Which vitamin supports collagen formation and helps the body absorb non-heme iron?",
        a: ["Vitamin A", "Vitamin C", "Vitamin K", "Vitamin E"],
        correct: 1,
        ex: "Vitamin C supports collagen formation and enhances non-heme iron absorption."
    },
    {
        q: "Which mineral is a component of hemoglobin?",
        a: ["Calcium", "Iodine", "Iron", "Potassium"],
        correct: 2,
        ex: "Iron is part of hemoglobin, which helps carry oxygen in the blood."
    },
    {
        q: "Which nutrient group provides amino acids?",
        a: ["Protein", "Vitamin C", "Water", "Minerals"],
        correct: 0,
        ex: "Proteins provide amino acids used in many body structures and functions."
    },
    {
        q: "Which vitamin helps the body absorb calcium?",
        a: ["Vitamin B12", "Vitamin D", "Vitamin E", "Vitamin K"],
        correct: 1,
        ex: "Vitamin D helps the body absorb calcium."
    },
    {
        q: "Which is a plant-based source of protein?",
        a: ["Lentils", "Orange juice", "Table salt", "Water"],
        correct: 0,
        ex: "Lentils are a plant-based source of protein."
    }
];

let activeFilter = "all";
let quizIndex = 0;
let selectedAnswer = null;
let answered = false;
let roundXP = 0;
let quizFinished = false;

let xp = Number(localStorage.getItem("nutriquestXP") || 0);
let username = localStorage.getItem("nutriquestName") || "Explorer";
let mode = localStorage.getItem("nutriquestMode") || "";

const $ = id => document.getElementById(id);

function cardsMarkup(items, type) {
    return items.map(item => {
        let searchable = item.join(" ").toLowerCase();

        return `<article class="detail-card" data-type="${type}" data-search="${searchable}">
            <div style="font-size:2.1rem">${item[4]}</div>
            <span class="detail-label">${type === "vitamin" ? "Vitamin guide" : type === "mineral" ? "Mineral guide" : "Macro guide"}</span>
            <h3>${item[0]}</h3>
            <p><strong>Role:</strong> ${item[1]}</p>
            <p><strong>Deficiency/low intake:</strong> ${item[2]}</p>
            <p class="sources"><strong>Sources:</strong> ${item[3]}</p>
        </article>`;
    }).join("");
}

function renderLibrary() {
    let all = categories
        .filter(c => activeFilter === "all" || c.type === activeFilter)
        .map(c => cardsMarkup(c.items, c.type))
        .join("");

    $("combinedLibrary").innerHTML = all;
    applySearch();
}

function applySearch() {
    let term = $("nutrientSearch").value.toLowerCase();

    document.querySelectorAll(".detail-card[data-type]").forEach(card => {
        let match = card.dataset.search.includes(term);
        let typeMatch = activeFilter === "all" || card.dataset.type === activeFilter;

        card.style.display = match && typeMatch ? "" : "none";
    });
}

renderLibrary();

$("nutrientSearch").addEventListener("input", applySearch);

document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        activeFilter = btn.dataset.filter;

        document.querySelectorAll(".filter-btn").forEach(b =>
            b.classList.toggle("active", b === btn)
        );

        renderLibrary();
    });
});

function renderFood(term = "") {
    let matches = foodItems.filter(f =>
        f.slice(1).join(" ").toLowerCase().includes(term.toLowerCase())
    );

    $("foodGrid").innerHTML = matches.length
        ? matches.map(f => `<article class="food-card">
            <div class="emoji">${f[0]}</div>
            <h3>${f[1]}</h3>
            <p>${f[2]}</p>
        </article>`).join("")
        : "<p>No matches. Try another search.</p>";
}

renderFood();

$("foodSearch").addEventListener("input", e => renderFood(e.target.value));

function addXP(points) {
    xp += points;
    localStorage.setItem("nutriquestXP", xp);
    updateProgress();
}

function showQuestion() {
    selectedAnswer = null;
    answered = false;
    quizFinished = false;

    $("quizProgress").textContent = `QUESTION ${quizIndex + 1} / ${questions.length}`;
    $("quizProgressBar").style.width = `${quizIndex / questions.length * 100}%`;

    $("questionText").textContent = questions[quizIndex].q;
    $("feedback").textContent = "";

    $("nextQuestion").disabled = true;
    $("nextQuestion").textContent = "Check answer";

    $("answerList").innerHTML = questions[quizIndex].a
        .map((a, i) => `<button class="answer" data-index="${i}">${a}</button>`)
        .join("");

    document.querySelectorAll(".answer").forEach(b => {
        b.addEventListener("click", () => {
            if (answered) return;

            selectedAnswer = Number(b.dataset.index);

            document.querySelectorAll(".answer").forEach(x =>
                x.classList.remove("selected")
            );

            b.classList.add("selected");
            $("nextQuestion").disabled = false;
        });
    });
}

function finishQuiz() {
    quizFinished = true;

    $("questionText").textContent = `Quiz complete! You earned ${roundXP} XP this round.`;
    $("answerList").innerHTML = "";

    $("feedback").textContent = "Explore the library or restart the quiz to keep learning.";
    $("quizProgressBar").style.width = "100%";

    $("nextQuestion").textContent = "Restart quiz";
    $("nextQuestion").disabled = false;
}

$("nextQuestion").addEventListener("click", () => {
    if (quizFinished) {
        quizIndex = 0;
        roundXP = 0;
        showQuestion();
        return;
    }

    if (!answered) {
        if (selectedAnswer === null) return;

        answered = true;

        let correct = selectedAnswer === questions[quizIndex].correct;

        document.querySelectorAll(".answer").forEach((b, i) => {
            if (i === questions[quizIndex].correct) {
                b.classList.add("correct");
            } else if (i === selectedAnswer) {
                b.classList.add("incorrect");
            }

            b.disabled = true;
        });

        $("feedback").textContent =
            (correct ? "Correct! +10 XP. " : "Not quite. ") +
            questions[quizIndex].ex;

        if (correct) {
            roundXP += 10;
            addXP(10);
        }

        $("nextQuestion").textContent =
            quizIndex === questions.length - 1 ? "Finish quiz" : "Next question";

        return;
    }

    if (quizIndex < questions.length - 1) {
        quizIndex++;
        showQuestion();
    } else {
        finishQuiz();
    }
});

function updateProgress() {
    let level = Math.floor(xp / 100) + 1;
    let inside = xp % 100;

    let names = ["Rookie", "Food Scout", "Nutrition Explorer", "Wellness Wizard", "Master Explorer"];

    let title = names[Math.min(level - 1, names.length - 1)];

    $("playerLevel").textContent = `Level ${level} · ${title}`;
    $("playerXP").textContent = `${xp} XP`;

    $("levelProgress").style.width = inside + "%";
    $("levelProgressLabel").textContent = `${inside} / 100 XP to next level`;
    $("levelLabel").textContent = `LEVEL ${level}`;

    renderRanks();
}

function renderRanks() {
    let demo = [
        { n: "GreenGuru", x: 560, e: "🥑" },
        { n: "VitaminVibes", x: 430, e: "🍊" },
        { n: "BeanBrain", x: 270, e: "🫘" }
    ];

    let players = [...demo, { n: username, x: xp, e: "🧑‍🚀", you: true }]
        .sort((a, b) => b.x - a.x);

    $("leaderboard").innerHTML = players.map((p, i) =>
        `<div class="rank-row ${p.you ? "you" : ""}">
            <span class="rank-num">#${i + 1}</span>
            <span class="rank-name"><span>${p.e}</span>${p.n}${p.you ? " (you)" : ""}</span>
            <span class="rank-xp">${p.x} XP</span>
        </div>`
    ).join("");
}

updateProgress();

function setMode(chosen) {
    mode = chosen;
    localStorage.setItem("nutriquestMode", mode);

    document.body.classList.remove("mode-kids", "mode-grown", "mode-neutral");
    document.body.classList.add("mode-" + mode);

    $("ageScreen").classList.add("hidden");
    $("website").classList.remove("hidden");

    $("userGreeting").textContent = `Hi, ${username}!`;

    if (mode === "kids") {
        $("heroEyebrow").textContent = "WELCOME, JUNIOR FOOD EXPLORER!";
        $("heroTitle").innerHTML = "Food is fun.<br><span>Let's learn together!</span>";
        $("heroIntro").textContent = "Discover colourful foods, learn how nutrients help us and play friendly quizzes!";
        $("heroEmoji").textContent = "🍉";
        $("artLabel").textContent = "Play • Learn • Grow";
        $("libraryIntro").textContent = "Explore friendly nutrient cards with simple facts and colourful food examples.";
    } else {
        $("heroEyebrow").textContent = "YOUR NUTRITION LEARNING SPACE";
        $("heroTitle").innerHTML = "Understand nutrition.<br><span>Explore the science.</span>";
        $("heroIntro").textContent = "Explore organized nutrient guides, food sources, roles and deficiency information, then test your knowledge.";
        $("heroEmoji").textContent = "🥑";
        $("artLabel").textContent = "Discover • Understand • Apply";
        $("libraryIntro").textContent = "Search and filter an expanded nutrient reference library, with concise summaries and food sources.";
    }
}

function showLogin() {
    $("loginScreen").classList.remove("hidden");
    $("ageScreen").classList.add("hidden");
    $("website").classList.add("hidden");

    document.body.classList.remove("mode-kids", "mode-grown");
    document.body.classList.add("mode-neutral");
}

function showAge() {
    $("loginScreen").classList.add("hidden");
    $("ageScreen").classList.remove("hidden");
    $("website").classList.add("hidden");
}

$("loginForm").addEventListener("submit", e => {
    e.preventDefault();

    username = $("displayName").value.trim() || "Explorer";
    localStorage.setItem("nutriquestName", username);

    showAge();
});

document.querySelectorAll(".age-card").forEach(card => {
    card.addEventListener("click", () => setMode(card.dataset.mode));
});

$("switchMode").addEventListener("click", showAge);
$("logoutBtn").addEventListener("click", showLogin);

$("resetProgress").addEventListener("click", () => {
    if (confirm("Reset saved XP to zero?")) {
        xp = 0;
        localStorage.removeItem("nutriquestXP");
        updateProgress();
    }
});

$("menuToggle").addEventListener("click", () =>
    $("navLinks").classList.toggle("open")
);

document.querySelectorAll("#navLinks a").forEach(a => {
    a.addEventListener("click", () =>
        $("navLinks").classList.remove("open")
    );
});

// FIX: Render the first quiz question on page load.
showQuestion();

if (localStorage.getItem("nutriquestName")) {
    username = localStorage.getItem("nutriquestName");
    showAge();
} else {
    showLogin();
}
