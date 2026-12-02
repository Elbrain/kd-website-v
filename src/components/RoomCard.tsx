import { formatArea, rentalModelLabels, rooms as allRooms, type Room } from "@/data/rooms";
import { RoomPlan } from "@/components/RoomPlan";

const statusLabels: Record<Room["status"], string> = {
  available: "Available",
  let: "Let",
  waitlist: "Enquire for availability",
  tbc: "Details on request",
};

/**
 * Reusable room listing: a to-scale floor plan plus the owner-confirmed
 * specs. Prices render as "on application" until published — nothing invented.
 */
export function RoomCard({ room }: { room: Room }) {
  return (
    <article className="card-lift flex flex-col border border-line bg-white">
      {room.images.length === 0 ? (
        <RoomPlan rooms={[room]} fitTo={allRooms} maxScale={46} className="border-0 border-b" />
      ) : null}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="display text-xl text-ink">{room.name}</h3>
          <span
            className={`eyebrow shrink-0 text-[0.75rem] ${room.status === "available" ? "text-brass" : "text-euca"}`}
          >
            {statusLabels[room.status]}
          </span>
        </div>
        <p className="mt-2 text-stone">{room.summary}</p>

        <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
          <div>
            <dt className="font-medium text-ink">Size</dt>
            <dd className="text-stone">{formatArea(room.sizeSqm)}</dd>
          </div>
          <div>
            <dt className="font-medium text-ink">Floor</dt>
            <dd className="text-stone">{room.floor}</dd>
          </div>
          <div>
            <dt className="font-medium text-ink">Natural light</dt>
            <dd className="text-stone">{room.naturalLight ? "Yes" : "No"}</dd>
          </div>
          <div>
            <dt className="font-medium text-ink">Availability</dt>
            <dd className="text-stone">{statusLabels[room.status]}</dd>
          </div>
        </dl>

        <div className="mb-5 mt-4">
          <p className="text-sm font-medium text-ink">Rental terms</p>
          <ul className="mt-1.5 flex flex-wrap gap-1.5">
            {room.rentalModels.map((m) => (
              <li key={m} className="bg-sand px-2.5 py-1 text-[0.8rem] text-euca-deep">
                {rentalModelLabels[m]}
                {m === "full-time" && room.rentalModels.length === 1 ? " only" : ""}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-auto flex items-center justify-between gap-4 border-t border-line pt-4">
          <p className="text-sm text-stone">{room.priceNote ?? "Pricing on application"}</p>
          <a href="#rooms-enquiry" className="btn btn-euca text-base">
            Enquire
          </a>
        </div>
      </div>
    </article>
  );
}
