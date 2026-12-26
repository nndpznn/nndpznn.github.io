import "../css/masterStyle.css";

import SiteName from "../UIComponents/siteName";

export default function Home() {
  return (
    <section className="flex flex-1 flex-col justify-center" aria-label="Introduction">
      <h1 className="home-name text-left">
        <SiteName />
      </h1>
      <p className="text-3xl mb-0 max-w-3xl">
        Recent grad from LMU, SDE I at AWS. And no, that&apos;s
        not all :)
      </p>
    </section>
  );
}
