import styled from "styled-components";
import Section from "../Section/Section";
import ProjectList from "./ProjectList";
import { Intro } from "../Section/parts";
import { allProjects, featuredProjects } from "../../data/projects";
import { PROJECTS_INTRO, SECTIONS } from "../../data/site";
import { FiArrowRight } from "react-icons/fi";

const AllLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  margin-top: 2.5rem;
  font-weight: 500;
  color: var(--clr-text);

  svg {
    transition: transform 0.2s ease;
  }
  &:hover,
  &:focus-visible {
    color: var(--clr-accent);
    svg {
      transform: translateX(3px);
    }
  }
`;

function Projects() {
  return (
    <Section id={SECTIONS.projects.id} title="Personal projects">
      <Intro>{PROJECTS_INTRO}</Intro>
      <ProjectList projects={featuredProjects} />
      <AllLink href="/projects">
        View all {allProjects.length} projects
        <FiArrowRight aria-hidden="true" />
      </AllLink>
    </Section>
  );
}

export default Projects;
