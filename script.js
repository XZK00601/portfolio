// ==========================================
// 1. 資料結構 (Data Model)
// ==========================================
const skillsData = [
    { title: "Programming (程式語言)", items: ["C 語言", "Verilog (硬體描述語言)", "Python"] },
    { title: "AI / ML (人工智慧)", items: ["生成式 AI 工具應用", "Prompt Engineering"] },
    { title: "Web (網頁技術)", items: ["HTML5", "CSS3 (響應式設計)", "JavaScript"] },
    { title: "Tools & Soft Skills", items: ["Git / GitHub", "數位電路實驗儀器", "泰語 (精通 / 跨國溝通優勢)"] }
];

const projectsData = [
    {
        projectName: "AI x EV 智電解碼 - 個人網站",
        shortDesc: "展現電機專業與東南亞發展願景的展示平台",
        detailedDesc: "採用純前端技術打造具備科技感的單頁式響應式網站 (SPA)。透過動態資料渲染技術，成功將個人硬實力與前進東南亞 EV 產業的目標具象化。",
        techStack: ["HTML5", "CSS3", "JavaScript"],
        link: "https://github.com/", // 替換為真實連結
        status: "active" 
    },
    {
        projectName: "數位邏輯電路整合開發",
        shortDesc: "基於實體 IC 與 Verilog 的硬體邏輯驗證",
        detailedDesc: "結合硬體描述語言與麵包板實作，成功設計並驗證 7400、7402 等邏輯閘的特定功能。達成將抽象數學邏輯轉化為具體實體電路驅動的實務成果。",
        techStack: ["Verilog", "數位邏輯", "硬體除錯"],
        link: "",
        status: "pending" // 沒有連結的狀態
    }
];

const coursesData = [
    {
        courseName: "數位系統設計與實驗",
        category: "硬體設計",
        skills: ["Verilog", "邏輯閘設計", "74系列 IC"],
        description: "具備使用 Verilog 及 74 系列 IC 進行硬體描述與實體電路佈線的能力，能獨立完成硬體除錯。"
    },
    {
        courseName: "線性代數",
        category: "數學基礎",
        skills: ["矩陣運算", "Null Space推導", "邏輯證明"],
        description: "培養極簡且嚴謹的數學證明邏輯，掌握矩陣運算與空間基底的推導技巧，奠定演算法基礎。"
    },
    {
        courseName: "Python 生成式 AI 實作",
        category: "軟體應用",
        skills: ["Python", "生成式 AI", "Prompt"],
        description: "掌握 Python 基礎，並能有效運用大型語言模型協助開發，將 AI 工具導入實作流程。"
    }
];

// ==========================================
// 2. 互動與渲染邏輯 (UI Logic)
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    
    // --- 手機版導覽列開關邏輯 ---
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');

    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', (e) => {
            e.stopPropagation(); // 防止點擊事件冒泡
            const isActive = navLinks.classList.toggle('active');
            mobileMenuBtn.setAttribute('aria-expanded', isActive); // 無障礙狀態更新
        });

        // 點擊連結後自動收起選單
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                mobileMenuBtn.setAttribute('aria-expanded', 'false');
            });
        });

        // 點擊畫面其他地方時自動收起選單
        document.addEventListener('click', (e) => {
            if (!navLinks.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
                navLinks.classList.remove('active');
                mobileMenuBtn.setAttribute('aria-expanded', 'false');
            }
        });
    }

    // --- 動態渲染 Skills ---
    const skillsContainer = document.getElementById('skills-container');
    if (skillsContainer) {
        skillsContainer.innerHTML = skillsData.map(skill => `
            <div class="skill-category">
                <h3>${skill.title}</h3>
                <ul>
                    ${skill.items.map(item => `<li>${item}</li>`).join('')}
                </ul>
            </div>
        `).join('');
    }

    // --- 動態渲染 Projects ---
    const projectsContainer = document.getElementById('projects-container');
    if (projectsContainer) {
        projectsContainer.innerHTML = projectsData.map(project => {
            // 判斷按鈕狀態
            const buttonHtml = project.status === 'active' && project.link 
                ? `<a href="${project.link}" target="_blank" rel="noopener noreferrer" class="btn btn-outline" style="padding: 8px 15px; font-size: 0.9rem; align-self: flex-start;">View Project</a>`
                : `<span class="btn disabled" style="padding: 8px 15px; font-size: 0.9rem; align-self: flex-start;">Coming Soon</span>`;

            return `
            <div class="card">
                <h3>${project.projectName}</h3>
                <div class="subtitle">${project.shortDesc}</div>
                <div class="tags-container">
                    ${project.techStack.map(tech => `<span class="tag">${tech}</span>`).join('')}
                </div>
                <p>${project.detailedDesc}</p>
                ${buttonHtml}
            </div>
        `}).join('');
    }

    // --- 動態渲染 Courses ---
    const coursesContainer = document.getElementById('courses-container');
    if (coursesContainer) {
        coursesContainer.innerHTML = coursesData.map(course => `
            <div class="card">
                <h3>${course.courseName}</h3>
                <div class="subtitle">[${course.category}]</div>
                <div class="tags-container">
                    ${course.skills.map(skill => `<span class="tag">${skill}</span>`).join('')}
                </div>
                <p>${course.description}</p>
            </div>
        `).join('');
    }
});