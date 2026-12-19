import { osProjects } from "../../../data/os-content";
import styles from "../PolowaOS.module.css";

const tileColors = ["#F2C230", "#F0642D", "#7CF2B0", "#C9B792", "#E0537B"];

interface ProjectsAppProps {
  selectedId: string;
  onSelect: (id: string) => void;
}

export default function ProjectsApp({
  selectedId,
  onSelect,
}: ProjectsAppProps) {
  const active =
    osProjects.find((project) => project.id === selectedId) ?? osProjects[0];

  if (!active) return <p>No projects yet.</p>;

  return (
    <>
      <p className={styles.winSub}>
        {osProjects.length} systems. Click a row for details.
      </p>
      <div className={styles.projectList}>
        {osProjects.map((project, index) => {
          const isActive = project.id === active.id;
          return (
            <button
              key={project.id}
              type="button"
              className={`${styles.projectRow} ${
                isActive ? styles.projectRowActive : ""
              }`}
              aria-pressed={isActive}
              onClick={() => onSelect(project.id)}
            >
              <span
                className={styles.projectTile}
                style={{ background: tileColors[index % tileColors.length] }}
              >
                {project.cover}
              </span>
              <span>
                <span className={styles.projectName}>{project.title}</span>
                <span className={styles.projectStack}>
                  {project.technologies.join(" · ")}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <div className={styles.projectDetail} aria-live="polite">
        <h4 className={styles.projectDetailTitle}>{active.title}</h4>
        <p>{active.summary}</p>
        <div className={styles.chips}>
          {active.technologies.map((tech) => (
            <span key={tech} className={styles.chip}>
              {tech}
            </span>
          ))}
        </div>
        <ul>
          {active.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
      </div>
    </>
  );
}
