import { fileURLToPath } from "url";
import { dirname } from "path";

/**
 * Returns path utilities by accepting the import.meta object.
 * @param {ImportMeta} meta - The import.meta object from the caller.
 */
export function getMetaPaths(meta) {
  if (!meta?.url) {
    throw new Error("Invalid argument: Please pass 'import.meta' (e.g., getPaths(import.meta))");
  }

  const __filename = fileURLToPath(meta.url);
  const __dirname = dirname(__filename);

  return { __filename, __dirname };
}
