/**
 * What the hero tells the flagship card so the Black can can fly from one to the other:
 * the hero stage, its front can and where that can stands right now (bottom centre, size, angle).
 */
export interface CanPose {
  bx: number;
  by: number;
  w: number;
  h: number;
  a: number;
}

export const heroLink: { stage: HTMLElement | null; can: HTMLElement | null; pose: CanPose | null } = {
  stage: null,
  can: null,
  pose: null,
};
