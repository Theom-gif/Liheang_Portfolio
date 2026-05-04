document.addEventListener("DOMContentLoaded", function () {
    const skillData = [
        {
            name: "HTML5",
            category: "frontend",
            level: 95,
            description: "Semantic structure, accessibility, and clean page foundations.",
            tags: ["Semantic", "Accessible", "Responsive"]
        },
        {
            name: "CSS3 / SCSS",
            category: "frontend",
            level: 90,
            description: "Layouts, visual polish, responsive design, and reusable styling.",
            tags: ["Layout", "Animation", "Design"]
        },
        {
            name: "JavaScript",
            category: "frontend",
            level: 70,
            description: "Interactive logic, DOM updates, and dynamic UI behavior.",
            tags: ["ES6+", "DOM", "UI"]
        },
        {
            name: "Responsive Design",
            category: "frontend",
            level: 92,
            description: "Mobile-first interfaces that adapt smoothly to every screen.",
            tags: ["Mobile First", "Flexible", "Cross-device"]
        },
        {
            name: "React.js",
            category: "frontend",
            level: 75,
            description: "Component-driven interfaces and reusable frontend patterns.",
            tags: ["Components", "State", "Hooks"]
        },
        {
            name: "Git",
            category: "tools",
            level: 85,
            description: "Version control for safe collaboration and organized history.",
            tags: ["Branching", "Commit", "Workflow"]
        },
        {
            name: "GitHub",
            category: "tools",
            level: 85,
            description: "Code hosting, collaboration, pull requests, and project tracking.",
            tags: ["Repo", "PRs", "Collab"]
        },
        {
            name: "Figma",
            category: "tools",
            level: 80,
            description: "UI design, prototypes, and handoff-friendly design systems.",
            tags: ["Wireframe", "Prototype", "UI"]
        },
        {
            name: "Jira",
            category: "productivity",
            level: 75,
            description: "Task tracking, sprint planning, and team workflow organization.",
            tags: ["Agile", "Tasks", "Sprint"]
        },
        {
            name: "Laravel",
            category: "backend",
            level: 70,
            description: "PHP application structure, routing, and backend feature delivery.",
            tags: ["PHP", "MVC", "API"]
        },
        {
            name: "AWS",
            category: "cloud",
            level: 65,
            description: "Basic cloud deployment, hosting, and infrastructure awareness.",
            tags: ["Deploy", "Cloud", "Services"]
        },
        {
            name: "WordPress",
            category: "backend",
            level: 78,
            description: "Site setup, customization, and content management workflows.",
            tags: ["CMS", "Themes", "Plugins"]
        },
        {
            name: "MS Office",
            category: "productivity",
            level: 88,
            description: "Documentation, spreadsheets, presentations, and daily productivity.",
            tags: ["Docs", "Sheets", "Slides"]
        },
        {
            name: "Data Analysis",
            category: "productivity",
            level: 72,
            description: "Organizing data, spotting patterns, and turning numbers into insight.",
            tags: ["Reporting", "Insights", "Charts"]
        }
    ];

    const skillCards = document.getElementById("skills-cards");
    const featuredSkill = document.getElementById("featured-skill");
    const tabs = Array.from(document.querySelectorAll(".skill-tab"));

    if (!skillCards || !featuredSkill || tabs.length === 0) {
        return;
    }

    let activeFilter = "all";
    let activeSkillName = skillData[0].name;

    function categoryLabel(category) {
        const labels = {
            frontend: "Frontend",
            tools: "Tools",
            backend: "Backend",
            productivity: "Productivity",
            cloud: "Cloud"
        };

        return labels[category] || "Skill";
    }

    function getFilteredSkills(filter) {
        return filter === "all" ? skillData : skillData.filter((skill) => skill.category === filter);
    }

    function renderFeatured(skill) {
        featuredSkill.innerHTML = `
            <span class="featured-badge">${categoryLabel(skill.category)}</span>
            <h3>${skill.name}</h3>
            <p>${skill.description}</p>
            <div class="featured-meta">
                <span>Level</span>
                <strong>${skill.level}%</strong>
            </div>
            <div class="featured-bar">
                <div class="featured-fill" style="width: ${skill.level}%;"></div>
            </div>
        `;
    }

    function renderSkills(filter) {
        const visibleSkills = getFilteredSkills(filter);

        if (!visibleSkills.length) {
            skillCards.innerHTML = `<p class="contact-intro">No skills found for this category.</p>`;
            return;
        }

        if (!visibleSkills.some((skill) => skill.name === activeSkillName)) {
            activeSkillName = visibleSkills[0].name;
        }

        skillCards.innerHTML = visibleSkills
            .map((skill) => `
                <button type="button" class="skill-card ${skill.name === activeSkillName ? "is-active" : ""}" data-skill="${skill.name}">
                    <div class="skill-card-top">
                        <div>
                            <h3>${skill.name}</h3>
                            <p class="skill-desc">${skill.description}</p>
                        </div>
                        <span class="skill-level">${skill.level}%</span>
                    </div>
                    <div class="skill-meta">
                        <div class="skill-track">
                            <div class="skill-fill" style="width: 0%;" data-width="${skill.level}%"></div>
                        </div>
                    </div>
                    <div class="skill-tags">
                        ${skill.tags.map((tag) => `<span class="skill-tag">${tag}</span>`).join("")}
                    </div>
                </button>
            `)
            .join("");

        const selectedSkill = skillData.find((skill) => skill.name === activeSkillName) || visibleSkills[0];
        renderFeatured(selectedSkill);

        requestAnimationFrame(() => {
            skillCards.querySelectorAll(".skill-fill").forEach((fill, index) => {
                setTimeout(() => {
                    fill.style.width = fill.dataset.width || "0%";
                }, index * 60);
            });
        });
    }

    tabs.forEach((tab) => {
        tab.addEventListener("click", () => {
            activeFilter = tab.dataset.filter || "all";
            tabs.forEach((item) => item.classList.toggle("is-active", item === tab));
            renderSkills(activeFilter);
        });
    });

    skillCards.addEventListener("click", (event) => {
        const card = event.target.closest(".skill-card");
        if (!card) {
            return;
        }

        activeSkillName = card.dataset.skill;
        skillCards.querySelectorAll(".skill-card").forEach((item) => {
            item.classList.toggle("is-active", item.dataset.skill === activeSkillName);
        });

        const selectedSkill = skillData.find((skill) => skill.name === activeSkillName);
        if (selectedSkill) {
            renderFeatured(selectedSkill);
        }
    });

    renderSkills(activeFilter);
});
