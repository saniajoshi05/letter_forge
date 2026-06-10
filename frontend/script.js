const form = document.getElementById("letterForm");
const output = document.getElementById("output");
const copyBtn = document.getElementById("copyBtn");
const generateBtn = document.getElementById("generateBtn");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const jobTitle = document.getElementById("jobTitle").value.trim();
  const company = document.getElementById("company").value.trim();
  const skills = document.getElementById("skills").value.trim();
  const jobDescription = document.getElementById("jobDescription").value.trim();

  if (!name || !jobTitle || !company || !skills || !jobDescription) {
    output.textContent = "Please fill in all fields before generating your cover letter.";
    return;
  }

  generateBtn.textContent = "Generating...";
  generateBtn.disabled = true;

  setTimeout(() => {
    const letter = `Dear Hiring Manager,

My name is ${name}, and I am excited to apply for the ${jobTitle} position at ${company}.

With experience in ${skills}, I believe I can bring strong technical ability, problem-solving skills, and a genuine interest in learning to this role. After reviewing the job description, I am especially interested in how this opportunity aligns with my background and career goals.

I would welcome the chance to contribute to ${company} while continuing to develop my skills in a practical and professional environment.

Thank you for considering my application.

Kind regards,
${name}`;

    output.textContent = letter;
    generateBtn.textContent = "Generate Cover Letter";
    generateBtn.disabled = false;
  }, 800);
});

copyBtn.addEventListener("click", async function () {
  const text = output.textContent;

  if (!text || text === "Your generated cover letter will appear here.") {
    alert("There is no cover letter to copy yet.");
    return;
  }

  await navigator.clipboard.writeText(text);

  copyBtn.textContent = "Copied";

  setTimeout(() => {
    copyBtn.textContent = "Copy";
  }, 1500);
});