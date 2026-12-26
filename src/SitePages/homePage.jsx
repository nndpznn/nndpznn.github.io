import "../css/masterStyle.css";

import gradPhoto from "../assets/gradPhoto.jpg";
import SiteName from "../UIComponents/siteName";

export default function Home() {
  return (
    <section
      className="flex flex-1 flex-col justify-center gap-8 md:flex-row md:items-center"
      aria-label="Introduction"
    >
      <div className="md:flex-1">
        <h1 className="home-name text-left">
          <SiteName />
        </h1>
        <p className="text-3xl mb-0 max-w-3xl">
          Recent grad from LMU, SDE I at AWS. And no, that&apos;s
          not all :)
        </p>
      </div>
      {/* Height-limited so the page still fits on one screen */}
      <img
        src={gradPhoto}
        alt="Nolan waving at his graduation"
        className="max-h-[40dvh] shrink-0 self-center rounded-2xl md:max-h-[68dvh] md:max-w-[45%]"
      />
    </section>
  );
}
