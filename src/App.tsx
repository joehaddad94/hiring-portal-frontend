import React, { Suspense, lazy } from "react";
import { Route, Routes } from "react-router-dom";
import { ROUTES_WITH_LAYOUT } from "./utils/routes";
import AuthRoute from "./router/AuthRoute";
import Loader from "./components/Loader";

// Lazy load LoginRedirect for code splitting
const LoginRedirect = lazy(() => import("./pages/LoginRedirect"));

const App: React.FC = () => {
  return (
    <Suspense fallback={<Loader SELogo />}>
      <Routes>
        <Route path="/connect/:providerName" element={<LoginRedirect />} />
        {ROUTES_WITH_LAYOUT.map(
          ({ layout: Layout, routes }, index) => {
            return (
              <Route key={index} path="/*" element={
                <Layout>
                  <Routes>
                    {routes.map(
                      ({ path, element: Element, protectedRoute }, index) => {
                        return protectedRoute ? (
                          <Route
                            key={`route-${index}-pro`}
                            path={path}
                            element={<AuthRoute><Element /></AuthRoute>}
                          />
                        ) : (
                          <Route
                            key={`route-${index}`}
                            path={path}
                            element={<Element />}
                          />
                        );
                      }
                    )}
                  </Routes>
                </Layout>
              } />
            );
          }
        )}
      </Routes>
    </Suspense>
  );
};

export default App;
