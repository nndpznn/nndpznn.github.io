import "../css/masterStyle.css";

import nolanportrait from "../assets/nolanmovingin.jpg";
import nolanpdf from "../assets/NolanNguyenResume_1025.jpg";

export default function AboutMe() {
  return (
    // Same two-column shape as the home page: words on the left, photo on the right
    <section className="flex flex-1 flex-col justify-center gap-8 md:flex-row md:items-center md:gap-16">
      <div className="max-w-2xl">
        <h1 className="font-bold">About Nolan</h1>

        <div className="mt-4 flex flex-col gap-4 text-neutral-300">
          <p className="text-base leading-relaxed">
            Hey there! My name is Nolan Nguyen. I'm currently a software development engineer at AWS in Santa Clara. I recently graduated summa cum laude from Loyola Marymount University in Los Angeles with a B.S. in computer science and a minor in business. Agents have transformed the way I do things and I'm trying to find a balance between letting them manage themselves while still thinking and being the human-in-the-loop.
          </p>
          <p className="text-base leading-relaxed">
            Picking a lane and sticking to it has never really been my thing! A lot of what I do both in and outside of work is visual and creative; I love anything to do with cameras, so I shoot photos often and run a YouTube channel(that I am currently in the process of reworking...). I love graphic design, and being around cars, I'm just getting back into judo, and also want to start recording music.
          </p>
          <p className="text-base leading-relaxed">
            Recently, I've been in the mood to start something new... I think we could all stand to learn something from each other, and I think we all have something to teach as well. <strong>Penchant</strong> is a digital marketplace for exchanging skills and knowledge of all kinds, hosted in casual, physical, synchronous format. Trying to make third spaces make a comeback! It's rough for now, but that's what it'll boil down to.
          </p>
          <p className="text-base leading-relaxed">
            If you think we're aligned on that, don't hesitate to shoot me a message: I'm always happy to chat about opportunities to work together. Don't be a stranger!
          </p>
        </div>

        <a
          href={nolanpdf}
          target="_blank"
          rel="noreferrer"
          className="mt-5 inline-block underline underline-offset-4 hover:text-[#4f63f4]"
        >
          Read my resume &#8599;
        </a>
      </div>

      {/* On phones the photo goes above the text */}
      <img
        src={nolanportrait}
        alt="Nolan on his couch, surrounded by moving boxes"
        className="order-first max-h-[40svh] shrink-0 self-center rounded-2xl md:order-none md:max-h-[min(68svh,36rem)] md:max-w-[36%]"
      />
    </section>
  );
}
