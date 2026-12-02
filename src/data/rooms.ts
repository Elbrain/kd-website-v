/**
 * Rooms-to-rent data — the single source for the rooms section.
 *
 * Room specs confirmed by the owner on 2 December 2026, once the building at
 * 35 Montpelier Vale opened: floor area, floor, natural light and that every
 * room is let full-time only. Still unpublished (rendered as "on request",
 * never invented): exact wall lengths, prices, furniture and building
 * amenities. Rooms are excluded from structured data (no published prices).
 *
 * Status: "available" now; switch a room to "let" once it is rented out.
 */

export type RoomType = "treatment" | "office" | "flex";
export type RoomStatus = "available" | "let" | "waitlist" | "tbc";

export type RentalModel =
  | "hourly"
  | "half-day"
  | "full-day"
  | "fixed-weekly"
  | "part-time-monthly"
  | "full-time"
  | "office-licence";

export const rentalModelLabels: Record<RentalModel, string> = {
  hourly: "By the hour",
  "half-day": "Half-day",
  "full-day": "Full day",
  "fixed-weekly": "Fixed weekly slot",
  "part-time-monthly": "Part-time monthly",
  "full-time": "Full-time",
  "office-licence": "Office licence",
};

export interface Room {
  id: string;
  name: string;
  type: RoomType;
  status: RoomStatus;
  summary: string;
  /** Floor area in m² (owner-confirmed). */
  sizeSqm: number;
  /**
   * Exact internal dimensions in metres, when the owner supplies them. Until
   * then the floor plan is drawn to the confirmed floor area with an
   * indicative shape, and the caption says so.
   */
  widthM?: number;
  depthM?: number;
  floor: string;
  naturalLight: boolean;
  rentalModels: RentalModel[];
  /** null → renders as "Pricing on application" */
  priceNote: string | null;
  images: string[]; // filenames under /public/images/rooms/ once real photos exist
}

export const rooms: Room[] = [
  {
    id: "room-a",
    name: "Room A",
    type: "treatment",
    status: "available",
    summary:
      "A private ground-floor treatment room, ideal for physiotherapy, sports massage and massage therapy.",
    sizeSqm: 12.6,
    floor: "Ground floor",
    naturalLight: true,
    rentalModels: ["full-time"],
    priceNote: null,
    images: [],
  },
  {
    id: "room-b",
    name: "Room B",
    type: "treatment",
    status: "available",
    summary:
      "The largest room: a private ground-floor space for physiotherapy, massage or a beauty treatment room.",
    sizeSqm: 16,
    floor: "Ground floor",
    naturalLight: true,
    rentalModels: ["full-time"],
    priceNote: null,
    images: [],
  },
  {
    id: "room-c",
    name: "Room C",
    type: "flex",
    status: "available",
    summary:
      "A first-floor room with natural light, suited to massage or beauty treatments — or a quiet private office.",
    sizeSqm: 15,
    floor: "First floor",
    naturalLight: true,
    rentalModels: ["full-time"],
    priceNote: null,
    images: [],
  },
];

/** "12.6 m²" / "16 m²" */
export const formatArea = (n: number) => `${Number.isInteger(n) ? n : n.toFixed(1)} m²`;

/** Rooms for the treatment-rooms page ("flex" rooms appear on both pages). */
export const treatmentRooms = () => rooms.filter((r) => r.type !== "office");
/** Rooms for the office-rooms page. */
export const officeRooms = () => rooms.filter((r) => r.type !== "treatment");

/** Floors in plan order (ground first), derived from the room list. */
export function roomFloors(list: Room[] = rooms): { floor: string; rooms: Room[] }[] {
  const order = ["Ground floor", "First floor", "Second floor"];
  const floors = [...new Set(list.map((r) => r.floor))].sort(
    (a, b) => order.indexOf(a) - order.indexOf(b),
  );
  return floors.map((floor) => ({ floor, rooms: list.filter((r) => r.floor === floor) }));
}

export interface Amenity {
  id: string;
  label: string;
  confirmed: boolean; // false → listed under "Ask us about", never as fact
}

/**
 * Building amenities — only owner-confirmed items are presented as fact; the
 * rest are listed as questions to raise on enquiry (TODO_CONFIRM_BUILDING_AMENITIES).
 */
export const amenities: Amenity[] = [
  { id: "light", label: "Natural light in every room", confirmed: true },
  { id: "waiting", label: "Reception / waiting area", confirmed: false },
  { id: "wifi", label: "Wi-Fi", confirmed: false },
  { id: "utilities", label: "Utilities included", confirmed: false },
  { id: "toilets", label: "Toilets", confirmed: false },
  { id: "kitchen", label: "Kitchen access", confirmed: false },
  { id: "cleaning", label: "Cleaning of shared areas", confirmed: false },
  { id: "storage", label: "Storage options", confirmed: false },
  { id: "climate", label: "Heating / air conditioning", confirmed: false },
  { id: "security", label: "Secure building access", confirmed: false },
  { id: "parking", label: "Parking", confirmed: false },
  { id: "transport", label: "Close to public transport (Blackheath)", confirmed: true },
  { id: "signage", label: "Signage opportunities", confirmed: false },
  { id: "mailing", label: "Business mailing address", confirmed: false },
];

export interface RoomFaq {
  q: string;
  a: string | null; // null → rendered in the "ask us" list, not as an answered FAQ
}

export const roomFaqs: RoomFaq[] = [
  {
    q: "Which professionals can rent a room?",
    a: "The rooms are mainly let to physiotherapists, sports and massage therapists and beauty therapists, and they also suit osteopaths, chiropractors and other hands-on wellness practitioners. Room C on the first floor also works as a quiet private office. Suitability is assessed individually for every applicant, so please tell us what you do when you enquire.",
  },
  {
    q: "How much is the rent?",
    a: "Rents are competitive for Blackheath and depend on the room. We quote them on application, and set out exactly what's included in writing before you commit.",
  },
  {
    q: "How big are the rooms?",
    a: "Room A is 12.6 m² and Room B is 16 m², both on the ground floor; Room C is 15 m² on the first floor. Every room has natural light.",
  },
  {
    q: "Are rooms available by the hour?",
    a: "No. All three rooms are let on a full-time basis only, so the room is yours alone rather than shared on a rota. Personal trainers who need hourly space can hire the private gym by the hour instead.",
  },
  {
    q: "How do I arrange a viewing?",
    a: "Use the enquiry form on this page and tick 'I'd like to view' — we'll come back within one working day with available viewing slots.",
  },
  {
    q: "Can I use the address for my business?",
    a: null,
  },
  { q: "Are utilities and Wi-Fi included?", a: null },
  { q: "Is there a waiting area for my clients?", a: null },
  { q: "Can I leave equipment in the room?", a: null },
  { q: "Is there parking at the building?", a: null },
  { q: "Can I place signage in the building?", a: null },
  { q: "Are the rooms furnished?", a: null },
  { q: "What licence or agreement is required?", a: null },
  { q: "Can clients access the building outside gym hours?", a: null },
];

/** Flip to false to noindex the rooms section (see docs/seo-strategy.md §7). */
export const roomsIndexable = true;
