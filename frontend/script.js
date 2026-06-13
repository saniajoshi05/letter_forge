const form = document.getElementById("letterForm");
const output = document.getElementById("output");
const copyBtn = document.getElementById("copyBtn");
const clearBtn = document.getElementById("clearBtn");
const generateBtn = document.getElementById("generateBtn");
const charCount = document.getElementById("charCount");
const jobDescriptionInput = document.getElementById("jobDescription");
const errorMessage = document.getElementById("errorMessage");
const toast = document.getElementById("toast");

jobDescriptionInput.addEventListener("input", function () {
    const length = jobDescriptionInput.value.length;
    charCount.textContent = `${length} characters`;
});

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const jobTitle = document.getElementById("jobTitle").value.trim();
    const company = document.getElementById("company").value.trim();
    const skills = document.getElementById("skills").value.trim();
    const jobDescription = document.getElementById("jobDescription").value.trim();
    const tone = document.getElementById("tone").value;

    if (!name || !jobTitle || !company || !skills || !jobDescription) {
        errorMessage.textContent = "Please complete all fields before generating your cover letter.";
        return;
    }

    errorMessage.textContent = "";
    generateBtn.textContent = "Generating...";
    generateBtn.disabled = true;

    setTimeout(function () {
        const letter = generateCoverLetter(name, jobTitle, company, skills, jobDescription, tone);

        output.textContent = letter;

        generateBtn.textContent = "Generate Cover Letter";
        generateBtn.disabled = false;
    }, 700);
});

function generateCoverLetter(name, jobTitle, company, skills, jobDescription, tone) {
    const firstSkill = skills.split(",")[0].trim();

    if (tone === "friendly") {
        return `Dear Hiring Manager,

I am excited to apply for the ${jobTitle} position at ${company}. This opportunity stood out to me because it connects closely with my background, skills, and interest in growing within a practical professional environment.

I have experience in ${skills}, and I enjoy applying these skills to solve problems, learn quickly, and contribute to meaningful work. After reviewing the job description, I feel that my experience and motivation would allow me to support the team effectively.

What interests me most about this role is the chance to work with ${company} while continuing to develop my abilities and gain valuable industry experience. I would be grateful for the opportunity to bring my enthusiasm, attention to detail, and willingness to learn to your team.

Thank you for considering my application. I would welcome the opportunity to discuss how I could contribute to ${company}.

Kind regards,

${name}`;
    }

    if (tone === "confident") {
        return `Dear Hiring Manager,

I am writing to express my strong interest in the ${jobTitle} position at ${company}. With experience in ${skills}, I believe I can bring a strong combination of technical ability, problem-solving skills, and motivation to this role.

My background has helped me develop practical experience in ${firstSkill}, along with the ability to learn quickly and approach tasks with focus and responsibility. Based on the job description, I am confident that my skills align well with the requirements of this position.

I am particularly interested in joining ${company} because this role offers the opportunity to contribute to meaningful work while continuing to grow professionally. I am confident that I can add value to your team through my dedication, adaptability, and commitment to producing high-quality work.

Thank you for considering my application. I look forward to the opportunity to discuss my suitability for the role.

Kind regards,

${name}`;
    }

    return `Dear Hiring Manager,

I am writing to apply for the ${jobTitle} position at ${company}. I am interested in this opportunity because it aligns well with my skills, experience, and career goals.

I have experience in ${skills}, which has helped me develop strong technical, analytical, and problem-solving abilities. After reviewing the job description, I believe my background would allow me to contribute effectively to the responsibilities of this role.

I am particularly drawn to this position because it offers the opportunity to apply my knowledge in a professional setting while continuing to learn and develop. I would be pleased to bring my motivation, attention to detail, and willingness to contribute to ${company}.

Thank you for considering my application. I would welcome the opportunity to discuss how my skills and experience align with this role.

Kind regards,

${name}`;
}

copyBtn.addEventListener("click", async function () {
    const text = output.textContent.trim();

    if (!text || text === "Your generated cover letter will appear here after you complete the form.") {
        return;
    }

    await navigator.clipboard.writeText(text);

    copyBtn.textContent = "Copied";
    toast.classList.add("show");

    setTimeout(function () {
        copyBtn.textContent = "Copy";
        toast.classList.remove("show");
    }, 1500);
});

clearBtn.addEventListener("click", function () {
    form.reset();
    output.textContent = "Your generated cover letter will appear here after you complete the form.";
    charCount.textContent = "0 characters";
    errorMessage.textContent = "";
    copyBtn.textContent = "Copy";
});