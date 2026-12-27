import WindowControls from "#components/WindowControls";
import WindowWrapper from "#hoc/WindowWrapper";
import { ExternalLink, Globe2, Search } from "lucide-react";
import { useState } from "react";
import type { SyntheticEvent } from "react";
import { projects } from "../data/projects";
import type { Project } from "../data/projects";

const stopWindowDrag = (event: SyntheticEvent<HTMLElement>) => {
    event.stopPropagation();
};

const ProjectImage = ({ project }: { project: Project }) => {
    const [hasImageError, setHasImageError] = useState(false);

    return (
        <div className="safari-project-icon" aria-hidden="true">
            {project.image && !hasImageError ? (
                <img
                    src={project.image}
                    alt=""
                    onError={() => setHasImageError(true)}
                />
            ) : (
                <Globe2 size={22} />
            )}
        </div>
    );
};

const Safari = () => {
    const [searchQuery, setSearchQuery] = useState("");
    const normalizedQuery = searchQuery.trim().toLowerCase();
    const matchingProjects = projects.filter((project) =>
        [project.name, project.description, ...project.categories].some((value) =>
            value.toLowerCase().includes(normalizedQuery),
        ),
    );

    return (
        <>
            <div id="window-header">
                <WindowControls target="safari" />
                <h2>Safari</h2>
            </div>

            <div className="safari-toolbar">
                <label
                    className="search"
                    onPointerDown={stopWindowDrag}
                    onMouseDown={stopWindowDrag}
                    onTouchStart={stopWindowDrag}
                >
                    <Search size={16} aria-hidden="true" />
                    <input
                        type="search"
                        aria-label="Search projects"
                        placeholder="Search projects"
                        value={searchQuery}
                        onChange={(event) => setSearchQuery(event.target.value)}
                    />
                </label>
            </div>

            <div className="safari-content">
                <section aria-labelledby="safari-projects-title">
                    <h1 id="safari-projects-title">Pet Projects</h1>
                    <p className="safari-intro">A selection of frontend projects.</p>

                    {matchingProjects.length > 0 ? (
                        <div className="safari-project-list">
                            {matchingProjects.map((project) => (
                                <article className="safari-project" key={project.url}>
                                    <ProjectImage project={project} />
                                    <div className="safari-project-details">
                                        <div className="safari-project-categories">
                                            {project.categories.map((category) => (
                                                <span key={category}>{category}</span>
                                            ))}
                                        </div>
                                        <h2>{project.name}</h2>
                                        <p>{project.description}</p>
                                        <a
                                            href={project.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            onPointerDown={stopWindowDrag}
                                            onMouseDown={stopWindowDrag}
                                            onTouchStart={stopWindowDrag}
                                        >
                                            Visit project
                                            <ExternalLink size={14} aria-hidden="true" />
                                        </a>
                                    </div>
                                </article>
                            ))}
                        </div>
                    ) : (
                        <p className="safari-empty-state" role="status">
                            No projects match your search.
                        </p>
                    )}
                </section>
            </div>
        </>
    );
};

const SafariWindow = WindowWrapper(Safari, "safari");
export default SafariWindow;
