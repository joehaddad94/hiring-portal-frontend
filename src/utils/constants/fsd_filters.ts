const DATABASE_TECHNOLOGIES: string[] = ["PostgreSQL", "MySQL"];

const CLOUD_PLATFORMS: string[] = ["AWS", "Digital Ocean"];

const DATA_VISUALIZATION_TOOLS: string[] = ["PowerBI"];

interface FSDFiltersType {
  "Database Technologies": string[];
  "Cloud Platforms": string[];
  "Data Visualization": string[];
}

const FSD_FILTERS: FSDFiltersType = {
  "Database Technologies": DATABASE_TECHNOLOGIES,
  "Cloud Platforms": CLOUD_PLATFORMS,
  "Data Visualization": DATA_VISUALIZATION_TOOLS,
};

export default FSD_FILTERS;
