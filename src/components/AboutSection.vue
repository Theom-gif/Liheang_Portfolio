<template>
    <section id="about" class="section about-section-new">
        <div class="container">
            <div class="section-heading">
                <p class="section-kicker">Who I Am</p>
                <h2 class="section-title">About Me</h2>
            </div>
            
            <div class="about-panel">
                <div class="about-media">
                    <div class="profile-img-container">
                        <img src="/images/image copy 2.png" alt="Liheang portrait" class="profile-img">
                        <div class="profile-img-overlay"></div>
                    </div>
                    
                    <div class="about-fact-new">
                        <div class="fact-icon">
                            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle><circle cx="12" cy="12" r="2"></circle></svg>
                        </div>
                        <div class="fact-text">
                            <span class="fact-label">Current Focus</span>
                            <strong>IT Web Programming</strong>
                            <span class="fact-sub">at Passerelles Numeriques Cambodia</span>
                        </div>
                    </div>
                </div>
                
                <div class="about-content">
                    <div class="about-text-content">
                        <p class="about-lead">I am an IT Web Programming student at Passerelles Numeriques Cambodia, expected to graduate in January 2027. I focus on building clean, responsive web applications with HTML, CSS, JavaScript, PHP, and Laravel.</p>
                        <p>Through real-world projects like an e-commerce website, POS system, quiz app, and e-library system, I have gained experience in frontend development, backend logic, database management, and teamwork.</p>
                        <p>I enjoy learning new technologies, solving problems with clean code, and growing into a full-stack developer who can contribute to reliable digital solutions.</p>
                    </div>
                    
                    <div class="about-highlights-new">
                        <div class="highlight-card yellow-card">
                            <div class="card-icon-wrapper">
                                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"></path><path d="M6 12v5c3 3 9 3 12 0v-5"></path></svg>
                            </div>
                            <div class="card-info">
                                <strong>2027</strong>
                                <span>Expected graduation</span>
                            </div>
                        </div>
                        
                        <div class="highlight-card green-card">
                            <div class="card-icon-wrapper">
                                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path></svg>
                            </div>
                            <div class="card-info">
                                <strong>4+</strong>
                                <span>Real-world projects</span>
                            </div>
                        </div>
                        
                        <div class="highlight-card grey-card">
                            <div class="card-icon-wrapper">
                                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>
                            </div>
                            <div class="card-info">
                                <strong>Full-stack</strong>
                                <span>Growth goal</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup>
</script>

<style scoped>
.about-section-new {
    position: relative;
    background-color: var(--bg);
    overflow: hidden;
}

.about-panel {
    display: grid;
    grid-template-columns: 260px 1fr;
    gap: 2.5rem;
    padding: 2.5rem;
    background: #ffffff;
    border-radius: 32px;
    box-shadow: 0 24px 50px rgba(0, 0, 0, 0.04);
    border: 1px solid var(--border);
}

.about-media {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
}

.profile-img-container {
    position: relative;
    border-radius: 24px;
    overflow: hidden;
    background-color: #f8f9fa;
}

.profile-img {
    width: 100%;
    aspect-ratio: 1 / 1.2;
    object-fit: cover;
    object-position: top;
    display: block;
}

.profile-img-overlay {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 40%;
    background: linear-gradient(to top, rgba(255,255,255,1), transparent);
}

.about-fact-new {
    background-color: #ffffff;
    border: 1px solid var(--border);
    color: var(--text);
    padding: 0.6rem 0.9rem;
    border-radius: 12px;
    display: flex;
    align-items: center;
    gap: 0.6rem;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
    position: relative;
    overflow: hidden;
}

.about-fact-new::before {
    content: '';
    position: absolute;
    right: -20px;
    top: -20px;
    width: 100px;
    height: 100px;
    background-color: rgba(245, 158, 11, 0.15);
    border-radius: 50%;
}

.fact-icon {
    width: 28px;
    height: 28px;
    background-color: var(--accent);
    color: var(--text);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    position: relative;
    z-index: 2;
}

.fact-text {
    display: flex;
    flex-direction: column;
    position: relative;
    z-index: 2;
}

.fact-label {
    color: var(--primary);
    font-size: 0.65rem;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    margin-bottom: 0.15rem;
}

.fact-text strong {
    font-size: 0.82rem;
    font-weight: 800;
    color: var(--text);
    line-height: 1.2;
}

.fact-sub {
    font-size: 0.72rem;
    color: var(--muted);
    margin-top: 0.1rem;
}

.about-content {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
}

.about-text-content {
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
    margin-bottom: 2rem;
}

.about-lead {
    font-size: 1.25rem;
    color: var(--text);
    font-weight: 600;
    line-height: 1.6;
}

.about-text-content p:not(.about-lead) {
    color: var(--muted);
    line-height: 1.8;
    font-size: 1.05rem;
    margin: 0;
}

.about-highlights-new {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
    gap: 1rem;
}

.highlight-card {
    padding: 1rem;
    border-radius: 16px;
    display: flex;
    flex-direction: column;
    gap: 0.65rem;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.highlight-card:hover {
    transform: translateY(-4px);
}

.card-icon-wrapper {
    width: 36px;
    height: 36px;
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.yellow-card {
    background-color: #ffffff;
    border: 1px solid var(--border);
    color: var(--text);
}
.yellow-card:hover {
    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.06);
}
.yellow-card .card-icon-wrapper {
    background-color: var(--surface-soft);
    color: var(--primary);
}

.green-card {
    background-color: #ffffff;
    border: 1px solid var(--border);
    color: var(--text);
}
.green-card:hover {
    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.06);
}
.green-card .card-icon-wrapper {
    background-color: var(--surface-soft);
    color: var(--primary);
}

.grey-card {
    background-color: #ffffff;
    border: 1px solid var(--border);
    color: var(--text);
}
.grey-card:hover {
    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.06);
}
.grey-card .card-icon-wrapper {
    background-color: var(--surface-soft);
    color: var(--primary);
    box-shadow: none;
}

.card-info {
    display: flex;
    flex-direction: column;
}

.highlight-card strong {
    font-size: 1.1rem;
    font-weight: 800;
    line-height: 1.2;
}

.highlight-card span {
    font-size: 0.8rem;
    opacity: 0.85;
    margin-top: 0.1rem;
}

@media (max-width: 900px) {
    .about-panel {
        grid-template-columns: 1fr;
        padding: 2rem;
        gap: 2rem;
    }
    .about-media {
        max-width: 380px;
        margin: 0 auto;
    }
}
</style>
