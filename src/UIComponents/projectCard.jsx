import { useRef } from "react";
import "../css/masterStyle.css";

const STATUS_STYLES = {
    shipped: "border-green-500/40 bg-green-500/10 text-green-400",
    current: "border-yellow-500/40 bg-yellow-500/10 text-yellow-300",
    ongoing: "border-yellow-500/40 bg-yellow-500/10 text-yellow-300",
    hiatus: "border-neutral-500/40 bg-neutral-500/10 text-neutral-400",
    past: "border-neutral-500/40 bg-neutral-500/10 text-neutral-400",
};

function StatusLabel({ status }) {
    if (!status) return null;
    return <span className={`rounded-full border px-2 py-0.5 text-xs ${STATUS_STYLES[status]}`}>{status}</span>;
}

export default function ProjectCard({ project }) {
    const { id, title, year, status, desc, link, image, stack } = project;
    const dialogRef = useRef(null);
    const titleId = `${id}-title`;

    // A click that lands on the dialog element itself is a click on the backdrop.
    function closeOnBackdrop(event) {
        if (event.target === event.currentTarget) event.currentTarget.close();
    }

    return (
        <>
            <article className="relative flex flex-col overflow-hidden rounded-2xl border border-neutral-800 transition-colors hover:border-neutral-500 has-focus-visible:border-white">
                {/* Fixed height, so images stay aligned on cards without labels */}
                <div className="flex h-10 items-center justify-between px-3 text-sm text-neutral-400">
                    <span>{year}</span>
                    <StatusLabel status={status} />
                </div>
                <img className="aspect-video w-full object-cover" src={image} alt="" />
                <div className="p-3">
                    <h3 className="text-lg font-bold leading-snug">
                        {/* The ::after overlay makes the whole thumbnail clickable */}
                        <button
                            type="button"
                            aria-haspopup="dialog"
                            className="cursor-pointer text-left outline-none after:absolute after:inset-0"
                            onClick={() => dialogRef.current.showModal()}
                        >
                            {title}
                        </button>
                    </h3>
                </div>
            </article>

            <dialog
                ref={dialogRef}
                aria-labelledby={titleId}
                onClick={closeOnBackdrop}
                className="project-dialog m-auto max-h-[85svh] w-[min(92vw,44rem)] max-w-none overflow-y-auto rounded-2xl border border-neutral-700 bg-neutral-950 p-0 text-white backdrop:bg-black/80"
            >
                <div className="p-5 sm:p-6">
                    <div className="flex items-start justify-between gap-4">
                        <div>
                            <h2 id={titleId} className="font-bold leading-tight">{title}</h2>
                            <div className="mt-2 flex items-center gap-3 text-sm text-neutral-400">
                                <span>{year}</span>
                                <StatusLabel status={status} />
                            </div>
                        </div>
                        <button
                            type="button"
                            aria-label="Close"
                            className="cursor-pointer px-2 text-3xl leading-none text-neutral-400 hover:text-white"
                            onClick={() => dialogRef.current.close()}
                        >
                            &times;
                        </button>
                    </div>

                    <img
                        className="mx-auto mt-4 max-h-[38svh] max-w-full rounded-lg object-contain"
                        src={image}
                        alt={`${title} screenshot`}
                    />

                    <p className="mt-4 text-base leading-relaxed">{desc}</p>
                    {stack && <p className="mt-3 text-sm text-neutral-400">{stack}</p>}

                    {link && (
                        <a
                            href={link}
                            target="_blank"
                            rel="noreferrer"
                            className="mt-4 inline-block underline underline-offset-4 hover:text-[#4f63f4]"
                        >
                            Learn more &#8599;
                        </a>
                    )}
                </div>
            </dialog>
        </>
    );
}
