import { useLayoutEffect, useRef, useState } from "react";

const GAP = 8; // space between tile and bubble, and between bubble and screen edge

export default function SkillTile({ item, open, onOpen, onClose }) {
    const { name, logos, note } = item;
    const tileRef = useRef(null);
    const bubbleRef = useRef(null);
    const [place, setPlace] = useState({ above: false, nudge: 0 });
    const noteId = `skill-note-${name}`;

    // Keep the bubble on screen: slide it sideways, or flip it above the tile.
    useLayoutEffect(() => {
        if (!open) return;
        const tile = tileRef.current.getBoundingClientRect();
        const { offsetWidth: width, offsetHeight: height } = bubbleRef.current;
        const left = tile.left + tile.width / 2 - width / 2;
        const maxLeft = document.documentElement.clientWidth - width - GAP;
        const headerBottom = document.querySelector(".site-header").getBoundingClientRect().bottom;

        setPlace({
            nudge: Math.min(Math.max(left, GAP), maxLeft) - left,
            above: tile.bottom + GAP + height > window.innerHeight && tile.top - GAP - height > headerBottom,
        });
    }, [open]);

    const content = (
        <>
            <span className="flex gap-1.5">
                {logos.map((logo) => (
                    <img
                        key={logo}
                        // Two logos need to be smaller to fit a phone-width tile
                        className={`rounded-lg object-contain ${logos.length > 1 ? "h-9 w-9 sm:h-12 sm:w-12" : "h-12 w-12"}`}
                        src={logo}
                        alt=""
                        width="48"
                        height="48"
                    />
                ))}
            </span>
            <span className="text-sm text-neutral-300">{name}</span>
        </>
    );

    const tileClass = "flex h-full w-full flex-col items-center gap-3 rounded-2xl border border-neutral-800 px-2 py-4";

    if (!note) {
        return (
            <li>
                <div className={tileClass}>{content}</div>
            </li>
        );
    }

    return (
        <li
            ref={tileRef}
            className="relative"
            onPointerEnter={(e) => e.pointerType === "mouse" && onOpen()}
            onPointerLeave={(e) => e.pointerType === "mouse" && onClose()}
        >
            <button
                type="button"
                aria-describedby={noteId}
                className={`${tileClass} cursor-pointer transition-colors hover:border-neutral-500`}
                onClick={onOpen}
                onFocus={onOpen}
                onBlur={onClose}
            >
                {content}
            </button>

            {/* The wrapper's padding bridges the gap, so the mouse can move onto the bubble */}
            <div hidden={!open} className={`absolute inset-x-0 z-20 ${place.above ? "bottom-full pb-2" : "top-full pt-2"}`}>
                <span
                    aria-hidden="true"
                    className={`absolute left-1/2 z-10 -ml-1.5 h-3 w-3 rotate-45 border-neutral-700 bg-neutral-900 ${
                        place.above ? "bottom-0.5 border-b border-r" : "top-0.5 border-l border-t"
                    }`}
                />
                <div
                    ref={bubbleRef}
                    id={noteId}
                    role="tooltip"
                    className={`absolute left-1/2 w-max max-w-[min(16rem,calc(100vw-1rem))] rounded-xl border border-neutral-700 bg-neutral-900 p-4 text-left text-sm leading-relaxed text-neutral-200 ${
                        place.above ? "bottom-2" : "top-2"
                    }`}
                    style={{ transform: `translateX(calc(-50% + ${place.nudge}px))` }}
                >
                    {note}
                </div>
            </div>
        </li>
    );
}
