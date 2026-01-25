import { Bootcamp } from '../../types';

const FSE_PROJECT_TYPES: string[] = [
  "Website",
  "Mobile App",
  "IoT System",
  "Desktop App",
  "AI-Powered App",
  "AI Agent",
];

const FSD_PROJECT_TYPES: string[] = ["Descriptive Analysis", "Predictive Analysis"];

const UIX_PROJECT_TYPES: string[] = [
  "Website",
  "Mobile App",
  "AI-Powered App",
  "VR-Powered App",
];

const project_types: Record<Bootcamp, string[]> = {
  FSE: FSE_PROJECT_TYPES,
  FSW: FSE_PROJECT_TYPES,
  FSD: FSD_PROJECT_TYPES,
  UIX: UIX_PROJECT_TYPES,
};

export default project_types;
