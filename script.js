const basicFormulas = [
    // 集合与逻辑
    { formulaFront: "A \\cup B = \\{x | x \\in A \\text{ 或 } x \\in B\\}", formulaBlank: "", answer: "并集", cat: "函数" },
    { formulaFront: "A \\cap B = \\{x | x \\in A \\text{ 且 } x \\in B\\}", formulaBlank: "", answer: "交集", cat: "函数" },
    { formulaFront: "p \\Rightarrow q", formulaBlank: "", answer: "充分条件", cat: "函数" },
    { formulaFront: "p \\Leftrightarrow q", formulaBlank: "", answer: "充要条件", cat: "函数" },
    // 函数与导数
    { formulaFront: "f(x) = ", formulaBlank: "\\underline{\\quad}", answer: "ax^2 + bx + c", cat: "函数" },
    { formulaFront: "x = ", formulaBlank: "\\underline{\\quad}", answer: "\\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}", cat: "函数" },
    { formulaFront: "x_1 + x_2 = ", formulaBlank: "\\underline{\\quad}", answer: "-\\frac{b}{a}", cat: "函数" },
    { formulaFront: "x_1 x_2 = ", formulaBlank: "\\underline{\\quad}", answer: "\\frac{c}{a}", cat: "函数" },
    { formulaFront: "\\log_a(MN) = ", formulaBlank: "\\underline{\\quad}", answer: "\\log_a M + \\log_a N", cat: "函数" },
    { formulaFront: "\\log_a(\\frac{M}{N}) = ", formulaBlank: "\\underline{\\quad}", answer: "\\log_a M - \\log_a N", cat: "函数" },
    { formulaFront: "(x^n)' = ", formulaBlank: "\\underline{\\quad}", answer: "nx^{n-1}", cat: "函数" },
    { formulaFront: "(\\sin x)' = ", formulaBlank: "\\underline{\\quad}", answer: "\\cos x", cat: "函数" },
    { formulaFront: "(e^x)' = ", formulaBlank: "\\underline{\\quad}", answer: "e^x", cat: "函数" },
    { formulaFront: "(\\ln x)' = ", formulaBlank: "\\underline{\\quad}", answer: "\\frac{1}{x}", cat: "函数" },
    // 三角函数
    { formulaFront: "\\sin^2\\theta + \\cos^2\\theta = ", formulaBlank: "\\underline{\\quad}", answer: "1", cat: "三角" },
    { formulaFront: "\\tan\\theta = ", formulaBlank: "\\underline{\\quad}", answer: "\\frac{\\sin\\theta}{\\cos\\theta}", cat: "三角" },
    { formulaFront: "\\sin(\\alpha \\pm \\beta) = ", formulaBlank: "\\underline{\\quad}", answer: "\\sin\\alpha\\cos\\beta \\pm \\cos\\alpha\\sin\\beta", cat: "三角" },
    { formulaFront: "\\cos(\\alpha \\pm \\beta) = ", formulaBlank: "\\underline{\\quad}", answer: "\\cos\\alpha\\cos\\beta \\mp \\sin\\alpha\\sin\\beta", cat: "三角" },
    { formulaFront: "\\sin 2\\alpha = ", formulaBlank: "\\underline{\\quad}", answer: "2\\sin\\alpha\\cos\\alpha", cat: "三角" },
    { formulaFront: "\\cos 2\\alpha = ", formulaBlank: "\\underline{\\quad}", answer: "\\cos^2\\alpha - \\sin^2\\alpha", cat: "三角" },
    { formulaFront: "a^2 = b^2 + c^2 - ", formulaBlank: "\\underline{\\quad}", answer: "2bc\\cos A", cat: "三角" },
    { formulaFront: "\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C} = ", formulaBlank: "\\underline{\\quad}", answer: "2R", cat: "三角" },
    { formulaFront: "S = \\frac{1}{2}ab", formulaBlank: "\\underline{\\quad}", answer: "\\sin C", cat: "三角" },
    // 数列
    { formulaFront: "a_n = a_1 + ", formulaBlank: "\\underline{\\quad}", answer: "(n-1)d", cat: "数列" },
    { formulaFront: "S_n = ", formulaBlank: "\\underline{\\quad}", answer: "\\frac{n(a_1 + a_n)}{2}", cat: "数列" },
    { formulaFront: "a_n = a_1 ", formulaBlank: "\\underline{\\quad}", answer: "q^{n-1}", cat: "数列" },
    { formulaFront: "S_n = ", formulaBlank: "\\underline{\\quad}", answer: "\\frac{a_1(1-q^n)}{1-q}", cat: "数列" },
    { formulaFront: "2a_n = ", formulaBlank: "\\underline{\\quad}", answer: "a_{n-1} + a_{n+1}", cat: "数列" },
    { formulaFront: "a_n^2 = ", formulaBlank: "\\underline{\\quad}", answer: "a_{n-1} \\cdot a_{n+1}", cat: "数列" },
    // 向量
    { formulaFront: "\\vec{a} \\cdot \\vec{b} = ", formulaBlank: "\\underline{\\quad}", answer: "|\\vec{a}||\\vec{b}|\\cos\\theta", cat: "向量" },
    { formulaFront: "\\vec{a} \\parallel \\vec{b} \\Leftrightarrow ", formulaBlank: "\\underline{\\quad}", answer: "x_1y_2 - x_2y_1 = 0", cat: "向量" },
    { formulaFront: "\\vec{a} \\perp \\vec{b} \\Leftrightarrow ", formulaBlank: "\\underline{\\quad}", answer: "x_1x_2 + y_1y_2 = 0", cat: "向量" },
    // 解析几何
    { formulaFront: "d = ", formulaBlank: "\\underline{\\quad}", answer: "\\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}", cat: "解析几何" },
    { formulaFront: "k = ", formulaBlank: "\\underline{\\quad}", answer: "\\frac{y_2 - y_1}{x_2 - x_1}", cat: "解析几何" },
    { formulaFront: "(x-a)^2 + (y-b)^2 = ", formulaBlank: "\\underline{\\quad}", answer: "r^2", cat: "解析几何" },
    { formulaFront: "\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = ", formulaBlank: "\\underline{\\quad}", answer: "1", cat: "解析几何" },
    { formulaFront: "c^2 = ", formulaBlank: "\\underline{\\quad}", answer: "a^2 - b^2", cat: "解析几何" },
    { formulaFront: "\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = ", formulaBlank: "\\underline{\\quad}", answer: "1", cat: "解析几何" },
    { formulaFront: "y^2 = ", formulaBlank: "\\underline{\\quad}", answer: "2px", cat: "解析几何" },
    // 立体几何
    { formulaFront: "V_{锥} = ", formulaBlank: "\\underline{\\quad}", answer: "\\frac{1}{3}Sh", cat: "立体" },
    { formulaFront: "V_{球} = ", formulaBlank: "\\underline{\\quad}", answer: "\\frac{4}{3}\\pi r^3", cat: "立体" },
    { formulaFront: "S_{球} = ", formulaBlank: "\\underline{\\quad}", answer: "4\\pi r^2", cat: "立体" }
];

const advancedFormulas = [
    { formulaFront: "a^2 + b^2 \\ge ", formulaBlank: "\\underline{\\quad}", answer: "2ab", cat: "进阶拓展" },
    { formulaFront: "\\frac{a+b}{2} \\ge ", formulaBlank: "\\underline{\\quad}", answer: "\\sqrt{ab}", cat: "进阶拓展" },
    { formulaFront: "|a + b| \\le ", formulaBlank: "\\underline{\\quad}", answer: "|a| + |b|", cat: "进阶拓展" },
    { formulaFront: "\\tan(\\alpha \\pm \\beta) = ", formulaBlank: "\\underline{\\quad}", answer: "\\frac{\\tan\\alpha \\pm \\tan\\beta}{1 \\mp \\tan\\alpha\\tan\\beta}", cat: "进阶拓展" },
    { formulaFront: "|AB| = ", formulaBlank: "\\underline{\\quad}", answer: "\\sqrt{1+k^2}|x_1 - x_2|", cat: "进阶拓展" },
    { formulaFront: "P(X=k) = ", formulaBlank: "\\underline{\\quad}", answer: "C_n^k p^k (1-p)^{n-k}", cat: "进阶拓展" }
];
let currentMode = 'review';
let currentFormulas = [...basicFormulas];
let currentIndex = 0;
let wrongList = JSON.parse(localStorage.getItem("wrongFormulas")) || [];
let stats = JSON.parse(localStorage.getItem("studyStats")) || { total: 0, correct: 0, today: 0, lastDate: "" };let currentWrongItem = null;
function updateStats() {
    // 核心：判断是不是新的一天
    const todayStr = new Date().toLocaleDateString();
    if (stats.lastDate !== todayStr) {
        stats.lastDate = todayStr;
        stats.today = 0; // 新的一天，今日做题数清零
    }

    // 更新首页的学习数据
    document.getElementById("statLearned").textContent = stats.total;
    document.getElementById("statWrong").textContent = wrongList.length;
    document.getElementById("statMastered").textContent = stats.correct;

    // 更新“我的”页面数据
    document.getElementById("myTodayCount").textContent = stats.today;
    document.getElementById("myTotalCount").textContent = stats.total;
    const rate = stats.total === 0 ? 0 : Math.round((stats.correct / stats.total) * 100);
    document.getElementById("myCorrectRate").textContent = rate + "%";

    // 连续打卡天数（这里为了简化，我们就先用总天数或固定的天数代替，实际开发需比对年月日）
    // 这里我们直接用一个有趣的计算：打卡天数 = 学习总天数（模拟）
    let startDay = localStorage.getItem("startDay");
    if (!startDay) {
        startDay = new Date().toISOString();
        localStorage.setItem("startDay", startDay);
    }
    const daysDiff = Math.max(1, Math.ceil((new Date() - new Date(startDay)) / (1000 * 60 * 60 * 24)));
    document.getElementById("streakDays").textContent = daysDiff + " 天";

    // 保存数据
    localStorage.setItem("studyStats", JSON.stringify(stats));
}
function renderReviewList() {
    const listContainer = document.getElementById("reviewList");
    listContainer.innerHTML = "";
    currentFormulas.forEach((item, index) => {
        const div = document.createElement("div");
        div.className = "list-item";
        div.innerHTML = `<div class="list-formula" id="list-formula-${index}"></div>`;
        listContainer.appendChild(div);
        const fDiv = document.getElementById(`list-formula-${index}`);
       fDiv.textContent = "\\[ " + item.formulaFront + " \\]";
        if (typeof renderMathInElement === 'function') renderMathInElement(fDiv, { delimiters: [{left: '\\[', right: '\\]', display: true}] });
        div.onclick = () => {
            document.getElementById("reviewModal").style.display = "flex";
            const modalFormula = document.getElementById("modalFormula");
            modalFormula.textContent = "\\[ " + item.formulaFront + (item.formulaBlank || "") + " \\]";
            document.getElementById("modalDesc").textContent = "分类：" + item.cat;
            if (typeof renderMathInElement === 'function') renderMathInElement(modalFormula, { delimiters: [{left: '\\[', right: '\\]', display: true}] });
        };
    });
}

function renderTest() {
    if (currentFormulas.length === 0) return;
    const item = currentFormulas[currentIndex % currentFormulas.length];
    const displayFormula = item.formulaFront + (item.formulaBlank ? item.formulaBlank : "");
    const testFormulaEl = document.getElementById("testFormula");
    testFormulaEl.textContent = "\\[ " + displayFormula + " \\]";
    document.getElementById("answerInput").value = "";
    document.getElementById("feedback").textContent = "";
    document.getElementById("answerInput").disabled = false;
    document.getElementById("submitBtn").disabled = false;
    if (typeof renderMathInElement === 'function') renderMathInElement(testFormulaEl, { delimiters: [{left: '\\[', right: '\\]', display: true}] });
}

function checkAnswer() {
    const input = document.getElementById("answerInput");
    if (input.disabled) return;
    const userAnswer = input.value.trim();
    if (!userAnswer) return alert("请输入答案");
    const item = currentFormulas[currentIndex % currentFormulas.length];
    stats.total += 1;
    stats.today += 1;
    const fb = document.getElementById("feedback");
    const testFormulaEl = document.getElementById("testFormula");

    const cleanUser = userAnswer.replace(/\s+/g, '').replace(/\\/g, '');
    const cleanAns = item.answer.replace(/\s+/g, '').replace(/\\/g, '');

    if (cleanUser === cleanAns) {
        stats.correct += 1;
        fb.innerHTML = `Right ✔ 正确答案：<span class="blank-correct">${item.answer}</span>`;
        input.disabled = true; document.getElementById("submitBtn").disabled = true;
        testFormulaEl.textContent = "\\[ " + item.formulaFront + " \\color{#10b981}{" + item.answer + "} \\]";
        setTimeout(() => { currentIndex++; renderTest(); }, 1500);
    } else {
        fb.innerHTML = `Wrong ✘ 你的答案：<span class="blank-wrong">${userAnswer}</span> 正确答案：<span class="blank-correct-answer">${item.answer}</span>`;
        testFormulaEl.textContent = "\\[ " + item.formulaFront + " \\color{#ef4444}{\\text{" + userAnswer + "}} \\; \\color{#10b981}{" + item.answer + "} \\]";
        input.disabled = true; document.getElementById("submitBtn").disabled = true;
        if (!wrongList.find(w => w.answer === item.answer)) {
            wrongList.push(item);
            localStorage.setItem("wrongFormulas", JSON.stringify(wrongList));
        }
    }
    if (typeof renderMathInElement === 'function') renderMathInElement(testFormulaEl, { delimiters: [{left: '\\[', right: '\\]', display: true}] });
    localStorage.setItem("studyStats", JSON.stringify(stats));
    updateStats();
}

function renderWrongList() {
    const container = document.getElementById('wrongListContainer');
    container.innerHTML = "";
    if (wrongList.length === 0) {
        container.innerHTML = "<p style='color: #94a3b8; text-align: center; padding-top: 20px;'>太棒了，目前没有错题！</p >";
        return;
    }
    wrongList.forEach((item, index) => {
        const div = document.createElement('div');
        div.className = "wrong-item";
        div.innerHTML = `<div class="formula" id="w-form-${index}"></div><div class="desc">分类：${item.cat}</div>`;
        container.appendChild(div);
        const fDiv = document.getElementById(`w-form-${index}`);
        fDiv.textContent = "\\[ " + item.formulaFront + " \\color{#10b981}{" + item.answer + "} \\]";
        if (typeof renderMathInElement === 'function') renderMathInElement(fDiv, { delimiters: [{left: '\\[', right: '\\]', display: true}] });
        div.onclick = () => {
            currentWrongItem = item;
            document.getElementById("wrongModal").style.display = "flex";
            const modalFormula = document.getElementById("modalWrongFormula");
            modalFormula.textContent = "\\[ " + item.formulaFront + " \\color{#10b981}{" + item.answer + "} \\]";
            document.getElementById("modalWrongDesc").textContent = "正确答案：" + item.answer;
            if (typeof renderMathInElement === 'function') renderMathInElement(modalFormula, { delimiters: [{left: '\\[', right: '\\]', display: true}] });
        };
    });
}
document.addEventListener('DOMContentLoaded', () => {
    updateStats();
    renderReviewList();

    // 切换模式
    document.getElementById("btnReview").onclick = () => {
        currentMode = 'review';
        document.getElementById("btnReview").classList.add('active');
        document.getElementById("btnTest").classList.remove('active');
        document.getElementById("reviewContent").style.display = 'block';
        document.getElementById("testContent").style.display = 'none';
        currentFormulas = [...basicFormulas];
        renderReviewList();
    };
    document.getElementById("btnTest").onclick = () => {
        currentMode = 'test';
        document.getElementById("btnTest").classList.add('active');
        document.getElementById("btnReview").classList.remove('active');
        document.getElementById("reviewContent").style.display = 'none';
        document.getElementById("testContent").style.display = 'block';
        currentFormulas = [...basicFormulas];
        currentIndex = 0;
        renderTest();
    };

    // 提交与跳过
    document.getElementById("submitBtn").onclick = checkAnswer;
    document.getElementById("testSkipBtn").onclick = () => { currentIndex++; renderTest(); };
    document.getElementById("answerInput").onkeypress = (e) => { if (e.key === 'Enter') checkAnswer(); };

    // 标签过滤
    document.querySelectorAll('.tag').forEach(tag => {
        tag.onclick = (e) => {
            document.querySelectorAll('.tag').forEach(t => t.classList.remove('active'));
            e.target.classList.add('active');
            const cat = e.target.getAttribute('data-cat');
            if (currentMode === 'review') {
                currentFormulas = cat === 'advanced' ? [...advancedFormulas] : [...basicFormulas];
                renderReviewList();
            } else {
                currentFormulas = cat === 'all' ? [...basicFormulas, ...advancedFormulas] : [...basicFormulas, ...advancedFormulas].filter(f => f.cat === cat);
                currentIndex = 0;
                renderTest();
            }
        };
    });

    // 关闭弹窗
    document.getElementById("closeModalBtn").onclick = () => document.getElementById("reviewModal").style.display = "none";
    document.getElementById("closeWrongModalBtn").onclick = () => document.getElementById("wrongModal").style.display = "none";

    // 错题本功能
    document.getElementById("clearWrongBtn").onclick = () => {
        if (confirm("确定要清空所有错题吗？")) {
            wrongList = [];
            localStorage.removeItem("wrongFormulas");
            updateStats();
            renderWrongList();
        }
    };
    document.getElementById("reviewWrongBtn").onclick = () => {
        if (wrongList.length === 0) return alert("太棒了，没有错题需要重温！");
        currentFormulas = [...wrongList];
        currentIndex = 0;
        document.getElementById("nav-study").click();
        document.getElementById("btnTest").click();
        renderTest();
    };
    document.getElementById("removeWrongBtn").onclick = () => {
        if (currentWrongItem) {
            wrongList = wrongList.filter(item => item.answer !== currentWrongItem.answer);
            localStorage.setItem("wrongFormulas", JSON.stringify(wrongList));
            updateStats();
            document.getElementById("wrongModal").style.display = "none";
            renderWrongList();
        }
    };

    // 底部导航切换
    document.getElementById("nav-study").onclick = () => switchPage('nav-study', 'page-study', '学习', '每日定额');
    document.getElementById('nav-wrong').onclick = () => { switchPage('nav-wrong', 'page-wrong', '错题本', '复习回顾'); renderWrongList(); };
    document.getElementById('nav-data').onclick = () => switchPage('nav-data', 'page-data', '我的', '本地存储');
    
    function switchPage(navId, pageId, title, rightText) {
        document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
        document.querySelectorAll('.page').forEach(el => el.classList.remove('active'));
        document.getElementById(navId).classList.add('active');
        document.getElementById(pageId).classList.add('active');
        document.getElementById("pageTitle").textContent = title;
        document.getElementById("topRightText").textContent = rightText;
    }
});