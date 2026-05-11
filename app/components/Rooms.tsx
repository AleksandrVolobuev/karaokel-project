import { rooms } from "../data";
import { assetPath } from "../lib/assetPath";
import { CtaButton } from "./CtaButton";

export function Rooms() {
  return (
    <section className="section rooms" id="rooms">
      <div className="section__header section__header--split">
        <div>
          <p className="section__eyebrow">Wybierz salę</p>
          <h2 className="section__title">Prywatne pokoje dla Twojej ekipy</h2>
        </div>
        <CtaButton>Zarezerwuj salę</CtaButton>
      </div>

      <div className="rooms__grid">
        {rooms.map((room) => (
          <article className="rooms__card" key={room.name}>
            <img className="rooms__image" src={assetPath(room.image)} alt={room.name} />
            <div className="rooms__body">
              <h3 className="rooms__title">{room.name}</h3>
              <div className="rooms__meta">
                <span>
                  <img src={assetPath("/icons-8-expand-10.svg")} alt="" />
                  {room.area}
                </span>
                <span>
                  <img src={assetPath("/icons-8-people-10.svg")} alt="" />
                  {room.capacity}
                </span>
              </div>
              <div className="rooms__tags">
                {room.tags.map((tag) => (
                  <span className="rooms__tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
