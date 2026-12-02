async function loadResume() {

    try {

        const response =
            await fetch("data/resume.json");

        const resume =
            await response.json();

        document.getElementById("resume-content")
            .innerHTML = createResumeHTML(resume);

    } catch(error) {

        console.error(
            "Failed to load resume:",
            error
        );

    }
}

function createResumeHTML(resume) {

    const skills = resume.skills
        .map(skill =>
            `<span class="tag">${skill}</span>`
        )
        .join("");

    const experience = resume.experience
        .map(job => `
            <div class="resume-item">

                <h3>${job.role}</h3>

                <p class="resume-subtitle">
                    ${job.company} · ${job.period}
                </p>

                <p>
                    ${job.description}
                </p>

            </div>
        `)
        .join("");

    const education = resume.education
        .map(item => `
            <div class="resume-item">

                <h3>${item.degree}</h3>

                <p class="resume-subtitle">
                    ${item.school} · ${item.period}
                </p>

            </div>
        `)
        .join("");

    return `

        <div class="resume-section">

            <h3>${resume.name}</h3>

            <p>
                ${resume.title}
            </p>

            <p>
                ${resume.summary}
            </p>

        </div>

        <div class="resume-section">

            <h3>Skills</h3>

            <div class="tags">
                ${skills}
            </div>

        </div>

        <div class="resume-section">

            <h3>Experience</h3>

            ${experience}

        </div>

        <div class="resume-section">

            <h3>Education</h3>

            ${education}

        </div>

    `;
}

loadResume();