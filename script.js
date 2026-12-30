<script>
let subjects = {
  9:  ["Urdu","English","Islamiat","Physics","Chemistry","Biology","Mathematics","Computer Science","Pak Studies"],
  10: ["Urdu","English","Islamiat","Physics","Chemistry","Biology","Mathematics","Computer Science","Pak Studies"],
  11: ["Urdu","English","Islamiat","Physics","Chemistry","Biology","Mathematics","Computer Science"],
  12: ["Urdu","English","Pak Studies","Physics","Chemistry","Biology","Mathematics","Computer Science"]
};

function openClass(cls){
  document.getElementById("classScreen").style.display = "none";
  document.getElementById("subjectScreen").style.display = "block";
  document.getElementById("classTitle").innerText = "Class " + cls + " Past Papers";

  let html = "";
  subjects[cls].forEach(function(name){
    let link = "https://www.google.com/search?q=" + encodeURIComponent("Class " + cls + " " + name + " past paper 2024 Lahore Board");
    html += '<a class="subject" href="' + link + '" target="_blank">'
          + '<span><b>' + name + '</b><small>Class ' + cls + ' • 2024 • Lahore Board</small></span>'
          + '<span class="dl">Paper Dekho ›</span></a>';
  });

  document.getElementById("subjectList").innerHTML = html;
  window.scrollTo(0,0);
}

function goBack(){
  document.getElementById("subjectScreen").style.display = "none";
  document.getElementById("classScreen").style.display = "block";
}
</script>