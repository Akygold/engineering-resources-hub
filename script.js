/* Engineering Resources Hub
   Add resources to RESOURCE_LIBRARY. Each entry should include a unique id,
   name, description, categories, level, format, tags and a verified destination URL.
*/
"use strict";

const CATEGORIES = [
  {name:"Python",icon:"PY"},{name:"C++",icon:"C+"},{name:"Arduino",icon:"A"},
  {name:"ESP32",icon:"32"},{name:"Robotics",icon:"RB"},{name:"ROS 2",icon:"R2"},
  {name:"Electronics",icon:"EL"},{name:"Embedded Systems",icon:"ES"},
  {name:"Artificial Intelligence",icon:"AI"},{name:"Computer Vision",icon:"CV"},
  {name:"CAD & 3D Design",icon:"3D"},{name:"Autonomous Navigation",icon:"AN"}
];

const RESOURCE_LIBRARY = [
  {id:"py-1",name:"Python for Everybody",description:"A beginner-friendly introduction to programming with Python, with free lectures, a book and exercises.",categories:["Python"],level:"Beginner",format:"Course",tags:["programming","coding","variables","functions","data"],url:"https://www.py4e.com/"},
  {id:"py-2",name:"Official Python Tutorial",description:"The official tutorial covering the language fundamentals, data structures, modules and errors.",categories:["Python"],level:"Intermediate",format:"Documentation",tags:["syntax","functions","modules","documentation"],url:"https://docs.python.org/3/tutorial/"},
  {id:"py-3",name:"Python Standard Library",description:"Explore the standard library and advanced capabilities available in Python.",categories:["Python"],level:"Advanced",format:"Documentation",tags:["standard library","advanced","modules","automation"],url:"https://docs.python.org/3/library/"},
  {id:"cpp-1",name:"LearnCpp.com — Getting Started",description:"A structured, free tutorial that takes you from installing a compiler to writing your first C++ programs.",categories:["C++"],level:"Beginner",format:"Interactive tutorial",tags:["programming","syntax","variables","compiler"],url:"https://www.learncpp.com/"},
  {id:"cpp-2",name:"LearnCpp.com — Classes and OOP",description:"Build on the fundamentals with classes, object-oriented programming and resource management.",categories:["C++"],level:"Intermediate",format:"Interactive tutorial",tags:["oop","classes","objects","memory"],url:"https://www.learncpp.com/"},
  {id:"cpp-3",name:"C++ Core Guidelines",description:"Expert guidance for writing modern, safer and more maintainable C++.",categories:["C++","Embedded Systems"],level:"Advanced",format:"Documentation",tags:["modern c++","best practices","memory","software design"],url:"https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines"},
  {id:"arduino-1",name:"Arduino — Built-in Examples",description:"Learn the basics through practical examples for digital pins, analog input, motors and sensors.",categories:["Arduino","Electronics"],level:"Beginner",format:"Documentation",tags:["motor control","sensors","led","gpio","circuits"],url:"https://docs.arduino.cc/built-in-examples/"},
  {id:"arduino-2",name:"Paul McWhorter — Arduino Tutorials",description:"A practical video series that explains Arduino programming and electronics step by step.",categories:["Arduino","Electronics","Embedded Systems"],level:"Intermediate",format:"Video",tags:["motor control","sensors","servo","electronics","circuits"],url:"https://www.youtube.com/@paulmcwhorter"},
  {id:"arduino-3",name:"Arduino Language Reference",description:"Detailed reference for Arduino functions, variables and language structure.",categories:["Arduino","C++","Embedded Systems"],level:"Advanced",format:"Documentation",tags:["c++","gpio","interrupts","pwm","motor control"],url:"https://docs.arduino.cc/language-reference/"},
  {id:"esp-1",name:"ESP32 — Getting Started",description:"Get familiar with ESP32 development using the official Espressif documentation.",categories:["ESP32","Embedded Systems"],level:"Beginner",format:"Documentation",tags:["microcontroller","gpio","wifi","bluetooth"],url:"https://docs.espressif.com/projects/esp-idf/en/stable/esp32/get-started/"},
  {id:"esp-2",name:"ESP-IDF Programming Guide",description:"Learn the ESP-IDF framework, peripherals, drivers and application structure.",categories:["ESP32","Embedded Systems","C++"],level:"Intermediate",format:"Documentation",tags:["peripherals","gpio","pwm","motor control","drivers"],url:"https://docs.espressif.com/projects/esp-idf/en/stable/esp32/"},
  {id:"esp-3",name:"ESP-IDF API Reference",description:"Detailed APIs for advanced ESP32 firmware development and hardware integration.",categories:["ESP32","Embedded Systems"],level:"Advanced",format:"Documentation",tags:["rtos","interrupts","peripherals","firmware"],url:"https://docs.espressif.com/projects/esp-idf/en/stable/esp32/api-reference/"},
  {id:"robot-1",name:"Introduction to Robotics — Modern Robotics",description:"Free introductory material covering robot configurations, motion, kinematics and dynamics.",categories:["Robotics"],level:"Beginner",format:"Course",tags:["kinematics","mechanics","robot arms","motion"],url:"https://modernrobotics.northwestern.edu/"},
  {id:"robot-2",name:"Modern Robotics — Course Materials",description:"Lecture videos, notes and exercises for robot motion, control and planning.",categories:["Robotics","C++"],level:"Intermediate",format:"Video",tags:["kinematics","dynamics","trajectory","control"],url:"https://hades.mech.northwestern.edu/index.php/Modern_Robotics"},
  {id:"robot-3",name:"Robotics: Computational Motion Planning",description:"University course materials exploring motion planning algorithms and robot autonomy.",categories:["Robotics","Autonomous Navigation"],level:"Advanced",format:"Course",tags:["motion planning","algorithms","navigation","path planning"],url:"https://www.cs.cmu.edu/~motionplanning/"},
  {id:"ros-1",name:"ROS 2 Tutorials",description:"Official step-by-step tutorials for nodes, topics, services, launch files and packages.",categories:["ROS 2","Robotics"],level:"Beginner",format:"Documentation",tags:["nodes","topics","services","python","c++"],url:"https://docs.ros.org/en/jazzy/Tutorials.html"},
  {id:"ros-2",name:"The Construct — ROS 2 Basics",description:"Free ROS learning materials and hands-on introductions to the Robot Operating System.",categories:["ROS 2","Robotics"],level:"Intermediate",format:"Interactive tutorial",tags:["nodes","topics","navigation","robotics"],url:"https://www.theconstruct.ai/"},
  {id:"ros-3",name:"Nav2 Documentation",description:"Technical documentation for ROS 2 navigation, behavior trees, planners and controller configuration.",categories:["ROS 2","Robotics","Autonomous Navigation"],level:"Advanced",format:"Documentation",tags:["nav2","slam","path planning","localization","navigation"],url:"https://docs.nav2.org/"},
  {id:"elec-1",name:"All About Circuits — Textbook",description:"A free online textbook introducing voltage, current, resistance and practical circuit analysis.",categories:["Electronics"],level:"Beginner",format:"Interactive tutorial",tags:["circuits","voltage","current","resistance","components"],url:"https://www.allaboutcircuits.com/textbook/"},
  {id:"elec-2",name:"Falstad Circuit Simulator",description:"Experiment with electronic circuits in an interactive browser-based simulator.",categories:["Electronics"],level:"Intermediate",format:"Interactive tutorial",tags:["circuit simulation","resistors","capacitors","transistors"],url:"https://falstad.com/circuit/"},
  {id:"elec-3",name:"MIT OpenCourseWare — Circuits and Electronics",description:"University-level lecture notes, assignments and learning materials for circuits and electronics.",categories:["Electronics","Embedded Systems"],level:"Advanced",format:"Course",tags:["circuit analysis","electronics","signals","systems"],url:"https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/"},
  {id:"emb-1",name:"Embedded Systems — UT Austin (Valvano)",description:"Free course materials introducing embedded systems, microcontrollers and real-time interfacing.",categories:["Embedded Systems","C++","Electronics"],level:"Beginner",format:"Course",tags:["microcontrollers","hardware","firmware","real time"],url:"https://users.ece.utexas.edu/~valvano/"},
  {id:"emb-2",name:"FreeRTOS — Getting Started",description:"Learn the fundamentals of real-time operating systems and task-based embedded programming.",categories:["Embedded Systems","ESP32","C++"],level:"Intermediate",format:"Documentation",tags:["rtos","tasks","scheduling","firmware"],url:"https://www.freertos.org/Documentation/RTOS_book.html"},
  {id:"emb-3",name:"Linux Kernel Documentation",description:"Explore kernel architecture, device drivers and low-level systems concepts.",categories:["Embedded Systems","C++"],level:"Advanced",format:"Documentation",tags:["linux","device drivers","kernel","systems"],url:"https://docs.kernel.org/"},
  {id:"ai-1",name:"Elements of AI",description:"A free, approachable course explaining what artificial intelligence is and how it affects the world.",categories:["Artificial Intelligence"],level:"Beginner",format:"Course",tags:["machine learning","ai basics","introduction"],url:"https://www.elementsofai.com/"},
  {id:"ai-2",name:"Microsoft Learn — Machine Learning",description:"Free learning paths introducing machine learning concepts, tools and practical workflows.",categories:["Artificial Intelligence","Python"],level:"Intermediate",format:"Course",tags:["machine learning","python","models","data"],url:"https://learn.microsoft.com/en-us/training/browse/?terms=machine%20learning"},
  {id:"ai-3",name:"Dive into Deep Learning",description:"An interactive, open textbook covering deep learning with code, mathematics and practical examples.",categories:["Artificial Intelligence","Python"],level:"Advanced",format:"Interactive tutorial",tags:["deep learning","neural networks","pytorch","models"],url:"https://d2l.ai/"},
  {id:"cv-1",name:"OpenCV — Getting Started",description:"Start learning image processing and computer vision with official OpenCV tutorials.",categories:["Computer Vision","Python"],level:"Beginner",format:"Documentation",tags:["images","image processing","opencv","camera"],url:"https://docs.opencv.org/4.x/"},
  {id:"cv-2",name:"OpenCV Python Tutorials",description:"Work through practical Python examples for image processing, video analysis and feature detection.",categories:["Computer Vision","Python"],level:"Intermediate",format:"Documentation",tags:["python","image processing","video","features"],url:"https://docs.opencv.org/4.x/d6/d00/tutorial_py_root.html"},
  {id:"cv-3",name:"OpenCV — Camera Calibration and 3D",description:"Advanced guides for camera calibration, stereo vision and 3D reconstruction.",categories:["Computer Vision","Robotics"],level:"Advanced",format:"Documentation",tags:["camera calibration","stereo vision","3d","robot vision"],url:"https://docs.opencv.org/4.x/d9/d0c/group__calib3d.html"},
  {id:"cad-1",name:"Tinkercad — 3D Design",description:"A beginner-friendly browser tool for learning 3D design and basic electronics simulation.",categories:["CAD & 3D Design","Electronics"],level:"Beginner",format:"Interactive tutorial",tags:["3d modeling","circuits","simulation","design"],url:"https://www.tinkercad.com/"},
  {id:"cad-2",name:"FreeCAD Documentation",description:"Learn parametric 3D CAD modelling with the free and open-source FreeCAD application.",categories:["CAD & 3D Design"],level:"Intermediate",format:"Documentation",tags:["cad","3d modeling","mechanical design","parametric"],url:"https://wiki.freecad.org/Getting_started"},
  {id:"cad-3",name:"FreeCAD — Python Scripting",description:"Automate modelling workflows and extend FreeCAD using its Python API.",categories:["CAD & 3D Design","Python"],level:"Advanced",format:"Documentation",tags:["python","automation","cad api","parametric design"],url:"https://wiki.freecad.org/Python_scripting_tutorial"},
  {id:"nav-1",name:"Introduction to SLAM",description:"Understand the core ideas behind simultaneous localization and mapping for mobile robots.",categories:["Autonomous Navigation","Robotics"],level:"Beginner",format:"Course",tags:["slam","mapping","localization","mobile robots"],url:"https://www.mathworks.com/discovery/slam.html"},
  {id:"nav-2",name:"Probabilistic Robotics — Course Resources",description:"Study localization, mapping and probabilistic methods used in autonomous mobile robots.",categories:["Autonomous Navigation","Robotics"],level:"Intermediate",format:"Course",tags:["localization","mapping","particle filter","kalman filter"],url:"https://ais.informatik.uni-freiburg.de/teaching/ss19/robotics/"},
  {id:"nav-3",name:"Nav2 — Concepts and Configuration",description:"Explore navigation architecture, costmaps, planners, controllers and behavior trees in depth.",categories:["Autonomous Navigation","ROS 2"],level:"Advanced",format:"Documentation",tags:["nav2","costmaps","planner","controller","path planning"],url:"https://docs.nav2.org/concepts/index.html"},
  {id:"git-1",name:"GitHub Skills",description:"Short, hands-on courses that teach GitHub workflows directly in a practice repository.",categories:["Python","C++","Arduino","ESP32","Robotics","ROS 2","Embedded Systems"],level:"Beginner",format:"Interactive tutorial",tags:["git","github","version control","collaboration"],url:"https://skills.github.com/"},
  {id:"cs50-1",name:"Harvard CS50x",description:"Harvard's introduction to computer science, covering programming fundamentals and problem solving.",categories:["Python","C++"],level:"Beginner",format:"Course",tags:["programming","computer science","algorithms","problem solving"],url:"https://cs50.harvard.edu/x/"},
  {id:"wokwi-1",name:"Wokwi Arduino Simulator",description:"Build and test Arduino and ESP32 projects in an online electronics simulator.",categories:["Arduino","ESP32","Electronics","Embedded Systems"],level:"Beginner",format:"Interactive tutorial",tags:["simulation","motor control","sensors","microcontroller","circuits"],url:"https://wokwi.com/"},
  {id:"wokwi-2",name:"Wokwi — ESP32 Projects",description:"Experiment with ESP32 boards, sensors and connected hardware projects in your browser.",categories:["ESP32","Electronics","Embedded Systems"],level:"Intermediate",format:"Interactive tutorial",tags:["wifi","gpio","sensors","simulation","firmware"],url:"https://docs.wokwi.com/"},
  {id:"turtle-1",name:"ROS 2 Navigation Tutorials",description:"Follow practical tutorials for configuring navigation and running Nav2 with a robot.",categories:["ROS 2","Autonomous Navigation","Robotics"],level:"Intermediate",format:"Documentation",tags:["nav2","navigation","robot localization","slam"],url:"https://docs.nav2.org/tutorials/index.html"},
  {id:"opencv-4",name:"OpenCV API Reference",description:"Detailed API reference for advanced computer vision development and image analysis.",categories:["Computer Vision","Python","C++"],level:"Advanced",format:"Documentation",tags:["api","image processing","c++","python"],url:"https://docs.opencv.org/4.x/"},
  {id:"arduino-4",name:"Arduino Project Hub",description:"Browse community projects to learn by building practical electronics and microcontroller applications.",categories:["Arduino","Electronics","Robotics"],level:"Intermediate",format:"Interactive tutorial",tags:["projects","motor control","sensors","robot car"],url:"https://projecthub.arduino.cc/"},
  {id:"cad-4",name:"FreeCAD Tutorials",description:"A collection of guided tutorials for parts, assemblies and technical modelling workflows.",categories:["CAD & 3D Design"],level:"Beginner",format:"Video",tags:["3d modeling","mechanical design","parts","assemblies"],url:"https://www.freecad.org/learn.php"}
];

const $ = (selector) => document.querySelector(selector);
const selectedCategories = new Set();
let selectedLevel = "";
const categoryGrid = $("#categoryGrid");
const searchInput = $("#searchInput");
const searchResults = $("#searchResults");

function renderCategories() {
  categoryGrid.innerHTML = CATEGORIES.map(category => `
    <button class="category-card" type="button" data-category="${escapeHTML(category.name)}" aria-pressed="false">
      <span class="category-check" aria-hidden="true"></span>
      <span class="category-icon" aria-hidden="true">${escapeHTML(category.icon)}</span>
      <span class="category-name">${escapeHTML(category.name)}</span>
    </button>`).join("");
  categoryGrid.addEventListener("click", event => {
    const card = event.target.closest("[data-category]");
    if (!card) return;
    const name = card.dataset.category;
    if (selectedCategories.has(name)) selectedCategories.delete(name);
    else selectedCategories.add(name);
    card.setAttribute("aria-pressed", String(selectedCategories.has(name)));
    card.querySelector(".category-check").textContent = selectedCategories.has(name) ? "✓" : "";
    $("#selectedCount").textContent = selectedCategories.size;
    $("#continueButton").disabled = selectedCategories.size === 0;
    $("#categoryMessage").textContent = selectedCategories.size
      ? `${selectedCategories.size} ${selectedCategories.size === 1 ? "category" : "categories"} selected.`
      : "Select at least one category to continue.";
  });
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
}

function cardMarkup(resource) {
  const categoryLabel = resource.categories.slice(0,2).join(" · ");
  return `<article class="resource-card">
    <div class="card-top"><span class="card-category">${escapeHTML(categoryLabel)}</span><span class="free-label">100% FREE</span></div>
    <h3>${escapeHTML(resource.name)}</h3>
    <p>${escapeHTML(resource.description)}</p>
    <div class="card-tags"><span class="tag">${escapeHTML(resource.format)}</span>${resource.tags.slice(0,2).map(tag => `<span class="tag">${escapeHTML(tag)}</span>`).join("")}</div>
    <div class="card-footer"><span class="card-level">${escapeHTML(resource.level)} level</span><a class="visit-link" href="${escapeHTML(resource.url)}" target="_blank" rel="noopener noreferrer">Visit Resource ↗</a></div>
  </article>`;
}

function renderResourceList(container, resources, emptyTitle, emptyText) {
  if (!resources.length) {
    container.innerHTML = `<div class="empty-state"><strong>${escapeHTML(emptyTitle)}</strong>${escapeHTML(emptyText)}</div>`;
    return;
  }
  container.innerHTML = resources.map(cardMarkup).join("");
}

function runSearch() {
  const query = searchInput.value.trim().toLowerCase();
  $("#clearSearch").hidden = !query;
  if (!query) {
    $("#searchCount").textContent = `Explore all ${RESOURCE_LIBRARY.length} resources in the library`;
    renderResourceList(searchResults, [], "", "");
    searchResults.innerHTML = "";
    return;
  }
  const words = query.split(/\s+/).filter(Boolean);
  const matches = RESOURCE_LIBRARY.filter(resource => {
    const haystack = [resource.name, resource.description, resource.level, resource.format, ...resource.categories, ...resource.tags].join(" ").toLowerCase();
    return words.every(word => haystack.includes(word));
  });
  $("#searchCount").textContent = `${matches.length} ${matches.length === 1 ? "result" : "results"} for “${searchInput.value.trim()}”`;
  renderResourceList(searchResults, matches, "No matching resources found", "Try another technology, topic or keyword.");
}

function showLevelSection() {
  if (!selectedCategories.size) {
    $("#categoryMessage").textContent = "Please select at least one category first.";
    return;
  }
  $("#levelSection").hidden = false;
  $("#levelSection").scrollIntoView({behavior:"smooth",block:"start"});
}

function chooseLevel(level) {
  selectedLevel = level;
  document.querySelectorAll(".level-card").forEach(card => card.setAttribute("aria-pressed", String(card.dataset.level === level)));
  $("#showRecommendations").disabled = false;
  $("#levelMessage").textContent = `${level} resources selected.`;
}

function showRecommendations() {
  if (!selectedLevel || !selectedCategories.size) {
    $("#levelMessage").textContent = "Choose a level and at least one category.";
    return;
  }
  const matches = RESOURCE_LIBRARY.filter(resource =>
    resource.level === selectedLevel && resource.categories.some(category => selectedCategories.has(category))
  );
  const categoryNames = [...selectedCategories].join(", ");
  $("#recommendationSummary").innerHTML =
    `<span class="summary-chip"><strong>INTERESTS</strong> · ${escapeHTML(categoryNames)}</span><span class="summary-chip"><strong>LEVEL</strong> · ${escapeHTML(selectedLevel)}</span><span class="summary-chip"><strong>${matches.length}</strong> RESOURCES</span>`;
  renderResourceList($("#recommendationResults"), matches, "No exact matches at this level yet", "Try adding another category or selecting a different experience level.");
  $("#recommendations").hidden = false;
  $("#recommendations").scrollIntoView({behavior:"smooth",block:"start"});
}

function editSelections() {
  $("#levelSection").hidden = false;
  $("#recommendations").hidden = true;
  $("#explore").scrollIntoView({behavior:"smooth",block:"start"});
}

function initNavigation() {
  const toggle = $("#menuToggle");
  const mobileNav = $("#mobileNav");
  toggle.addEventListener("click", () => {
    const open = mobileNav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  });
  mobileNav.addEventListener("click", event => {
    if (event.target.closest("a")) {
      mobileNav.classList.remove("open");
      toggle.setAttribute("aria-expanded","false");
    }
  });
}

renderCategories();
runSearch();
searchInput.addEventListener("input", runSearch);
$("#clearSearch").addEventListener("click", () => { searchInput.value = ""; runSearch(); searchInput.focus(); });
$("#continueButton").addEventListener("click", showLevelSection);
document.querySelectorAll(".level-card").forEach(card => card.addEventListener("click", () => chooseLevel(card.dataset.level)));
$("#showRecommendations").addEventListener("click", showRecommendations);
$("#backToCategories").addEventListener("click", () => $("#explore").scrollIntoView({behavior:"smooth",block:"start"}));
$("#editSelections").addEventListener("click", editSelections);
initNavigation();

/* Exposed for simple local testing and future library maintenance. */
window.ERH = {RESOURCE_LIBRARY, CATEGORIES};
