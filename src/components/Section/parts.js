import styled, { css } from "styled-components";

// Vertical list of dated/titled entries (experience, projects). Dims the others on hover.
export const ItemList = styled.ol`
  display: grid;
  gap: 3rem;
  list-style: none;

  @media (hover: hover) {
    &:hover > li:not(:hover) {
      opacity: 0.5;
    }
  }
  & > li {
    transition: opacity 0.2s ease;
  }
`;

// Short muted sentence under a list's label.
export const Intro = styled.p`
  margin-bottom: 2.5rem;
  font-size: 0.875rem;
`;

// Two-column entry row (experience, education, projects): a narrow aside, then the details.
export const entryRow = css`
  display: grid;
  gap: 0.5rem;
  @media (min-width: 640px) {
    grid-template-columns: 9.5rem 1fr;
    gap: 1.5rem;
  }
  h3 {
    font-size: 1rem;
    font-weight: 500;
    color: var(--clr-text);
  }
`;
