export interface Project {
  name: string;
  description: string;
  image: `/${string}`;
  alt: string;
  width: number;
  height: number;
}

export const projects: readonly Project[] = [];
