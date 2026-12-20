"use client";

import React from "react";
import { Button } from "../ui/button";
import { SiGithub } from "react-icons/si";
import { Mail, FolderGit2 } from "lucide-react";
import { config } from "@/data/config";
import Link from "next/link";

const BUTTONS = [
  {
    name: "GitHub Profile",
    href: config.social.github,
    icon: <SiGithub size={20} />,
  },
  {
    name: "Repositories",
    href: `${config.social.github}?tab=repositories`,
    icon: <FolderGit2 size={20} />,
  },
  {
    name: "Email",
    href: `mailto:${config.email}`,
    icon: <Mail size={20} />,
  },
];

const SocialMediaButtons = () => {
  return (
    <div className="z-10 flex items-center gap-1">
      {BUTTONS.map((button) => (
        <Link
          href={button.href}
          key={button.name}
          target={button.href.startsWith("http") ? "_blank" : undefined}
          rel={
            button.href.startsWith("http") ? "noopener noreferrer" : undefined
          }
          aria-label={button.name}
        >
          <Button variant={"ghost"} size="icon" aria-label={button.name}>
            {button.icon}
          </Button>
        </Link>
      ))}
    </div>
  );
};

export default SocialMediaButtons;
