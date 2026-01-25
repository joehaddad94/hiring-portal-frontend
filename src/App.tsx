import React from "react";
import { Route, Routes } from "react-router-dom";
import { ROUTES_WITH_LAYOUT } from "./utils/routes";
import AuthRoute from "./router/AuthRoute";
import LoginRedirect from "./pages/LoginRedirect";

const App: React.FC = () => {
  return (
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
  );
};

export default App;
