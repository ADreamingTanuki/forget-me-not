---
name: section-layout
description: Reformat a TypeScript file into the standard sectioned layout with Imports and Exports comment headers and consistent spacing. Use this whenever the user asks to reformat, tidy, restructure or lay out a .ts or .tsx file, to apply the usual file or comment structure, or to add section headers, even if they do not name this skill.
---

# Section layout

Reformat the target file so that it follows the rules below. This is a layout change only: names, types and behaviour stay exactly as they were. If you notice a typo or bug, mention it instead of fixing it.

## Rules

1. The file starts with one blank line.
2. Imports sit under this header, followed by one blank line:
   `// -- Imports -------------------------------------------------------`
3. Exports sit under this header, followed by one blank line:
   `// -- Exports -------------------------------------------------------`
4. Two blank lines separate one section from the next.
5. Type declarations end with a closing semicolon.
6. The file ends with a trailing newline.

If a file has nothing to put in a section, leave that section's header out.

## Example

Before:

```ts
import { UserId } from "./user";
export type NoteId = string & { readonly __brand: "NoteId" };

export type Note = {
  id: NoteId,
  author: UserId,
  body: string
}
```

After:

```ts

// -- Imports -------------------------------------------------------

import { UserId } from "./user";


// -- Exports -------------------------------------------------------

export type NoteId = string & { readonly __brand: "NoteId" };

export type Note = {
  id: NoteId,
  author: UserId,
  body: string
};
```
