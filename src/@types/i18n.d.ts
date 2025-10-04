type Languages = 'en';

type Translation<T extends string> = {
  [key in T]: string;
};

type NamespaceTranslations<T extends string> = {
  [key in Languages]: Translation<T>;
};
