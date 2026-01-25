import React from 'react';
import HiringPortal from "../../pages/HiringPortal";
import MainLayout from "../../layouts/Main";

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
