/**
 * Returns path utilities by accepting the import.meta object.
 * @param meta - The import.meta object from the caller
 * @returns An object containing __filename and __dirname paths
 */
export function getMetaPaths(meta: ImportMeta): {
  __filename: string;
  __dirname: string;
};
