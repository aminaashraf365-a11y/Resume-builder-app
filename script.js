const fields = ["name","title","email","phone","summary","experience","education"];

fields.forEach(id => {
  document.getElementById(id).addEventListener("input", update);
});
document.getElementById("skills").addEventListener("input", update);

function update() {

 document.getElementById("pName").textContent = document.getElementById("name").value || "Your Name";
 
  document.getElementById("pTitle").textContent = title.value || "Your Job Title";
  document.getElementById("pContact").textContent =
    (email.value || "email@example.com") + " · " + (phone.value || "+92 000 0000000");
  document.getElementById("pSummary").textContent = summary.value || "Your summary will appear here...";
  document.getElementById("pExperience").textContent = experience.value || "Your experience will appear here...";
  document.getElementById("pEducation").textContent = education.value || "Your education will appear here...";

  const skillArr = skills.value.split(",").map(s => s.trim()).filter(Boolean);
  document.getElementById("pSkills").innerHTML = skillArr.length
    ? skillArr.map(s => `<span class="skill-tag">${s}</span>`).join("")
    : `<span class="skill-tag">Add your skills</span>`;
}

document.getElementById("downloadBtn").addEventListener("click", () => {
  window.print();
});