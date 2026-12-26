import styled from "styled-components";
import Section from "../Section/Section";
import ExternalLink from "../ExternalLink/ExternalLink";
import { ABOUT, SECTIONS, SKILL_GROUPS } from "../../data/site";

const Skills = styled.dl`
  margin-top: 2rem;
  display: grid;
  gap: 0.75rem;

  & > div {
    display: grid;
    gap: 0.125rem;
    @media (min-width: 640px) {
      grid-template-columns: 9rem 1fr;
      gap: 1rem;
    }
  }
  dt {
    font-size: 0.8125rem;
    font-weight: 600;
    color: var(--clr-text);
  }
  dd {
    font-size: 0.875rem;
  }
`;

// Underline keeps the link recognisable without relying on colour alone.
const Intro = styled.p`
  a {
    text-decoration: underline;
    text-decoration-color: var(--clr-muted);
    text-underline-offset: 0.2em;
  }
  a:hover,
  a:focus-visible {
    text-decoration-color: currentColor;
  }
`;

function About() {
  return (
    <Section id={SECTIONS.about.id} title={SECTIONS.about.label}>
      <Intro>
        {ABOUT.before}
        <ExternalLink href={ABOUT.href}>{ABOUT.link}</ExternalLink>
        {ABOUT.after}
      </Intro>
      <Skills>
        {SKILL_GROUPS.map(({ title, items }) => (
          <div key={title}>
            <dt>{title}</dt>
            <dd>{items.join(" · ")}</dd>
          </div>
        ))}
      </Skills>
    </Section>
  );
}

export default About;
