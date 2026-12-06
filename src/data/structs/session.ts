
// -- Imports -------------------------------------------------------

import { DateString } from "./datestring";
import { TagId } from "./tags";


// -- Exports -------------------------------------------------------

export type SessisonId = string & { readonly __brand: "SessionId" };

export type Session = {
  id: SessisonId,
  createdAt: DateString,
  tags: TagId[]
};
