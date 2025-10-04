import { createFindleRoute } from './helpers';

const root = createFindleRoute({
  relativePath: '/',
  backPath: '/',
});

const auth = createFindleRoute({
  relativePath: 'auth',
  dependsOn: root,
  backPath: root.absolutePath,
});

const login = createFindleRoute({
  relativePath: 'login',
  dependsOn: auth,
  backPath: root.absolutePath,
});

const signup = createFindleRoute({
  relativePath: 'signup',
  dependsOn: auth,
  backPath: root.absolutePath,
});

const overview = createFindleRoute({
  relativePath: 'overview',
  dependsOn: root,
  backPath: root.absolutePath,
});
const listing = createFindleRoute({
  relativePath: 'listing',
  dependsOn: root,
  backPath: root.absolutePath,
});
const listingManagelistings = createFindleRoute({
  relativePath: 'manage-listings',
  dependsOn: listing,
  backPath: root.absolutePath,
});
const listingAddProperty = createFindleRoute({
  relativePath: 'add-property',
  dependsOn: listing,
  backPath: root.absolutePath,
});

const insight = createFindleRoute({
  relativePath: 'insight',
  dependsOn: root,
  backPath: root.absolutePath,
});
const report = createFindleRoute({
  relativePath: 'report',
  dependsOn: root,
  backPath: root.absolutePath,
});
const agency = createFindleRoute({
  relativePath: 'agency',
  dependsOn: root,
  backPath: root.absolutePath,
});
const billing = createFindleRoute({
  relativePath: 'billing',
  dependsOn: root,
  backPath: root.absolutePath,
});
const account = createFindleRoute({
  relativePath: 'account',
  dependsOn: root,
  backPath: root.absolutePath,
});

const routes = {
  root,

  auth,
  signup,
  login,

  overview,
  listing,
  listingManagelistings,
  listingAddProperty,
  insight,
  report,
  agency,
  billing,
  account,
};

export default routes;
