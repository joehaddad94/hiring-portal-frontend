import { Bootcamp } from "../../types";

interface PortalDataItem {
  title: string;
  below_title: string;
}

type HiringPortalData = Record<Bootcamp, PortalDataItem>;

const hiringPortalData: HiringPortalData = {
  FSE: {
    title: "FSE",
    below_title:
      "find FSE graduates, check their final projects, resumes, githubs and more...",
  },
  FSW: {
    title: "FSW",
    below_title:
      "find FSW graduates, check their final projects, resumes, githubs and more...",
  },
  UIX: {
    title: "UIX",
    below_title:
      "find UIX graduates, check their final projects, resumes, portfolios, and more...",
  },
  FSD: {
    title: "FSD",
    below_title:
      "find FSD graduates, check their final projects, resumes, githubs and more...",
  },
};

export default hiringPortalData;
