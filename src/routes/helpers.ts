type Normalize<T extends string> = T extends `/${infer R}`
  ? Normalize<R>
  : T extends `${infer R}/`
  ? Normalize<R>
  : T;

type RouteParams<Path extends string> = string extends Path
  ? Record<string, string>
  : Path extends `${string}:${infer Param}/${infer Rest}`
  ? { [k in Param | keyof RouteParams<Rest>]: string }
  : Path extends `${string}:${infer Param}`
  ? { [k in Param]: string }
  : {};

function normalize(path: string): string {
  return path.replace(/^\/+|\/+$/g, '');
}

function joinPaths(...parts: string[]): string {
  return `/${parts.map(normalize).filter(Boolean).join('/')}`;
}

export function createFindleRoute<
  RelativePath extends string,
  BackPath extends string,
  DependsOn extends { absolutePath: string } | undefined = undefined
>(options: {
  relativePath: RelativePath;
  backPath: BackPath;
  dependsOn?: DependsOn;
}) {
  const { relativePath, backPath, dependsOn } = options;

  const basePath = dependsOn?.absolutePath ?? '';
  const absolutePath = joinPaths(basePath, relativePath);
  const absoluteBackPath = backPath.startsWith('/')
    ? backPath
    : joinPaths(basePath, backPath); // ✅ Only join if not already absolute

  const buildUrl =
    (path: string) =>
    (params: Record<string, string> = {}) =>
      path.replace(/:([a-zA-Z0-9_]+)/g, (_, key) => {
        if (!(key in params)) throw new Error(`Missing param "${key}"`);
        return params[key];
      });

  type ParentPath = DependsOn extends { absolutePath: infer P }
    ? P extends string
      ? P
      : never
    : '';

  type FinalAbsolutePath = ParentPath extends '/'
    ? `/${Normalize<RelativePath>}`
    : `${ParentPath}/${Normalize<RelativePath>}`;

  type FinalBackPath = BackPath extends `/${string}`
    ? BackPath // Already absolute
    : ParentPath extends '/'
    ? `/${Normalize<BackPath>}`
    : `${ParentPath}/${Normalize<BackPath>}`;

  return {
    absolutePath: absolutePath as FinalAbsolutePath,
    relativePath,
    backPath: absoluteBackPath as FinalBackPath,
    url: buildUrl(absolutePath) as (
      params: RouteParams<FinalAbsolutePath>
    ) => string,
    backUrl: buildUrl(absoluteBackPath) as (
      params: RouteParams<FinalBackPath>
    ) => string,
  };
}
