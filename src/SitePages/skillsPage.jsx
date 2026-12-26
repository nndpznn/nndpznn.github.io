import { useEffect, useState } from "react";
import "../css/masterStyle.css";

import SkillTile from "../UIComponents/skillTile";

import pythonlogo from "../assets/languageImages/pythonlogo.png";
import jslogo from "../assets/languageImages/JSLogo.png";
import tslogo from "../assets/languageImages/TSLogo.png";
import swiftlogo from "../assets/languageImages/SwiftLogo.png";
import javalogo from "../assets/languageImages/javalogo.png";

import reactLogo from "../assets/skillLogos/react.svg";
import nextjsLogo from "../assets/skillLogos/nextjs.svg";
import supabaseLogo from "../assets/skillLogos/supabase.svg";
import nodejsLogo from "../assets/skillLogos/nodejs.svg";
import pytorchLogo from "../assets/skillLogos/pytorch.svg";
import svelteLogo from "../assets/skillLogos/svelte.svg";
import firebaseLogo from "../assets/skillLogos/firebase.svg";
import figmaLogo from "../assets/skillLogos/figma.svg";
import lightroomLogo from "../assets/skillLogos/lightroom.svg";
import abletonLogo from "../assets/skillLogos/ableton.svg";

const FILTERS = [
    { id: "all", label: "All" },
    { id: "languages", label: "Languages" },
    { id: "tools", label: "Frameworks/Tools" },
    { id: "creative", label: "Creative" },
];

// Give any item a `note` and it gets a hover bubble.
const SKILLS = [
    {
        name: "Python",
        category: "languages",
        logos: [pythonlogo],
        note: "all my algorithmic work, and recommender systems with pytorch. what's not to love?",
    },
    {
        name: "JS/TS",
        category: "languages",
        logos: [jslogo, tslogo],
        note: "a no-brainer for web-dev. have also used it for discord bot jobs and 3D graphics(ThreeJS)!",
    },
    {
        name: "Java",
        category: "languages",
        logos: [javalogo],
        note: "highly used at AWS. learned langchain with it.",
    },
    {
        name: "Swift",
        category: "languages",
        logos: [swiftlogo],
        note: "iOS development's best friend.",
    },
    {
        name: "React",
        category: "tools",
        logos: [reactLogo],
        note: "because it's good to be familiar with everyone's first frontend option.",
    },
    {
        name: "Svelte",
        category: "tools",
        logos: [svelteLogo],
        note: "because it's good to be familiar with the actual best frontend option ;)",
    },
    {
        name: "Next.js",
        category: "tools",
        logos: [nextjsLogo],
        note: "does any of this run without it?",
    },
    {
        name: "Node.js",
        category: "tools",
        logos: [nodejsLogo],
        note: "CAN any of this run without it?",
    },
    {
        name: "Firebase",
        category: "tools",
        logos: [firebaseLogo],
        note: "the console is a bit confusing but that's never stopped anyone.",
    },
    {
        name: "Supabase",
        category: "tools",
        logos: [supabaseLogo],
        note: "made me forget why i ever used firebase.",
    },
    {
        name: "PyTorch",
        category: "tools",
        logos: [pytorchLogo],
        note: "pytorch is what finally allowed me to understand how an LLM actually works",
    },
    {
        name: "Figma",
        category: "creative",
        logos: [figmaLogo],
        note: "my go-to for quick video graphics or instagram posts!",
    },
    {
        name: "Ableton",
        category: "creative",
        logos: [abletonLogo],
        note: "mostly for when i record singing or put together instrumentals.",
    },
    {
        name: "Lightroom",
        category: "creative",
        logos: [lightroomLogo],
        note: "for making photos look good.",
    },
];

export default function Skills() {
    const [filter, setFilter] = useState("all");
    const [openName, setOpenName] = useState(null);

    const visible = SKILLS.filter((item) => filter === "all" || item.category === filter);

    // Escape, or a tap anywhere else, closes the bubble.
    useEffect(() => {
        if (!openName) return;
        const onKeyDown = (e) => e.key === "Escape" && setOpenName(null);
        const onPointerDown = (e) => !e.target.closest("[aria-describedby], [role=tooltip]") && setOpenName(null);

        document.addEventListener("keydown", onKeyDown);
        document.addEventListener("pointerdown", onPointerDown);
        return () => {
            document.removeEventListener("keydown", onKeyDown);
            document.removeEventListener("pointerdown", onPointerDown);
        };
    }, [openName]);

    return (
        <div>
            <h1 className="font-bold">Skills</h1>

            <div role="group" aria-label="Filter skills" className="mt-3 mb-6 flex flex-wrap gap-x-6 gap-y-2">
                {FILTERS.map(({ id, label }) => (
                    <button
                        key={id}
                        type="button"
                        aria-pressed={filter === id}
                        className={`cursor-pointer border-b-2 pb-1 text-base ${
                            filter === id ? "border-[#102bef] text-white" : "border-transparent text-neutral-400 hover:text-white"
                        }`}
                        onClick={() => setFilter(id)}
                    >
                        {label}
                    </button>
                ))}
            </div>

            <ul className="grid grid-cols-3 gap-4 sm:grid-cols-4 lg:grid-cols-7">
                {visible.map((item) => (
                    <SkillTile
                        key={item.name}
                        item={item}
                        open={openName === item.name}
                        onOpen={() => setOpenName(item.name)}
                        onClose={() => setOpenName((current) => (current === item.name ? null : current))}
                    />
                ))}
            </ul>
        </div>
    );
}
