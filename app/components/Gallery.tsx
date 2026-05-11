import { galleryImages } from "../data";
import { assetPath } from "../lib/assetPath";

export function Gallery() {
  return (
    <section className="section gallery" id="gallery">
      <div className="section__header">
        <p className="section__eyebrow">Nasze sale</p>
        <h2 className="section__title">Poczuj atmosferę imprezy</h2>
      </div>

      <div className="gallery__grid">
        {galleryImages.map((image, index) => (
          <figure className="gallery__item" key={image}>
            <img className="gallery__image" src={assetPath(image)} alt={`Sala karaoke ${index + 1}`} />
          </figure>
        ))}
      </div>
    </section>
  );
}
