"use client";
import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import ContactForm from "../ContactForm";
import { config } from "@/data/config";
import { SectionHeader } from "./section-header";
import SectionWrapper from "../ui/section-wrapper";

const ContactSection = () => {
  return (
    <SectionWrapper
      id="contact"
      className="min-h-fit md:min-h-screen max-w-7xl mx-auto py-16 md:py-20 px-4"
    >
      <SectionHeader
        id="contact"
        className="relative mb-10 md:mb-14"
        title={
          <>
            LET&apos;S WORK <br />
            TOGETHER
          </>
        }
      />
      <div className="grid grid-cols-1 md:grid-cols-2 relative z-10">
        <Card className="w-full max-w-2xl bg-card/90 md:bg-card/70 md:backdrop-blur-sm rounded-xl mt-4 md:mt-14">
          <CardHeader>
            <CardTitle className="text-2xl sm:text-4xl">Contact Form</CardTitle>
            <CardDescription className="break-words">
              Please contact me directly at{" "}
              <a
                target="_blank"
                rel="noopener noreferrer"
                href={`mailto:${config.email}`}
                className="text-foreground underline underline-offset-4 cursor-can-hover rounded-lg"
              >
                {config.email.replace(/@/g, "(at)")}
              </a>{" "}
              or drop your info here.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ContactForm />
          </CardContent>
        </Card>
      </div>
    </SectionWrapper>
  );
};

export default ContactSection;
