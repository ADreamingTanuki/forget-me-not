
// -- Imports -------------------------------------------------------

import { ColorId } from "./color";
import { DateString } from "./datestring";


// -- Exports -------------------------------------------------------

export type TagId = string & { readonly __brand: "TagId" };

export type Tag = {
  id: TagId,
  label: string,
  createdAt: DateString,
  color: ColorId
};
