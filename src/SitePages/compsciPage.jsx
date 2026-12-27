import { useState } from "react";
import "../css/masterStyle.css";

import FilterBar from "../UIComponents/filterBar";
import ProjectCard from "../UIComponents/projectCard";

import vidocDemo1 from "../assets/demoImages/vidocDemo1.png"
import vidocDemo2 from "../assets/demoImages/vidocDemo2.png"
import spaceNewsDemo from "../assets/demoImages/spaceNewsDemo.png"
import awsinterns2025 from "../assets/demoImages/awsinterns2025.JPG"
import ftmdemo2 from "../assets/demoImages/ftmdemo2.png"
import blipdemo1 from "../assets/demoImages/blipdemo1.png"
import blipdemo2 from "../assets/demoImages/blipdemo2.png"
import ascotDemo from "../assets/demoImages/ascotDemo.png"

import nolanCrouching from "../assets/nolancrouching.JPG"
import awsOmni from "../assets/demoImages/awsOmni.jpg"

const FILTERS = [
  { id: "all", label: "All", matches: () => true },
  { id: "career", label: "Career", matches: (p) => p.category === "career" },
  { id: "project", label: "Project", matches: (p) => p.category === "project" },
  { id: "now", label: "Now", matches: (p) => ["current", "ongoing"].includes(p.status) },
  { id: "past", label: "Past", matches: (p) => ["past", "hiatus", "shipped"].includes(p.status) },
];

export default function CompSci() {
const [filter, setFilter] = useState("all");

const projects = [
  {
    id: 'sde',
    category: "career",
    title: "SDE I at AWS CloudWatch",
    year: 2026,
    status: "current",
    desc: "Omni Agent Team",
    link: "https://aws.amazon.com/cloudwatch/omni/",
    image: awsOmni,
  },
  {
    id: 'aws',
    category: "career",
    title: "Summer 2025: Amazon Web Services",
    year: 2025,
    status: "past",
    desc: "I was a Software Development Engineer intern at AWS in the summer of 2025. My project was to build a new CloudWatch diagnostic tool, which was an LLM-powered agent designed to analyze CloudWatch Logs and perform root-cause analysis for human developers. Thought it went pretty well!",
    link: "https://www.linkedin.com/posts/nolandelapaznguyen_last-friday-i-concluded-my-12-week-stint-activity-7363735913316679680-1G2i?utm_source=share&utm_medium=member_desktop&rcm=ACoAADZObhUBoxlVgl-FTqPVN1kZw_6ru0QwJI",
    image: awsinterns2025,
    stack: "Stack: Java, LangChain, AWS CloudWatch & AWS Lambda.",
  },
  {
    id: 'ascot',
    category: "project",
    title: "Ascot Micro-Forest Connect",
    year: 2025,
    status: "shipped",
    desc: "Development lead for the Ascot Micro-Forest Connect project headed by Dr. Demian Willette, a three-pronged application system dedicated to showcasing the environmental impact of micro-forests on urban areas. The project consists of a data contribution mobile app for users in the field, an administrator's portal for data/user management, and an interactive micro-forest map.",
    link: "https://www.willettelab.com/",
    image: ascotDemo,
    stack: "Stack: React, React Native, Firebase, MapLibre. Deployed on Firebase, Expo, and Vercel.",
  },
  {
    id: 'blip',
    category: "project",
    title: "blip: find your next car meet",
    year: 2025,
    status: "ongoing",
    desc: "blip targets carspotters who are accustomed to scouring countless social pages, forums, and communities looking for the next enthusiast get-together. use the map to find your next event, or create a profile and start organizing your own!",
    link: "https://github.com/nndpznn/blip",
    image: blipdemo2,
    stack: "Stack: React/TypeScript, Next.js, Supabase, Mapbox and HeroUI. Deployed on Vercel.",
  },
  {
    id: 'vidoc',
    category: "project",
    title: "viDoc: Video Planning and Brainstorming",
    year: 2024,
    status: "hiatus",
    desc: "viDoc is a web app putting amateur videographers first. It's designed to streamline the creative process for content creators, providing space to take notes, compose shotlists, and organize ideas visually on a graphic timeline.",
    link: "https://github.com/nndpznn/viDoc",
    image: vidocDemo1,
    stack: "Stack: React/TypeScript, Next.js, Supabase and MaterialUI. Deployed on Vercel.",
  },
  {
    id: 'spacenews',
    category: "project",
    title: "SpaceNews: Your Starside Informant",
    year: 2024,
    status: "shipped",
    desc: "SpaceNews aims to provide a smooth, weightless browsing experience with the latest updates on rocket launches, orbital events, and more. Accessing the Spaceflight News API, users can choose between articles and editorials on space affairs, or telemetry-filled reports directly from satellites like the ISS.",
    link: "https://github.com/nndpznn/SpaceNews",
    image: spaceNewsDemo,
    stack: "Stack: Swift and SwiftUI, Spaceflight News API.",
  },
  {
    id: 'ftm',
    category: "project",
    title: "FreeThrowMerchant",
    year: 2024,
    status: "shipped",
    desc: "FreeThrowMerchant is a Discord bot meant to provide easy access to NBA information, by accessing sports databases, interpreting its output, and presenting the information in a digestible format.",
    link: "https://github.com/nndpznn/FreeThrowMerchant",
    image: ftmdemo2,
    stack: "Stack: Discord.js, BALLDONTLIE API, NPM cron library. Deployed on Railway.",
  },
  {
    id: 'andmore',
    title: "And much more...",
    desc: "Find additional projects, ideas, and work on my Github, and see even more of me at any of the links below :) Please give me a shout if you'd like to chat about what I can offer.",
    link: "https://github.com/nndpznn",
    image: nolanCrouching,
    stack: "Stack: My laptop, a comfy chair, a pair of headphones and an iced flat white.",
  },
];

  const visible = projects.filter(FILTERS.find((f) => f.id === filter).matches);

  return (
    <div>
      <h1 className="font-bold">Experience & Projects</h1>

      <FilterBar label="Filter experience and projects" filters={FILTERS} value={filter} onChange={setFilter} />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        
        {visible.map((project) => (
          <ProjectCard 
            key={project.id}
            project={project} // Pass the entire project object as a prop
          />
        ))}

      </div>

    </div>
  );
}
