"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowLeft, Mail, Printer } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { config } from "@/data/config";
import { EXPERIENCE } from "@/data/constants";

export default function ResumeView() {
  return (
    <div className="flex min-h-screen flex-col font-sans pb-20">
      <div className="mx-auto w-full max-w-4xl px-4 pt-24">
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-6 flex items-center justify-between gap-4 print:hidden"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to portfolio
          </Link>
          <Button
            type="button"
            onClick={() => window.print()}
            className="gap-2"
          >
            <Printer className="h-4 w-4" />
            Print / Save PDF
          </Button>
        </motion.div>

        <Card className="border-border/80 bg-card/80 backdrop-blur-sm shadow-xl">
          <CardHeader className="border-b border-border/60 pb-6">
            <CardTitle className="font-display text-3xl md:text-4xl">
              {config.author}
            </CardTitle>
            <p className="text-base text-muted-foreground mt-1">
              {config.tagline}
            </p>
            <div className="flex flex-wrap gap-4 pt-3 text-sm font-mono text-muted-foreground">
              <a
                href={`mailto:${config.email}`}
                className="inline-flex items-center gap-1.5 hover:text-foreground"
              >
                <Mail className="size-4" />
                {config.email}
              </a>
              <a
                href={config.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-foreground"
              >
                <SiGithub className="size-4" />
                github.com/{config.githubUsername}
              </a>
            </div>
          </CardHeader>

          <CardContent className="space-y-8 pt-6">
            <section>
              <h2 className="font-display text-lg font-bold mb-2">Profile</h2>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                Undergraduate researcher in nuclear engineering building
                research-oriented Python tools for reactor physics, numerical
                analysis, and scientific machine learning. Projects emphasize
                transparent methods, reproducible experiments, and verification
                against exact analytical or finite-difference benchmarks.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-lg font-bold">
                Research &amp; Engineering Experience
              </h2>
              {EXPERIENCE.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-border/60 p-4 space-y-2"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <h3 className="font-bold text-base">{item.title}</h3>
                    <span className="font-mono text-xs text-muted-foreground">
                      {item.periods.map((p) => `${p.start} – ${p.end}`).join(", ")}
                    </span>
                  </div>
                  <p className="text-xs font-mono text-muted-foreground">
                    {item.company}
                  </p>
                  <ul className="list-disc ml-5 space-y-1.5 text-sm text-muted-foreground">
                    {item.description.map((line, i) => (
                      <li key={i}>{line}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>

            <section>
              <h2 className="font-display text-lg font-bold mb-3">
                Core Technical Stack
              </h2>
              <div className="flex flex-wrap gap-2">
                {[
                  "Python",
                  "NumPy",
                  "SciPy",
                  "PyTorch (PINNs)",
                  "Matplotlib",
                  "pytest",
                  "OpenCV",
                  "YOLO11",
                  "C++",
                  "TypeScript",
                  "Next.js",
                  "Three.js",
                  "LaTeX",
                  "Git & Linux",
                ].map((tech) => (
                  <Badge key={tech} variant="secondary" className="font-mono text-xs">
                    {tech}
                  </Badge>
                ))}
              </div>
            </section>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
