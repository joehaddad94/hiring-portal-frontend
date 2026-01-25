import mixpanel from 'mixpanel-browser';
import { Bootcamp, User } from '../../types';

const EVENTS = {
  PORTAL_ACCESSED: "Portal Accessed",
  PROJECT_PRESSED: "Project Pressed",
  LIVE_PROJECT_PRESSED: "Live Project Pressed",
  INTERVIEW_BOOKED: "Book Interview Pressed",
  GITHUB_PRESSED: "Github Project Pressed",
  VIDEO_PLAYED: "Video Played",
  SEARCH: 'Search',
  VIEW_CV: 'View CV',
  HOVERED_OVER_CARD: "Hover Card",
  BEHANCE_PRESSED: "Behance Pressed",
} as const;

interface BaseAnalyticsParams {
  user?: User;
  graduateProfile?: string;
  bootcamp?: Bootcamp;
}

interface PressedOnParams extends BaseAnalyticsParams {
  pressedOn?: string;
}

interface SearchParams {
  user?: User;
  languages?: string[];
  projectTypes?: string[];
  dataVisualizationTools?: string[];
  cloudPlatforms?: string[];
  databaseTechnologies?: string[];
  bootcamp?: Bootcamp;
  favorite?: boolean;
}

export const behancePressed = ({ user, graduateProfile, bootcamp }: BaseAnalyticsParams): void => {
  if (user?.email) {
    mixpanel.identify(user.email);
    mixpanel.track(EVENTS.BEHANCE_PRESSED, {
      graduateProfile, bootcamp
    });
  }
};

export const liveProjectPressed = ({ user, graduateProfile, bootcamp, pressedOn }: PressedOnParams): void => {
  if (user?.email) {
    mixpanel.identify(user.email);
    mixpanel.track(EVENTS.LIVE_PROJECT_PRESSED, {
      graduateProfile, bootcamp, pressedOn
    });
  }
};

export const hoveredOverLog = ({ user, graduateProfile, bootcamp }: BaseAnalyticsParams): void => {
  if (user?.email) {
    mixpanel.identify(user.email);
    mixpanel.track(EVENTS.HOVERED_OVER_CARD, {
      graduateProfile, bootcamp
    });
  }
};

export const viewCVLog = ({ user, graduateProfile, bootcamp }: BaseAnalyticsParams): void => {
  if (user?.email) {
    mixpanel.identify(user.email);
    mixpanel.track(EVENTS.VIEW_CV, {
      graduateProfile, bootcamp
    });
  }
};

export const searchLog = ({ user, languages, projectTypes, dataVisualizationTools, cloudPlatforms, databaseTechnologies, bootcamp }: SearchParams): void => {
  if (user?.email) {
    mixpanel.identify(user.email);
    mixpanel.track(EVENTS.SEARCH, {
      languages, projectTypes, dataVisualizationTools, cloudPlatforms, databaseTechnologies, bootcamp
    });
  }
};

export const portalAccessed = ({ user }: { user?: User }): void => {
  if (user?.email) {
    mixpanel.identify(user.email);
    mixpanel.track(EVENTS.PORTAL_ACCESSED);
    mixpanel.people.set({
      "$name": user.name,
      "$email": user.email,
      "$first_name": user.name
    });
  }
};

export const projectPressed = ({ user, graduateProfile, bootcamp, pressedOn }: PressedOnParams): void => {
  if (user?.email) {
    mixpanel.identify(user.email);
    mixpanel.track(EVENTS.PROJECT_PRESSED, {
      graduateProfile, bootcamp, pressedOn
    });
  }
};

export const interviewBooked = ({ user, graduateProfile, bootcamp }: BaseAnalyticsParams): void => {
  if (user?.email) {
    mixpanel.identify(user.email);
    mixpanel.track(EVENTS.INTERVIEW_BOOKED, {
      graduateProfile, bootcamp
    });
  }
};

export const githubPressed = ({ user, graduateProfile, bootcamp }: BaseAnalyticsParams): void => {
  if (user?.email) {
    mixpanel.identify(user.email);
    mixpanel.track(EVENTS.GITHUB_PRESSED, {
      graduateProfile, bootcamp
    });
  }
};

export const videoPlayed = ({ user, graduateProfile, bootcamp }: BaseAnalyticsParams): void => {
  if (user?.email) {
    mixpanel.identify(user.email);
    mixpanel.track(EVENTS.VIDEO_PLAYED, {
      graduateProfile, bootcamp
    });
  }
};
