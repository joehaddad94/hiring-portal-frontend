import React, { lazy } from 'react';
import MainLayout from "../../layouts/Main";

// Lazy load page components for code splitting
const HiringPortal = lazy(() => import("../../pages/HiringPortal"));

interface RouteConfig {
  path: string;
  name: string;
  element: React.ComponentType;
  protectedRoute: boolean;
}

interface LayoutConfig {
  layout: React.ComponentType<{ children?: React.ReactNode }>;
  routes: RouteConfig[];
}

export const HIRING_PORTAL_ROUTE: RouteConfig = {
  path: '/',
  name: 'Hiring Portal',
  element: HiringPortal,
  protectedRoute: true,
};

export const ROUTES_WITH_LAYOUT: LayoutConfig[] = [
  {
    layout: MainLayout,
    routes: [HIRING_PORTAL_ROUTE],
  },
];
