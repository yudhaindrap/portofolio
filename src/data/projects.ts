import type { ProjectItem } from './projectTypes';
import { magSenseProject } from './projectMagSense';
import { edgeSyncProject } from './projectEdgeSync';
import { desaGosonoProject } from './projectDesaGosono';

export type * from './projectTypes';

export const projectsData: ProjectItem[] = [
  magSenseProject,
  edgeSyncProject,
  desaGosonoProject
];
