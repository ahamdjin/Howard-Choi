export const splitJsonFrontmatter = <T>(raw: string): { data: T; body: string } => {
  const source = raw.trimStart();
  if (!source.startsWith("{")) {
    throw new Error("Blog content must start with JSON frontmatter.");
  }

  let depth = 0;
  let inString = false;
  let escaped = false;
  let end = -1;

  for (let index = 0; index < source.length; index += 1) {
    const character = source[index];

    if (inString) {
      if (escaped) escaped = false;
      else if (character === "\\") escaped = true;
      else if (character === '"') inString = false;
      continue;
    }

    if (character === '"') {
      inString = true;
      continue;
    }

    if (character === "{") depth += 1;
    if (character === "}") {
      depth -= 1;
      if (depth === 0) {
        end = index;
        break;
      }
    }
  }

  if (end === -1) {
    throw new Error("Blog JSON frontmatter is not closed.");
  }

  const data = JSON.parse(source.slice(0, end + 1)) as T;
  const body = source.slice(end + 1).trim();
  return { data, body };
};
