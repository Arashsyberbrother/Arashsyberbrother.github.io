"use client";
import { useDevToolsOpen } from "@/hooks/use-devtools-open";
import React, { useEffect } from "react";
import NyanCat from "./nyan-cat";

const EasterEggs = () => {
  const { isDevToolsOpen } = useDevToolsOpen();
  useEffect(() => {
    if (!isDevToolsOpen) return;
    if (typeof console !== "undefined") {
      console.clear();
      console.log(
        "%cReactor Core Telemetry Active ⚛️\n" +
          "You found the hidden engineering console!\n" +
          "Type %carash%c and hit Enter, or press %c'n'%c on the page.",
        "color: #38bdf8; font-size: 15px; font-weight: bold; background-color: #090d16; padding: 10px; border-radius: 10px;",
        "color: #34d399; font-size: 15px; font-weight: bold; background-color: #090d16; padding: 10px;",
        "color: #38bdf8; font-size: 15px; font-weight: bold; background-color: #090d16; padding: 10px;",
        "color: #c084fc; font-size: 15px; font-weight: bold; background-color: #090d16; padding: 10px;",
        "color: #38bdf8; font-size: 15px; font-weight: bold; background-color: #090d16; padding: 10px;"
      );

      ["arash", "Arash", "ARASH"].forEach((name) => {
        // @ts-ignore
        if (Object.hasOwn(window, name)) return;
        Object.defineProperty(window, name, {
          get() {
            console.log(
              "%c⚛️ k_eff = 1.000000 · Criticality Achieved!\n\n" +
                "Welcome to Arash Mohammadrezaei's (@Arashsyberbrother) Computational Nuclear Engineering & AI Showcase.",
              "color: #34d399; font-size: 16px; font-weight: bold; background-color: #090d16; padding: 12px; border-radius: 10px;"
            );
            return "https://github.com/Arashsyberbrother";
          },
        });
      });
    }
  }, [isDevToolsOpen]);

  return <NyanCat />;
};

export default EasterEggs;
