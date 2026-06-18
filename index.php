<!DOCTYPE html>
<html lang="sk">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1.0"/>
<title>Jan Ivicic</title>
<link rel="stylesheet" href="assets/style.css"/>
</head>

<body>

<nav>
  <div class="lang-wrapper" id="langWrapper">
    <div class="lang-current" onclick="toggleLang()">
      <img id="currentFlag" src="assets/flags/sk.svg" alt="SK">
    </div>
    <div class="lang-dropdown" id="langDropdown">
      <div class="lang-option" onclick="setLangCustom('sk', 'assets/flags/sk.svg')">
        <img src="assets/flags/sk.svg" alt="SK">
      </div>
      <div class="lang-option" onclick="setLangCustom('en', 'assets/flags/en.svg')">
        <img src="assets/flags/en.svg" alt="EN">
      </div>
      <div class="lang-option" onclick="setLangCustom('de', 'assets/flags/de.svg')">
        <img src="assets/flags/de.svg" alt="DE">
      </div>
    </div>
  </div>
</nav>

<!-- HERO -->
<section class="hero active">
  <img class="hero-photo" src="assets/avatar.jpg" alt="profile photo">

  <div class="hero-content parallax">
    <h1 id="title">Ján Ivičič</h1>
    <p id="subtitle">🎓 Študent. 🚀 Líder. 🎨 Tvorca. 🎤 Event manažér. 🧑‍💻 Programátor. 🔥 Animátor.</p>
  </div>
</section>

<!-- STUDENT -->
<section>
  <h2>🎓 Student</h2>
  <p>Learning, building, improving outside of school systems.</p>

  <div class="grid">
    <div class="card" onclick="openModal('School Project A')">
      Case Study A
    </div>
    <div class="card" onclick="openModal('School Project B')">
      Case Study B
    </div>
  </div>
</section>

<!-- LEADER -->
<section>
  <h2>🚀 Leader</h2>
  <p>Leading teams and coordinating real-world projects.</p>

  <div class="metrics">
    <div class="metric">
      <h3>12+</h3>
      <p>Events led</p>
    </div>
    <div class="metric">
      <h3>3</h3>
      <p>Teams managed</p>
    </div>
  </div>
</section>

<!-- CREATOR -->
<section>
  <h2>🎨 Creator</h2>
  <p>Designing visual and interactive experiences.</p>

  <div class="grid">
    <div class="card" onclick="openModal('Design Project')">Design System</div>
    <div class="card" onclick="openModal('Brand Identity')">Brand Identity</div>
  </div>
</section>

<!-- EVENT -->
<section>
  <h2>🎤 Event Manager</h2>
  <p>From idea to execution of real events.</p>

  <div class="metrics">
    <div class="metric">
      <h3>5+</h3>
      <p>Large events</p>
    </div>
    <div class="metric">
      <h3>500+</h3>
      <p>Participants</p>
    </div>
  </div>
</section>

<!-- DEV -->
<section>
  <h2>🧑‍💻 Developer</h2>
  <p>Building web apps and digital systems.</p>

  <div class="grid">
    <div class="card" onclick="openModal('Web App')">Web App</div>
    <div class="card" onclick="openModal('System')">System</div>
  </div>
</section>

<!-- ANIMATOR -->
<section>
  <h2>🔥 Animator</h2>
  <p>Working with people and community dynamics.</p>

  <div class="metrics">
    <div class="metric">
      <h3>100+</h3>
      <p>People engaged</p>
    </div>
  </div>
</section>

<!-- CONTACT -->
<section>
  <h2>Contact</h2>
  <p>Let’s build something meaningful.</p>

  <div class="grid">
    <div class="card">email@example.com</div>
    <div class="card">Instagram</div>
    <div class="card">LinkedIn</div>
  </div>
</section>

<!-- MODAL -->
<div class="modal" id="modal">
  <div class="modal-content">
    <div class="close" onclick="closeModal()">×</div>
    <h2 id="modalTitle"></h2>
    <div id="modalContent"></div>
  </div>
</div>

<div style="visibility: hidden">
    <div id="School Project A">Content for School Project A</div>
    <div id="School Project B">Content for School Project B</div>
    <div id="Design Project">Content for Design Project</div>
    <div id="Brand Identity">Content for Brand Identity</div>
    <div id="Web App">Content for Web App</div>
    <div id="System">Content for System</div>
</div>;

<script src="assets/script.js"></script>

</body>
</html>