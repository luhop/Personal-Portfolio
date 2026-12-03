import imgBewerbung2goThumbnail from "../assets/bewerbung2go-thumbnail.webp";

export default function Thumbnail() {
  return (
    <div className="overflow-clip relative rounded-[20px] size-full" data-name="Thumbnail">
      <img
        src={imgBewerbung2goThumbnail}
        alt="Mobile App Screens"
        width={1600}
        height={1020}
        loading="lazy"
        decoding="async"
        className="w-full h-full object-cover"
      />
    </div>
  );
}
