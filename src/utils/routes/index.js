import HiringPortal from "../../pages/HiringPortal";
import MainLayout from "../../layouts/Main";

export const HIRING_PORTAL_ROUTE = {
    path: '/',
    name: 'Hiring Portal',
    element: HiringPortal,
    protectedRoute: true,
}

export const ROUTES_WITH_LAYOUT = [
    {
        layout: MainLayout,
        routes: [HIRING_PORTAL_ROUTE],
    },
]
