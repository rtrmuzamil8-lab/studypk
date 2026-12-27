function openPage(name) {
  let pages = ["jobs","scholarships","notes","papers","quiz","current","result","datesheet"];

  for (let i = 0; i < pages.length; i++) {
    document.getElementById(pages[i] + "-section").style.display = "none";
  }

  let section = document.getElementById(name + "-section");
  section.style.display = "block";

  if (name === "quiz") {
    startQuiz();
  }

  section.scrollIntoView({ behavior: "smooth" });
}

// SMART SEARCH
function searchJob() {
  let input = document.getElementById("searchBox").value.toLowerCase().trim();

  if (input === "") {
    openPage("jobs");
    let allJobs = document.getElementsByClassName("job");
    for (let i = 0; i < allJobs.length; i++) {
      allJobs[i].style.display = "block";
    }
    return;
  }

  if (input.includes("note")) {
    openPage("notes");
  } else if (input.includes("paper") || input.includes("past")) {
    openPage("papers");
  } else if (input.includes("scholar") || input.includes("ehsaas") || input.includes("peef")) {
    openPage("scholarships");
  } else if (input.includes("quiz") || input.includes("mcq") || input.includes("test")) {
    openPage("quiz");
    return;
  } else if (input.includes("current") || input.includes("affair") || input.includes("news")) {
    openPage("current");
    return;
  } else if (input.includes("date") || input.includes("sheet") || input.includes("datesheet")) {
    openPage("datesheet");
    return;
  } else if (input.includes("result") || input.includes("9th") || input.includes("10th") || input.includes("board") || input.includes("lahore") || input.includes("gujranwala") || input.includes("multan")) {
    openPage("result");
    return;
  } else {
    openPage("jobs");
  }

  let visibleSection = null;
  if (input.includes("note")) visibleSection = document.getElementById("notes-section");
  else if (input.includes("paper") || input.includes("past")) visibleSection = document.getElementById("papers-section");
  else if (input.includes("scholar") || input.includes("ehsaas") || input.includes("peef")) visibleSection = document.getElementById("scholarships-section");
  else if (input.includes("current") || input.includes("affair")) visibleSection = document.getElementById("current-section");
  else if (input.includes("result")) visibleSection = document.getElementById("result-section");
  else if (input.includes("date")) visibleSection = document.getElementById("datesheet-section");
  else visibleSection = document.getElementById("jobs-section");

  let jobs = visibleSection.getElementsByClassName("job");
  for (let i = 0; i < jobs.length; i++) {
    let text = jobs[i].innerText.toLowerCase();
    if (input === "notes" || input === "note" || input === "past papers" || input === "past paper" || input === "scholarships" || input === "scholarship") {
      jobs[i].style.display = "block";
    } else if (text.includes(input)) {
      jobs[i].style.display = "block";
    } else {
      jobs[i].style.display = "none";
    }
  }
}

function applyNow(url) {
  window.open(url, "_blank");
}

// ============ MCQs QUIZ - 3 SETS IN ENGLISH ============

let quizSets = [
  {
    title: "Quiz 1 - General Knowledge",
    questions: [
      { q: "Who wrote the National Anthem of Pakistan?", options: ["Allama Iqbal", "Hafeez Jalandhari", "Faiz Ahmed Faiz", "Ahmed Faraz"], answer: 1, explain: "Hafeez Jalandhari wrote the National Anthem, and Ahmed G. Chagla composed its music." },
      { q: "Who was the first Prime Minister of Pakistan?", options: ["Quaid-e-Azam", "Liaquat Ali Khan", "Zulfikar Ali Bhutto", "Ayub Khan"], answer: 1, explain: "Liaquat Ali Khan was the first Prime Minister of Pakistan, from 1947 to 1951." },
      { q: "Which is the largest city of Pakistan by population?", options: ["Lahore", "Islamabad", "Karachi", "Faisalabad"], answer: 2, explain: "Karachi is the largest city of Pakistan by population." },
      { q: "What is the National Game of Pakistan?", options: ["Cricket", "Football", "Hockey", "Kabaddi"], answer: 2, explain: "Hockey is the national game of Pakistan. Pakistan has won 3 Olympic Gold medals in Hockey." },
      { q: "When was Quaid-e-Azam born?", options: ["25 Dec 1876", "14 Aug 1947", "23 March 1940", "11 Sep 1948"], answer: 0, explain: "Quaid-e-Azam Muhammad Ali Jinnah was born on 25 December 1876 in Karachi." },
      { q: "What is the capital of Pakistan?", options: ["Lahore", "Karachi", "Islamabad", "Peshawar"], answer: 2, explain: "Islamabad is the capital of Pakistan. Before 1967, Karachi was the capital." },
      { q: "What is the National Animal of Pakistan?", options: ["Lion", "Markhor", "Deer", "Camel"], answer: 1, explain: "Markhor is the national animal of Pakistan." },
      { q: "Lahore is situated on the bank of which river?", options: ["Indus", "Ravi", "Chenab", "Jhelum"], answer: 1, explain: "Lahore is situated on the bank of River Ravi." },
      { q: "How many provinces are there in Pakistan?", options: ["3", "4", "5", "6"], answer: 1, explain: "There are 4 provinces in Pakistan: Punjab, Sindh, KPK and Balochistan." },
      { q: "Where is Minar-e-Pakistan located?", options: ["Karachi", "Islamabad", "Lahore", "Multan"], answer: 2, explain: "Minar-e-Pakistan is in Lahore, where the Pakistan Resolution was passed on 23 March 1940." }
    ]
  },
  {
    title: "Quiz 2 - Islamiat",
    questions: [
      { q: "How many Surahs are there in the Holy Quran?", options: ["110", "112", "114", "116"], answer: 2, explain: "There are 114 Surahs in the Holy Quran. First is Al-Fatiha and last is An-Nas." },
      { q: "In which cave was the first Wahi revealed?", options: ["Cave of Sor", "Cave of Hira", "Cave of Kahf", "Cave of Uhud"], answer: 1, explain: "The first Wahi was revealed in Cave of Hira." },
      { q: "When was Hazrat Muhammad (SAW) born?", options: ["12 Rabi-ul-Awal", "10 Muharram", "1 Ramzan", "27 Rajab"], answer: 0, explain: "He (SAW) was born on 12 Rabi-ul-Awal, 571 AD in Makkah." },
      { q: "Who was the first Khalifa of Islam?", options: ["Hazrat Umar (RA)", "Hazrat Usman (RA)", "Hazrat Abu Bakr (RA)", "Hazrat Ali (RA)"], answer: 2, explain: "Hazrat Abu Bakr Siddique (RA) was the first Khalifa of Islam." },
      { q: "How many daily prayers (Namaz) are Farz?", options: ["5", "6", "7", "4"], answer: 0, explain: "5 prayers are Farz daily: Fajr, Zuhar, Asr, Maghrib, Isha." },
      { q: "Fasting (Roza) is Farz in which month?", options: ["Shaban", "Ramzan", "Shawwal", "Zil Hajj"], answer: 1, explain: "Fasting is Farz in the month of Ramzan-ul-Mubarak." },
      { q: "Where is Baitullah (Khana Kaaba)?", options: ["Madina", "Makkah", "Jerusalem", "Baghdad"], answer: 1, explain: "Baitullah (Khana Kaaba) is in Makkah Mukarrama." },
      { q: "Which is the longest Surah of the Holy Quran?", options: ["Surah Yaseen", "Surah Al-Baqarah", "Surah Al-Fatiha", "Surah Al-Kahf"], answer: 1, explain: "Surah Al-Baqarah is the longest Surah of the Holy Quran." },
      { q: "Hajj is performed in which month?", options: ["Ramzan", "Zil Hajj", "Muharram", "Shawwal"], answer: 1, explain: "Hajj is performed in the month of Zil Hajj." },
      { q: "Who gave the first Azaan?", options: ["Hazrat Bilal (RA)", "Hazrat Umar (RA)", "Hazrat Ali (RA)", "Hazrat Hamza (RA)"], answer: 0, explain: "Hazrat Bilal Habshi (RA) gave the first Azaan." }
    ]
  },
  {
    title: "Quiz 3 - Science & Maths",
    questions: [
      { q: "What is the chemical formula of Water?", options: ["CO2", "O2", "H2O", "NaCl"], answer: 2, explain: "Water is made of 2 Hydrogen and 1 Oxygen, so it is called H2O." },
      { q: "Which part is called the brain of the computer?", options: ["RAM", "CPU", "Hard Disk", "Monitor"], answer: 1, explain: "CPU is called the brain of the computer because it does all calculations and decisions." },
      { q: "What is 2 + 2 x 3 ?", options: ["12", "8", "10", "6"], answer: 1, explain: "First multiply: 2 x 3 = 6, then 2 + 6 = 8. So the answer is 8." },
      { q: "How many bones are there in an adult human body?", options: ["106", "206", "306", "2060"], answer: 1, explain: "An adult human body has 206 bones." },
      { q: "How long does sunlight take to reach Earth?", options: ["8 seconds", "8 minutes", "8 hours", "8 days"], answer: 1, explain: "Sunlight takes about 8 minutes 20 seconds to reach Earth." },
      { q: "What is the chemical symbol of Oxygen?", options: ["O", "Ox", "O2", "Og"], answer: 0, explain: "The symbol of Oxygen is 'O'." },
      { q: "What is 20% of 15?", options: ["2", "3", "4", "5"], answer: 1, explain: "15 x 20 / 100 = 3." },
      { q: "Which is the largest ocean on Earth?", options: ["Atlantic", "Indian", "Pacific", "Arctic"], answer: 2, explain: "Pacific Ocean is the largest ocean in the world." },
      { q: "By which process do plants make food?", options: ["Respiration", "Photosynthesis", "Digestion", "Evaporation"], answer: 1, explain: "Plants make food by Photosynthesis using sunlight." },
      { q: "How many metres are there in 1 Kilometre?", options: ["100", "1000", "10000", "10"], answer: 1, explain: "1 Kilometre = 1000 Metres." }
    ]
  }
];

let currentSet = 0;
let currentQ = 0;
let score = 0;
let answered = false;

function startQuiz() {
  currentQ = 0;
  score = 0;
  answered = false;
  showQuestion();
}

function startNextQuiz() {
  currentSet = (currentSet + 1) % quizSets.length;
  startQuiz();
}

function showQuestion() {
  answered = false;
  let set = quizSets[currentSet];
  let q = set.questions[currentQ];
  document.getElementById("quizQuestion").innerText = set.title + "\n" + q.q;
  document.getElementById("quizCount").innerText = "Question " + (currentQ + 1) + " / " + set.questions.length;
  document.getElementById("quizScore").innerText = "Score: " + score;

  let optionsDiv = document.getElementById("quizOptions");
  optionsDiv.innerHTML = "";

  let oldExplain = document.getElementById("quizExplain");
  if (oldExplain) oldExplain.remove();

  for (let i = 0; i < q.options.length; i++) {
    let btn = document.createElement("button");
    btn.innerText = q.options[i];
    btn.style.display = "block";
    btn.style.width = "100%";
    btn.style.marginTop = "8px";
    btn.style.background = "#f0f0f0";
    btn.style.color = "black";
    btn.onclick = function() { checkAnswer(i, btn); };
    optionsDiv.appendChild(btn);
  }

  let showAnsBtn = document.createElement("button");
  showAnsBtn.innerText = "👀 Show Answer";
  showAnsBtn.id = "showAnsBtn";
  showAnsBtn.style.marginTop = "12px";
  showAnsBtn.style.background = "#ffc107";
  showAnsBtn.style.color = "black";
  showAnsBtn.onclick = function() { showAnswer(); };
  optionsDiv.appendChild(showAnsBtn);

  document.getElementById("quizNextBtn").style.display = "none";
}

function checkAnswer(selected, btn) {
  if (answered) return;
  answered = true;
  let q = quizSets[currentSet].questions[currentQ];
  let allBtns = document.getElementById("quizOptions").getElementsByTagName("button");

  let showBtn = document.getElementById("showAnsBtn");
  if (showBtn) showBtn.style.display = "none";

  if (selected === q.answer) {
    score++;
    btn.style.background = "#0a7a42";
    btn.style.color = "white";
  } else {
    btn.style.background = "#d32f2f";
    btn.style.color = "white";
    allBtns[q.answer].style.background = "#0a7a42";
    allBtns[q.answer].style.color = "white";
  }

  document.getElementById("quizScore").innerText = "Score: " + score;
  showExplanation(q);
  document.getElementById("quizNextBtn").style.display = "block";
}

function showAnswer() {
  if (answered) return;
  answered = true;
  let q = quizSets[currentSet].questions[currentQ];
  let allBtns = document.getElementById("quizOptions").getElementsByTagName("button");
  allBtns[q.answer].style.background = "#0a7a42";
  allBtns[q.answer].style.color = "white";

  let showBtn = document.getElementById("showAnsBtn");
  if (showBtn) showBtn.style.display = "none";

  showExplanation(q);
  document.getElementById("quizNextBtn").style.display = "block";
}

function showExplanation(q) {
  let optionsDiv = document.getElementById("quizOptions");
  let div = document.createElement("div");
  div.id = "quizExplain";
  div.style.background = "#e8f5e9";
  div.style.border = "1px solid #0a7a42";
  div.style.padding = "12px";
  div.style.marginTop = "12px";
  div.style.borderRadius = "8px";
  div.style.textAlign = "left";
  div.innerHTML = "<b>✅ Correct Answer:</b> " + q.options[q.answer] + "<br><br><b>💡 Explanation:</b> " + q.explain;
  optionsDiv.appendChild(div);
}

function nextQuestion() {
  let set = quizSets[currentSet];
  currentQ++;
  if (currentQ < set.questions.length) {
    showQuestion();
  } else {
    let nextSet = quizSets[(currentSet + 1) % quizSets.length];
    document.getElementById("quizQuestion").innerText = "🎉 " + set.title + " Completed!";
    document.getElementById("quizCount").innerText = "Your Final Score";
    document.getElementById("quizScore").innerText = "Score: " + score + " / " + set.questions.length;
    let msg = "";
    if (score >= 8) msg = "Excellent! Amazing! 🏆";
    else if (score >= 5) msg = "Good! Keep practicing 💪";
    else msg = "No problem, try again! 📚";
    document.getElementById("quizOptions").innerHTML = "<h3 style='margin-top:15px;'>" + msg + "</h3><p>You have seen the correct answer and explanation for every question.</p><button onclick='startNextQuiz()' style='margin-top:15px; background:#0a7a42; width:100%;'>👉 Next Quiz - " + nextSet.title + "</button><button onclick='startQuiz()' style='margin-top:10px; background:#ffc107; color:black; width:100%;'>🔄 Try This Quiz Again</button>";
    document.getElementById("quizNextBtn").style.display = "none";
  }
}