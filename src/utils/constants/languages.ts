import { Bootcamp } from '../../types';

const FSE_LANGUAGES: string[] = [
  "Angular",
  "Arduino",
  "Bun",
  "CI/CD",
  "Django",
  "Docker",
  "Electron.js",
  "ElysiaJS",
  "ESP32",
  "Express",
  "Firebase",
  "Flutter",
  "Github Actions",
  "Go Lang",
  "Hardhat",
  "Hono",
  "Java",
  "LangChain",
  "Laravel",
  "MongoDB",
  "Mongoose",
  "Mozilla DeepSpeech",
  "MySQL",
  "Next.js",
  "Node.js",
  "PostgreSQL",
  "Prisma",
  "React Native",
  "React.js",
  "Socket.io",
  "Solidity",
  "Tailwind CSS",
  "TensorFlow",
  "Vue.js",
];

const FSD_LANGUAGES: string[] = ["DAX", "Python", "SQL"];

const UIX_LANGUAGES: string[] = [];

const languages: Record<Bootcamp, string[]> = {
  FSE: FSE_LANGUAGES,
  FSW: FSE_LANGUAGES,
  FSD: FSD_LANGUAGES,
  UIX: UIX_LANGUAGES,
};

export default languages;
