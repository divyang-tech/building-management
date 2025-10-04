import {
  createBrowserRouter,
  createRoutesFromElements,
  Navigate,
  Outlet,
  Route,
  RouterProvider,
} from 'react-router-dom';

import IsAuthenticated from '../components/IsAuthenticated';
import IsNotAuthenticated from '../components/IsNotAuthenticated';
import Layout from '../components/Layout';
import UnderConstructionSection from '../components/UnderConstructionSection';
import AddProperty from '../modules/add-property';
import AuthProvider from '../modules/auth/Context';
import Login from '../modules/auth/login';
import SignUp from '../modules/auth/sign-up';
import ManageListings from '../modules/manage-listings';
import MyAccount from '../modules/my-account';
import routes from './routes';

const PageRouter = () => {
  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path={routes.root.relativePath} element={<Outlet />}>
        <Route
          element={
            <IsAuthenticated>
              <AuthProvider>
                <Outlet />
              </AuthProvider>
            </IsAuthenticated>
          }
        >
          <Route path={routes.auth.relativePath} element={<Outlet />}>
            <Route
              index
              element={<Navigate to={routes.signup.relativePath} />}
            />
            <Route path={routes.login.relativePath} element={<Login />} />
            <Route path={routes.signup.relativePath} element={<SignUp />} />
          </Route>
        </Route>

        {/* Agency Login Route with type prop */}
        <Route
          path="agency/login"
          element={
            <IsAuthenticated>
              <Login loginType="agency" />
            </IsAuthenticated>
          }
        />

        {/* Builder Login Route with type prop */}
        <Route
          path="builder/login"
          element={
            <IsAuthenticated>
              <Login loginType="builder" />
            </IsAuthenticated>
          }
        />

        <Route
          element={
            <IsNotAuthenticated>
              <Layout>
                <Outlet />
              </Layout>
            </IsNotAuthenticated>
          }
        >
          <Route
            index
            element={<Navigate to={routes.overview.relativePath} />}
          />
          <Route
            path={routes.overview.relativePath}
            element={<UnderConstructionSection />}
          />
          <Route path={routes.listing.relativePath} element={<Outlet />}>
            <Route
              index
              element={
                <Navigate to={routes.listingManagelistings.relativePath} />
              }
            />
            <Route
              path={routes.listingManagelistings.relativePath}
              element={<ManageListings />}
            />
            <Route
              path={routes.listingAddProperty.relativePath}
              element={<AddProperty />}
            />
          </Route>
          <Route
            path={routes.insight.relativePath}
            element={<UnderConstructionSection />}
          />
          <Route
            path={routes.report.relativePath}
            element={<UnderConstructionSection />}
          />
          <Route
            path={routes.agency.relativePath}
            element={<UnderConstructionSection />}
          />
          <Route
            path={routes.billing.relativePath}
            element={<UnderConstructionSection />}
          />
          <Route path={routes.account.relativePath} element={<MyAccount />} />
          <Route
            path="*"
            element={<Navigate to={routes.root.relativePath} replace />}
          />
        </Route>
      </Route>
    )
  );
  return <RouterProvider router={router} />;
};

export default PageRouter;
