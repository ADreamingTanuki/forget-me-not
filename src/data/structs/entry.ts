
// -- Imports -------------------------------------------------------

import { TagId } from "./tags";
import { DateString } from "./datestring";
import { SessisonId } from "./session";


// -- Exports -------------------------------------------------------

export type EntryId = string & { readonly __brand: "EntryId" };

export type Entry = {
  id: EntryId,
  text: string,
  createdAt: DateString,
  tags: TagId[],
  session: SessisonId
};

