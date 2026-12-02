/**
 * Logistics photographs used on the home page.
 *
 * STAND-INS: these are free-licence Unsplash photographs (unsplash.com/license),
 * served straight from Unsplash's image CDN at the exact width each screen
 * needs. They show the kind of work Moongoon does (import, warehouse, freight)
 * but are NOT Moongoon's own port, warehouse or trucks. Replace each one with
 * the client's own photograph when available — keep the same key.
 */
export type StockPhoto = {
  id: string; // Unsplash CDN id ("photo-…")
  alt: string;
  /** object-position of the subject, so phone crops keep it */
  focus?: string;
};

export const PHOTOS = {
  portDusk: {
    id: "photo-1590496793907-4d66e2994b4d",
    alt: "Container terminal at dusk with gantry cranes over a loaded ship",
    focus: "60% 55%",
  },
  containers: {
    id: "photo-1601897690942-bcacbad33e55",
    alt: "Stacked blue, red and green shipping containers",
    focus: "center",
  },
  shipCranes: {
    id: "photo-1578575437130-527eed3abbec",
    alt: "Container ship under port cranes being loaded",
    focus: "55% center",
  },
  warehouseAisle: {
    id: "photo-1553413077-190dd305871c",
    alt: "Long warehouse aisle with racks of boxed stock",
    focus: "center",
  },
  warehouseWarm: {
    id: "photo-1741655262435-4890ab9918fa",
    alt: "Warehouse floor with wrapped pallets of goods",
    focus: "center",
  },
  forkliftLoading: {
    id: "photo-1532635026-d12867005472",
    alt: "Forklift loading a pallet into a trailer at the dock",
    focus: "center",
  },
  dockDoors: {
    id: "photo-1504376830547-506dedfe1fe9",
    alt: "Row of loading dock doors at a distribution warehouse",
    focus: "center",
  },
  truckDusk: {
    id: "photo-1592838064575-70ed626d3a0e",
    alt: "Box truck on an open highway at sunset",
    focus: "55% 60%",
  },
  roadAerial: {
    id: "photo-1618582948377-cd7eb0e8cb14",
    alt: "Aerial view of a freight truck on a country highway",
    focus: "center",
  },
  gloveWorker: {
    id: "photo-1589939705384-5185137a7f0f",
    alt: "Worker in a hard hat, hi-vis vest and work gloves cutting lumber on a jobsite bench",
    focus: "70% 45%",
  },
  leatherGloves: {
    id: "photo-1634852836003-c0aa5b67d243",
    alt: "Pair of yellow leather work gloves on a workbench beside tools",
    focus: "45% center",
  },
  hiVisCrew: {
    id: "photo-1652303518379-c0ef1c9fb2b1",
    alt: "Two site workers in hi-vis vests and hard hats on a construction site",
    focus: "center 40%",
  },
  catHand: { id: "photo-1793286528958-f11858e55856", alt: "Gloved hands laying paving stones on a worksite", focus: "center" },
  catEye: { id: "photo-1776597172681-1d893349e719", alt: "Site worker in a hard hat wearing safety glasses", focus: "center 35%" },
  catApparel: { id: "photo-1707307316720-2ec59066f6dc", alt: "Close-up of hi-vis safety jackets with reflective stripes", focus: "center" },
  catFootwear: { id: "photo-1582481455314-5fd9fecd06b3", alt: "Work boot stepping on a rough jobsite surface", focus: "center 70%" },
  catRain: { id: "photo-1527192250228-1ece59813102", alt: "Person in a yellow raincoat with the hood up", focus: "center 35%" },
  catSite: { id: "photo-1620389523785-bdbe8bfc03c0", alt: "Orange traffic safety cones lined up on a site", focus: "center" },
  catIndustrial: { id: "photo-1745680636997-dca47973113d", alt: "Filled sandbags stacked against a wall", focus: "center" },
} satisfies Record<string, StockPhoto>;

export type PhotoKey = keyof typeof PHOTOS;
