async function loadProjects() {

    try {

        const response =
            await fetch("data/projects.json");

        const projects =
            await response.json();

        const container =
            document.getElementById(
                "projects-grid"
            );

        projects.forEach(project => {

            const tags = project.tags
                .map(tag =>
                    `<span class="tag">${tag}</span>`
                )
                .join("");

            container.innerHTML += `

                <article class="project-card">

                    <img
                      class="project-image"
                      src="${project.image}"
                      alt="${project.title}"
                    >

                    <div class="project-content">

                        <h3>${project.title}</h3>

                        <p>
                            ${project.description}
                        </p>

                        <div class="tags">
                            ${tags}
                        </div>

                        <p>

                           <a href="${project.github}"
                              target="_blank">
                              GitHub
                           </a>

                           ${
                             project.demo
                             ? ` | <a href="${project.demo}" target="_blank">Live Demo</a>`
                             : ""
                           }

                        </p>

                    </div>

                </article>

            `;
        });

    } catch(error) {

        console.error(error);

    }
}

loadProjects();
