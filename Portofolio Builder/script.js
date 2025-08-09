function toggleScroll() {
  const docHeight = document.documentElement.scrollHeight;
  const winHeight = window.innerHeight;

  if (docHeight > winHeight) {
    document.body.style.overflow = "auto"; // allow scrolling
  } else {
    document.body.style.overflow = "hidden"; // lock scrolling
  }
}

function updatePreview() {
  const name = document.getElementById("name").value;
  const bio = document.getElementById("bio").value;
  const skills = document.getElementById("skills").value;
  const projects = document.getElementById("projects").value;
  const theme = document.getElementById("theme").value;

  document.getElementById("previewName").innerText = name || "Your Name";
  document.getElementById("previewBio").innerText = bio || "Bio will show here...";
  document.getElementById("previewSkills").innerText = skills;
  document.getElementById("previewProjects").innerText = projects;

  const body = document.body;
  body.classList.remove("theme-light", "theme-dark", "theme-minimal");
  body.classList.add(`theme-${theme}`);

  toggleScroll(); // ✅ check if scroll is needed
}

["name", "bio", "skills", "projects", "theme"].forEach(id => {
  document.getElementById(id).addEventListener("input", updatePreview);
});

document.getElementById("photo").addEventListener("change", function () {
  const file = this.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function (e) {
      const img = document.getElementById("previewPhoto");
      img.src = e.target.result;
      img.style.display = "block";
      toggleScroll(); // ✅ check scroll after image
    };
    reader.readAsDataURL(file);
  }
});

function downloadPortfolio() {
  const content = document.getElementById("preview").outerHTML;
  const blob = new Blob([content], { type: "text/html" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "portfolio.html";
  link.click();
}

updatePreview();
