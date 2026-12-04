<?php
// The portfolio is accessible to everyone; authentication is only needed to post messages.
?><!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#eef1ea">
  <meta name="description" content="Portfolio of a KBTU Computer Systems and Software student: competitive programming, machine learning, projects and contact.">
  <meta property="og:title" content="Lev Beloussov — Developer and Competitive Programmer">
  <meta property="og:description" content="Portfolio of a KBTU Computer Systems and Software student: competitive programming, machine learning, projects and contact.">
  <title>Lev Beloussov — Developer and Competitive Programmer</title>
  <link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="assets/style.css?v=20261128-3">
  <script src="assets/app.js?v=543de69bddba" defer></script>
</head>
<body>
  <div class="page-noise" aria-hidden="true"></div>
  <header class="topbar" id="top">
    <a class="brand" href="#top" aria-label="Lev Beloussov home" data-i18n-aria-label="brandLabel"><span class="brand-symbol">L<span class="brand-punct">.</span></span><span class="brand-name">Lev Beloussov</span></a>
    <nav class="nav-links" aria-label="Primary navigation" data-i18n-aria-label="navigationLabel">
      <a href="#about" data-i18n="navAbout">About</a>
      <a href="#education" data-i18n="navEducation">Education</a>
      <a href="#work" data-i18n="navWork">Work</a>
      <a href="#journey" data-i18n="navJourney">Journey</a>
      <a href="#guestbook" data-i18n="navGuestbook">Guestbook</a>
    </nav>
    <div class="top-actions">
      <label class="lang-switch"><span class="sr-only" data-i18n="languageLabel">Site language</span>
        <select id="language" aria-label="Site language" data-i18n-aria-label="languageLabel"><option value="en">EN</option><option value="ru">RU</option><option value="kk">ҚАЗ</option><option value="cpp">C++</option></select>
      </label>
      <button class="btn btn-outline btn-small" id="accountBtn" type="button"><span data-i18n="navLogin">Sign in</span><span class="admin-badge" id="unreadBadge" hidden></span></button>
      <button class="menu-button" id="menuBtn" type="button" aria-label="Open menu" data-i18n-aria-label="menuLabel" aria-expanded="false">☰</button>
    </div>
  </header>

  <main id="standardSite">
    <section class="hero section-wrap" aria-labelledby="hero-title">
      <div class="hero-copy">
        <div class="status"><span class="status-dot"></span><span data-i18n="status">KBTU student · building what's next</span></div>
        <p class="overline" data-i18n="eyebrow">HELLO, WORLD. I'M LEV.</p>
        <h1 id="hero-title" data-i18n-html="heroTitle">I make <em>ideas</em><br>work in code<span class="orange-dot">.</span></h1>
        <p class="hero-lead" data-i18n="heroLead">My interests include competitive programming, software interfaces and machine learning. I develop projects while building practical engineering skills.</p>
        <div class="hero-ctas"><a href="#work" class="btn btn-primary" data-i18n="explore">Explore my work ↗</a><a href="#guestbook" class="btn btn-text" data-i18n="sayHello">Leave a message ↗</a></div>
        <div class="hero-bottom"><span class="hero-small" data-i18n="heroBottom">Based in Almaty, Kazakhstan</span><span class="hero-divider"></span><span class="hero-small" data-i18n="skillsTag">CS · ALGORITHMS · ML</span></div>
      </div>
      <div class="hero-visual" aria-label="Portrait photograph of Lev Beloussov" data-i18n-aria-label="portraitLabel">
        <div class="hero-orbit hero-orbit-1" aria-hidden="true"></div><div class="hero-orbit hero-orbit-2" aria-hidden="true"></div>
        <figure class="hero-photo"><img src="assets/lev-photo.webp" alt="Lev Beloussov standing beside a painting" data-i18n-alt="portraitAlt" width="800" height="1250" decoding="async" fetchpriority="high"><figcaption><span class="visual-led" aria-hidden="true"></span> LEV BELOUSSOV <span class="photo-location">/ <span data-i18n="cityTag">ALMATY</span></span></figcaption></figure>
        <div class="float-chip float-top">&lt;/&gt; <span>create()</span></div><div class="float-chip float-bottom"><span class="chip-sun">✳</span> iterate()</div>
      </div>
    </section>

    <section class="ticker" aria-label="Areas of interest" data-i18n-aria-label="interestsLabel"><div class="ticker-inner"><span data-i18n="tickerCP">COMPETITIVE PROGRAMMING</span><b>✳</b><span data-i18n="tickerML">MACHINE LEARNING</span><b>✳</b><span data-i18n="tickerSE">SOFTWARE ENGINEERING</span><b>✳</b><span data-i18n="tickerAlgorithms">ALGORITHMS</span><b>✳</b><span data-i18n="tickerCP">COMPETITIVE PROGRAMMING</span><b>✳</b><span data-i18n="tickerML">MACHINE LEARNING</span></div></section>

    <section class="section-wrap content-section about" id="about" aria-labelledby="about-title">
      <div class="section-heading"><p class="overline"><span>01 /</span> <span data-i18n="aboutLabel">THE PERSON</span></p><h2 id="about-title" data-i18n-html="aboutTitle">Curious by default.<br><em>Engineer</em> by choice.</h2></div>
      <div class="about-layout">
        <div class="about-main"><p class="large-copy" data-i18n="aboutLead">I'm Lev, a Computer Systems and Software student at KBTU. I like problems that look impossible until you find the right abstraction.</p><p class="muted-copy" data-i18n="aboutText">My world moves between algorithms, software products and machine learning. I enjoy understanding how systems actually work, competing in programming contests and turning rough ideas into useful experiences.</p><div class="about-tags"><span>КБТУ</span><span>C++</span><span>Python</span><span data-i18n="interestTag">Machine Learning</span><span>ICPC</span></div></div>
        <aside class="fact-card"><p class="fact-label" data-i18n="quickFacts">QUICK FACTS</p><dl><div><dt data-i18n="factUniversity">University</dt><dd>KBTU</dd></div><div><dt data-i18n="factSchool">Earlier education</dt><dd data-i18n="factSchoolAnswer">Lyceum No. 165</dd></div><div><dt data-i18n="factFocus">Focus</dt><dd>ML / NLP engineering</dd></div><div><dt data-i18n="factInterest">Off the clock</dt><dd data-i18n="factAnswer">Problem solving, games, new ideas</dd></div><div><dt data-i18n="factMindset">Mindset</dt><dd data-i18n="factApproach">Continuous learning</dd></div></dl></aside>
      </div>
    </section>

    <section class="section-wrap content-section education" id="education" aria-labelledby="education-title">
      <div class="section-heading section-heading-row"><div><p class="overline"><span>02 /</span> <span data-i18n="educationLabel">EDUCATION & EXPERIENCE</span></p><h2 id="education-title" data-i18n-html="educationTitle">Academic <em>foundation.</em></h2></div><p class="muted-copy section-intro" data-i18n="educationIntro">KBTU · 6B06102 · Computer Systems and Software. Coursework completed to date and ICPC participation.</p></div>
      <div class="education-grid">
        <article class="education-feature"><span class="education-mark">6B06102</span><h3 data-i18n="educationMajor">Computer Systems and Software</h3><p data-i18n="educationMajorDesc">KBTU bachelor’s programme: computing systems, software engineering, algorithms and related disciplines.</p><p class="education-small" data-i18n="educationSchool">Earlier education: Lyceum No. 165.</p></article>
        <article class="education-feature"><span class="education-mark">ICPC</span><h3 data-i18n="educationExtra">Outside the classroom</h3><p data-i18n="educationExtraDesc">Competitive programming and ICPC team participation, including 2nd place at the Kazakhstan Qualifier and 4th place at the quarterfinal in 2026.</p></article>
      </div>
      <details class="course-details"><summary><span data-i18n="coursesTitle">Completed courses</span><span class="course-count" data-i18n="coursesCount">21 unique courses · 23 entries across semesters</span></summary><p class="course-info" data-i18n="coursesNote">Grouped by subject; repeated Physical Education and Advanced English are marked as two entries. No grades or personal identifiers are published.</p><div class="course-groups" id="completedCourseList"></div></details>
    </section>
    <section class="section-wrap content-section work" id="work" aria-labelledby="work-title">
      <div class="section-heading section-heading-row"><div><p class="overline"><span>03 /</span> <span data-i18n="workLabel">SELECTED WORK</span></p><h2 id="work-title" data-i18n-html="workTitle">Things I <em>build.</em></h2></div><p class="muted-copy section-intro" data-i18n="workIntro">Experiments, competition tools and interface engineering. Still evolving, always intentional.</p></div>
      <div class="projects">
        <article class="project-card project-featured"><div class="project-art project-art-one"><span class="project-art-index">P/01</span><div class="graph-bars" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span><span></span><span></span></div><span class="art-floating">Δ rating &gt; 0 ?</span></div><div class="project-details"><div class="project-meta"><span>ML / PYTHON</span><span data-i18n="inProgress">EXPERIMENTAL</span></div><h3 data-i18n="project1Title">Codeforces Rating Predictor</h3><p data-i18n="project1Text">An experiment predicting whether a contestant gains or loses rating after a round, using contest history and feature engineering.</p><span class="project-arrow">↗</span></div></article>
        <article class="project-card"><div class="project-art project-art-two"><div class="mini-ui"><div class="mini-ui-head"><i></i><i></i><i></i></div><div class="mini-ui-column"><div></div><div></div><div></div></div><div class="mini-ui-chart"></div></div><span class="project-art-index">P/02</span></div><div class="project-details"><div class="project-meta"><span>WEB / PRODUCT</span><span data-i18n="ongoing">ONGOING</span></div><h3 data-i18n="project2Title">Learning Interfaces</h3><p data-i18n="project2Text">User interfaces for interactive learning: thoughtful UX, responsive layouts and feedback-driven iteration.</p><span class="project-arrow">↗</span></div></article>
        <article class="project-card"><div class="project-art project-art-three"><div class="terminal-art"><span>$ ./solve</span><span>reading input...</span><span>thinking differently_</span><span class="terminal-success">✓ accepted</span></div><span class="project-art-index">P/03</span></div><div class="project-details"><div class="project-meta"><span>C++ / ALGORITHMS</span><span data-i18n="always">ALWAYS</span></div><h3 data-i18n="project3Title">Competitive Programming</h3><p data-i18n="project3Text">Practice, contests and algorithmic problem solving. Finding elegant solutions under real time pressure.</p><span class="project-arrow">↗</span></div></article>
      </div>
    </section>

    <section class="dark-section" id="journey" aria-labelledby="journey-title"><div class="section-wrap journey-grid"><div><p class="overline"><span>04 /</span> <span data-i18n="journeyLabel">THE JOURNEY</span></p><h2 id="journey-title" data-i18n-html="journeyTitle">A few <em>milestones.</em></h2><p data-i18n="journeyIntro">Every result starts with curiosity and a lot of unfinished drafts.</p></div><div class="timeline"><div class="timeline-item"><span class="timeline-year">2026</span><div><h3 data-i18n="milestone1Title">2nd · ICPC Kazakhstan Qualifier</h3><p data-i18n="milestone1Text">A team result that made the countless practice hours worth it.</p></div></div><div class="timeline-item"><span class="timeline-year">2026</span><div><h3 data-i18n="milestone2Title">4th · ICPC Quarterfinal</h3><p data-i18n="milestone2Text">Another reminder that progress is made one problem at a time.</p></div></div><div class="timeline-item"><span class="timeline-year" data-i18n="nowLabel">NOW</span><div><h3 data-i18n="milestone3Title">Studying computer science at KBTU</h3><p data-i18n="milestone3Text">Exploring algorithms, computer systems, statistics and software engineering.</p></div></div><div class="timeline-item"><span class="timeline-year" data-i18n="nextLabel">NEXT</span><div><h3 data-i18n="milestone4Title">Toward ML & NLP engineering</h3><p data-i18n="milestone4Text">Building practical skills and products where models meet real users.</p></div></div></div></div></section>

    <section class="section-wrap content-section guestbook" id="guestbook" aria-labelledby="guestbook-title"><div class="section-heading section-heading-row"><div><p class="overline"><span>05 /</span> <span data-i18n="guestbookLabel">GUESTBOOK & CONTACT</span></p><h2 id="guestbook-title" data-i18n-html="guestbookTitle">Say something <em>good.</em></h2></div><p class="muted-copy section-intro" data-i18n="guestbookIntro">Sign in to leave a public note, or write to me privately. Reading the site and guestbook never requires an account.</p></div>
      <div class="guestbook-layout"><div class="compose-card"><span class="compose-icon">↗</span><h3 data-i18n="composeTitle">Have something in mind?</h3><p data-i18n="composeText">Ask a question, share an idea, or just say hello. I'll see private notes in my inbox.</p><div class="compose-buttons"><button class="btn btn-primary" id="privateBtn" type="button" data-i18n="privateCTA">Message Lev privately</button><button class="btn btn-outline" id="publicBtn" type="button" data-i18n="publicCTA">Write in guestbook</button></div><p class="privacy-note" data-i18n="privacyNote">Please don't share sensitive personal information in public messages.</p></div><div class="guestbook-feed"><div class="feed-head"><h3 data-i18n="latestNotes">From the guestbook</h3><span data-i18n="guestbookPublicLabel">PUBLIC / EVERYONE</span></div><div id="guestbookFeed" aria-live="polite"><p class="feed-empty" data-i18n="loadingPosts">Loading messages…</p></div></div></div>
    </section>
  </main>

  <main id="cppSite" class="cpp-shell" hidden>
    <div class="ide-window">
      <div class="ide-titlebar"><div class="ide-dots"><i></i><i></i><i></i></div><span>lev-workspace — C++ portfolio</span><div class="ide-title-actions">C++ 20</div></div>
      <div class="ide-layout">
        <aside class="ide-explorer"><span class="explorer-caption">EXPLORER</span><strong>▾ LEV-WORKSPACE</strong><div id="ideFiles"></div><div class="explorer-help"><span>▧</span><span data-i18n="ideHelp">Try the terminal below.</span></div></aside>
        <div class="ide-main"><div class="ide-tabs"><span id="activeFileTab">lev.cpp</span><span class="ide-modified">●</span></div><div class="ide-breadcrumb">lev-workspace <span>›</span> <span id="ideBreadcrumb">lev.cpp</span></div><div class="ide-code-row"><div id="lineNumbers" class="line-numbers" aria-hidden="true"></div><pre id="ideCode" class="ide-code" aria-label="C++ source code"></pre></div><div class="ide-terminal"><div class="terminal-header"><span>TERMINAL</span><span class="terminal-label">bash — lev.dev</span></div><div class="terminal-scroll" id="terminalOutput" aria-live="polite"><div>Welcome to lev-workspace. Type <strong>help</strong> to see commands.</div></div><form class="terminal-input-row" id="terminalForm"><label for="terminalInput">lev@kbtu:~$</label><input id="terminalInput" autocomplete="off" spellcheck="false" aria-label="Terminal command" placeholder="help"></form></div></div>
      </div><div class="ide-status"><span>● Portfolio workspace</span><span>UTF-8 &nbsp; C++20 &nbsp; Portfolio</span></div>
    </div>
    <div class="cpp-action-row"><button class="btn btn-primary" id="cppRun" type="button">▶ Run lev.cpp</button><button class="btn btn-outline" id="cppContact" type="button">✉ contact_me()</button><button class="btn btn-outline" id="cppBack" type="button">← Back to English</button></div>
  </main>

  <footer class="footer"><div class="section-wrap footer-inner"><div><strong>Lev Beloussov<span class="orange-dot">.</span></strong><p data-i18n="footerLine">Personal portfolio · Projects · Contact</p></div><div class="footer-right"><span>© <span id="year">2026</span> LEV BELOUSSOV</span><a href="privacy.php" data-privacy-link data-i18n="privacyLink">Privacy</a><a href="#top" data-i18n="backToTop">Back to top ↑</a></div></div></footer>

  <div class="modal-backdrop" id="modalBackdrop" hidden><div class="modal" role="dialog" aria-modal="true" aria-labelledby="modalTitle"><button type="button" class="modal-close" id="closeModal" aria-label="Close dialog" data-i18n-aria-label="closeLabel">×</button><p class="overline" id="modalEyebrow" data-i18n="modalLabel">CONTACT</p><h2 id="modalTitle">Welcome back</h2><p class="modal-description" id="modalDescription"></p><div id="modalBody"></div><div class="modal-feedback" id="modalFeedback" role="status" aria-live="polite"></div></div></div>
</body></html>
