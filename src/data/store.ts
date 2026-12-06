
// -- Imports -------------------------------------------------------

import { HexColor, Palette } from "./structs/color";
import { DateString } from "./structs/datestring";
import { Entry, EntryId } from "./structs/entry";
import { Session, SessionId } from "./structs/session";
import { Tag, TagId } from "./structs/tags";


// -- Fixtures ------------------------------------------------------
// Fixtures are a "boundary" like the storage module: raw strings get
// branded here with `as`, once, so the data below stays readable.

const tagId = {
  work:  "0193a1f0-0000-7000-8000-000000000001" as TagId,
  idea:  "0193a1f0-0000-7000-8000-000000000002" as TagId,
  music: "0193a1f0-0000-7000-8000-000000000003" as TagId,
  todo:  "0193a1f0-0000-7000-8000-000000000004" as TagId,
};

const sessionId = {
  morning: "0193a1f1-0000-7000-9000-000000000001" as SessionId,
  evening: "0193a1f1-0000-7000-9000-000000000002" as SessionId,
};

/** Brands a hex literal as a `HexColor` so palettes below stay readable. */
const hex = (value: `#${string}`) => value as HexColor;


// -- Dummy Data ----------------------------------------------------

// Colours: both palettes define every ColorId; `Palette` makes a missing
// or misspelt id a compile error. Accent order matches between palettes,
// so a tag keeps "the same" colour when you switch.

const warmLight: Palette = {
  "bg":         hex("#f7f1e8"), // old paper
  "surface":    hex("#fffaf2"),
  "text-main":  hex("#3b2f2a"),
  "text-muted": hex("#7a6a5f"),
  "border":     hex("#e2d5c3"),
  "accent-1":   hex("#d4a24c"), // honey
  "accent-2":   hex("#c4693f"), // terracotta
  "accent-3":   hex("#c97a7e"), // rose
  "accent-4":   hex("#a8674e"), // clay
  "accent-5":   hex("#8c5b6f"), // plum
  "accent-6":   hex("#8f8a4e"), // olive
};

const warmDark: Palette = {
  "bg":         hex("#1f1a17"),
  "surface":    hex("#2a2420"),
  "text-main":  hex("#f2e8dc"),
  "text-muted": hex("#b3a497"),
  "border":     hex("#3d342e"),
  "accent-1":   hex("#e6b866"),
  "accent-2":   hex("#e08560"),
  "accent-3":   hex("#e09a9d"),
  "accent-4":   hex("#c88a70"),
  "accent-5":   hex("#b88aa0"),
  "accent-6":   hex("#b5af72"),
};

// Tags store a colour *role*, never a hex value.

const dummyTags: Tag[] = [
  {
    id: tagId.work,
    label: "work",
    createdAt: "2026-11-28T00:30:00.000Z" as DateString,
    color: "accent-4",
  },
  {
    id: tagId.idea,
    label: "idea",
    createdAt: "2026-11-28T00:31:00.000Z" as DateString,
    color: "accent-1",
  },
  {
    id: tagId.music,
    label: "music",
    createdAt: "2026-12-01T09:10:00.000Z" as DateString,
    color: "accent-5",
  },
  {
    id: tagId.todo,
    label: "todo",
    createdAt: "2026-12-02T23:45:00.000Z" as DateString,
    color: "accent-2",
  },
  // accent-3 and accent-6 unused: tests the picker shows every accent
];

// Sessions: each one starts before its first entry.

const dummySessions: Session[] = [
  {
    id: sessionId.morning,
    createdAt: "2026-12-05T22:14:00.000Z" as DateString, // 8:44 am Adelaide, 6 Dec
    tags: [tagId.work],
  },
  {
    // A session with no tags of its own
    id: sessionId.evening,
    createdAt: "2026-12-05T14:00:00.000Z" as DateString, // 12:30 am Adelaide, 6 Dec
    tags: [],
  },
];

// Entries

const dummyEntries: Entry[] = [
  {
    // Typical entry: short, two tags
    id: "0193a1f2-0000-7000-a000-000000000001" as EntryId,
    text: "Ask Sam about the roster swap for next Thursday",
    createdAt: "2026-12-05T22:15:00.000Z" as DateString, // 8:45 am Adelaide, 6 Dec
    tags: [tagId.work, tagId.todo],
    session: sessionId.morning,
  },
  {
    // Same session as the first, a few minutes later
    id: "0193a1f2-0000-7000-a000-000000000002" as EntryId,
    text: "Recipe app idea: show a recipe's 'family tree' of variations",
    createdAt: "2026-12-05T22:21:30.000Z" as DateString,
    tags: [tagId.idea],
    session: sessionId.morning,
  },
  {
    // Empty state for tags: no tags at all
    id: "0193a1f2-0000-7000-a000-000000000003" as EntryId,
    text: "Tired today.",
    createdAt: "2026-12-06T08:02:00.000Z" as DateString, // 6:32 pm Adelaide
    tags: [],
    session: sessionId.evening,
  },
  {
    // Long, multi-line entry with an emoji: tests wrapping and truncation
    id: "0193a1f2-0000-7000-a000-000000000004" as EntryId,
    text:
      "Song idea 🎸 — verse in D, chorus lifts to G.\n" +
      "The hook should feel like walking home late: a bit tired, a bit relieved. " +
      "Try the bridge half-time and drop the drums entirely for four bars before " +
      "the last chorus comes back in at full volume.",
    createdAt: "2026-12-06T08:40:00.000Z" as DateString,
    tags: [tagId.music, tagId.idea],
    session: sessionId.evening,
  },
  {
    // UTC date (5 Dec) differs from the Adelaide date (6 Dec): tests
    // that display and "group by day" use local time, not the stored UTC
    id: "0193a1f2-0000-7000-a000-000000000005" as EntryId,
    text: "Can't sleep. Remember to back up the journal file before trying migrations.",
    createdAt: "2026-12-05T14:05:00.000Z" as DateString, // 12:35 am Adelaide, 6 Dec
    tags: [tagId.todo],
    session: sessionId.evening,
  },
];


// -- Exports -------------------------------------------------------

/**
 * @returns the most recent `count` entries 
 */
export function getRecentEntries(count: number) {
  return dummyEntries.slice(0, count);
}

/**
 * @returns all data in the store.
 */
export function getAll() {
  return {
    tags: dummyTags,
    colors: { light: warmLight, dark: warmDark },
    sessions: dummySessions,
    entries: dummyEntries,
  };
}
