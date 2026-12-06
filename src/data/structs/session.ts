
// -- Imports -------------------------------------------------------

import { DateString } from "./datestring";
import { TagId } from "./tags";


// -- Exports -------------------------------------------------------

export type SessionId = string & { readonly __brand: "SessionId" };

export type Session = {
  id: SessionId,
  createdAt: DateString,
  tags: TagId[]
};
