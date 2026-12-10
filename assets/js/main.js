/**
* Template Name: FolioOne
* Template URL: https://bootstrapmade.com/folioone-bootstrap-portfolio-website-template/
* Updated: Aug 23 2025 with Bootstrap v5.3.7
* Author: BootstrapMade.com
* License: https://bootstrapmade.com/license/
*/

(function() {
  "use strict";
const skills = [
  {
    name: "HTML Structure",
    status: "Planned",
    xp: 30
  },
  {
    name: "CSS Layout",
    status: "Planned",
    xp: 40
  },
  {
    name: "Python Basics",
    status: "In Progress",
    xp: 50
  },
  {
    name: "Responsive Design",
    status: "In Progress",
    xp: 55
  },
  {
    name: "GitHub Pages",
    status: "Completed",
    xp: 70
  },
  {
    name: "HTML Basics",
    status: "Completed",
    xp: 60
  }
];
// Save skill statuses to Local Storage
function saveSkillStatuses() {

  localStorage.setItem("skillStatuses", JSON.stringify(skills));

}
// Load skill statuses from Local Storage
function loadSkillStatuses() {

  const savedSkills = localStorage.getItem("skillStatuses");

  if (savedSkills) {

    const loadedSkills = JSON.parse(savedSkills);

    skills.forEach(skill => {

      const savedSkill = loadedSkills.find(item => item.name === skill.name);

      if (savedSkill) {
        skill.status = savedSkill.status;
      }

    });

  }

}
function renderSkillCards() {

  // getting the three skill columns
  const plannedColumn = document.getElementById("planned-skills");
  const progressColumn = document.getElementById("progress-skills");
  const completedColumn = document.getElementById("completed-skills");

  // clearing existing skill cards
  plannedColumn.querySelectorAll(".skill-card").forEach(card => card.remove());
  progressColumn.querySelectorAll(".skill-card").forEach(card => card.remove());
  completedColumn.querySelectorAll(".skill-card").forEach(card => card.remove());

  // generating cards from the skills array
  skills.forEach(skill => {

    const card = document.createElement("div");
    card.className = "skill-card";

    const name = document.createElement("h4");
    name.textContent = skill.name;

    const xp = document.createElement("span");
    xp.textContent = skill.xp + " XP";

    card.appendChild(name);
    card.appendChild(xp);
    // Create status dropdown
    const statusSelect = document.createElement("select");
    statusSelect.className = "skill-status-select";

    const statuses = ["Planned", "In Progress", "Completed"];

   statuses.forEach(status => {
     const option = document.createElement("option");

      option.value = status;
      option.textContent = status;

     if (skill.status === status) {
       option.selected = true;
       }

  statusSelect.appendChild(option);
});

card.appendChild(statusSelect);
// Change skill status
statusSelect.addEventListener("change", function() {

  skill.status = statusSelect.value;

  renderSkillCards();
  updateExperienceInfo();
  updateXPProgress();
  updateSkillStatistics();
  saveSkillStatuses();
});
    // Place the card in the correct column
    if (skill.status === "Planned") {
      plannedColumn.appendChild(card);
    }
    else if (skill.status === "In Progress") {
      progressColumn.appendChild(card);
    }
    else if (skill.status === "Completed") {
      completedColumn.appendChild(card);
    }

  });
}
// Calculate total experience points
function calculateTotalXP() {

  let totalXP = 0;

  skills.forEach(skill => {

    if (skill.status === "Completed") {
      totalXP += skill.xp;
    }

  });

  return totalXP;
}

// Calculate current level and rank
function calculateLevel() {

  const totalXP = calculateTotalXP();

  if (totalXP >= 300) {
    return { level: 4, rank: "Professional" };
  }
  else if (totalXP >= 150) {
    return { level: 3, rank: "Specialist" };
  }
  else if (totalXP >= 50) {
    return { level: 2, rank: "Trainee" };
  }
  else {
    return { level: 1, rank: "Beginner" };
  }
}

// Update experience information
function updateExperienceInfo() {

  const totalXP = calculateTotalXP();
  const levelInfo = calculateLevel();

  document.getElementById("total-xp").textContent = totalXP + " XP";

  document.getElementById("current-level").textContent =
    "Level " + levelInfo.level;

  document.getElementById("current-rank").textContent =
    levelInfo.rank;
}

// Calculate XP progress
function updateXPProgress() {

  const totalXP = calculateTotalXP();
  const levelInfo = calculateLevel();

  let currentLevelXP;
  let nextLevelXP;

  if (levelInfo.level === 1) {
    currentLevelXP = 0;
    nextLevelXP = 50;
  }
  else if (levelInfo.level === 2) {
    currentLevelXP = 50;
    nextLevelXP = 150;
  }
  else if (levelInfo.level === 3) {
    currentLevelXP = 150;
    nextLevelXP = 300;
  }
  else {
    currentLevelXP = 300;
    nextLevelXP = 300;
  }

  let progress;

  if (levelInfo.level === 4) {
    progress = 100;
  }
  else {
    progress = ((totalXP - currentLevelXP) /
      (nextLevelXP - currentLevelXP)) * 100;
  }

  document.getElementById("xp-percentage").textContent =
    Math.round(progress) + "%";

  document.getElementById("xp-progress-fill").style.width =
    progress + "%";

  document.getElementById("xp-progress-fill").setAttribute(
    "aria-valuenow", progress
  );

  document.getElementById("xp-progress-text").textContent =
    totalXP + " / " + nextLevelXP + " XP";
}
// Update skill statistics
function updateSkillStatistics() {

  const totalSkills = skills.length;

  let completedSkills = 0;

  skills.forEach(skill => {

    if (skill.status === "Completed") {
      completedSkills++;
    }

  });

  const completionRate = (completedSkills / totalSkills) * 100;

  document.getElementById("total-skills").textContent =
    totalSkills;

  document.getElementById("completed-skills-count").textContent =
    completedSkills;

  document.getElementById("completion-rate").textContent =
    Math.round(completionRate) + "%";
}
// Display skill cards when the page loads
if (document.getElementById("competency")) {

  loadSkillStatuses();

  renderSkillCards();
  updateExperienceInfo();
  updateXPProgress();
  updateSkillStatistics();

}
  /**
   * Apply .scrolled class to the body as the page is scrolled down
   */
  function toggleScrolled() {
    const selectBody = document.querySelector('body');
    const selectHeader = document.querySelector('#header');
    if (!selectHeader.classList.contains('scroll-up-sticky') && !selectHeader.classList.contains('sticky-top') && !selectHeader.classList.contains('fixed-top')) return;
    window.scrollY > 100 ? selectBody.classList.add('scrolled') : selectBody.classList.remove('scrolled');
  }

  document.addEventListener('scroll', toggleScrolled);
  window.addEventListener('load', toggleScrolled);

  /**
   * Mobile nav toggle
   */
  const mobileNavToggleBtn = document.querySelector('.mobile-nav-toggle');

  function mobileNavToogle() {
    document.querySelector('body').classList.toggle('mobile-nav-active');
    mobileNavToggleBtn.classList.toggle('bi-list');
    mobileNavToggleBtn.classList.toggle('bi-x');
  }
  if (mobileNavToggleBtn) {
    mobileNavToggleBtn.addEventListener('click', mobileNavToogle);
  }

  /**
   * Hide mobile nav on same-page/hash links
   */
  document.querySelectorAll('#navmenu a').forEach(navmenu => {
    navmenu.addEventListener('click', () => {
      if (document.querySelector('.mobile-nav-active')) {
        mobileNavToogle();
      }
    });

  });

  /**
   * Toggle mobile nav dropdowns
   */
  document.querySelectorAll('.navmenu .toggle-dropdown').forEach(navmenu => {
    navmenu.addEventListener('click', function(e) {
      e.preventDefault();
      this.parentNode.classList.toggle('active');
      this.parentNode.nextElementSibling.classList.toggle('dropdown-active');
      e.stopImmediatePropagation();
    });
  });

  /**
   * Preloader
   */
  const preloader = document.querySelector('#preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      preloader.remove();
    });
  }

  /**
   * Scroll top button
   */
  let scrollTop = document.querySelector('.scroll-top');

  function toggleScrollTop() {
    if (scrollTop) {
      window.scrollY > 100 ? scrollTop.classList.add('active') : scrollTop.classList.remove('active');
    }
  }
  scrollTop.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  window.addEventListener('load', toggleScrollTop);
  document.addEventListener('scroll', toggleScrollTop);

  /**
   * Animation on scroll function and init
   */
  function aosInit() {
    AOS.init({
      duration: 600,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    });
  }
  window.addEventListener('load', aosInit);

  /**
   * Init typed.js
   */
  const selectTyped = document.querySelector('.typed');
  if (selectTyped) {
    let typed_strings = selectTyped.getAttribute('data-typed-items');
    typed_strings = typed_strings.split(',');
    new Typed('.typed', {
      strings: typed_strings,
      loop: true,
      typeSpeed: 100,
      backSpeed: 50,
      backDelay: 2000
    });
  }

  /**
   * Animate the skills items on reveal
   */
  let skillsAnimation = document.querySelectorAll('.skills-animation');
  skillsAnimation.forEach((item) => {
    new Waypoint({
      element: item,
      offset: '80%',
      handler: function(direction) {
        let progress = item.querySelectorAll('.progress .progress-bar');
        progress.forEach(el => {
          el.style.width = el.getAttribute('aria-valuenow') + '%';
        });
      }
    });
  });

  /**
   * Initiate Pure Counter
   */
  new PureCounter();

  /**
   * Init swiper sliders
   */
  function initSwiper() {
    document.querySelectorAll(".init-swiper").forEach(function(swiperElement) {
      let config = JSON.parse(
        swiperElement.querySelector(".swiper-config").innerHTML.trim()
      );

      if (swiperElement.classList.contains("swiper-tab")) {
        initSwiperWithCustomPagination(swiperElement, config);
      } else {
        new Swiper(swiperElement, config);
      }
    });
  }

  window.addEventListener("load", initSwiper);

  /**
   * Init isotope layout and filters
   */
  document.querySelectorAll('.isotope-layout').forEach(function(isotopeItem) {
    let layout = isotopeItem.getAttribute('data-layout') ?? 'masonry';
    let filter = isotopeItem.getAttribute('data-default-filter') ?? '*';
    let sort = isotopeItem.getAttribute('data-sort') ?? 'original-order';

    let initIsotope;
    imagesLoaded(isotopeItem.querySelector('.isotope-container'), function() {
      initIsotope = new Isotope(isotopeItem.querySelector('.isotope-container'), {
        itemSelector: '.isotope-item',
        layoutMode: layout,
        filter: filter,
        sortBy: sort
      });
    });

    isotopeItem.querySelectorAll('.isotope-filters li').forEach(function(filters) {
      filters.addEventListener('click', function() {
        isotopeItem.querySelector('.isotope-filters .filter-active').classList.remove('filter-active');
        this.classList.add('filter-active');
        initIsotope.arrange({
          filter: this.getAttribute('data-filter')
        });
        if (typeof aosInit === 'function') {
          aosInit();
        }
      }, false);
    });

  });

  /**
   * Initiate glightbox
   */
  const glightbox = GLightbox({
    selector: '.glightbox'
  });

})();