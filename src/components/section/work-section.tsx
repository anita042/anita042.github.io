"use client";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { resume } from "@/data/resume";
import { ChevronDown } from "lucide-react";
import EntryLogo from "@/components/entry-logo";

export default function WorkSection() {
  return (
    <Accordion
      type="multiple"
      defaultValue={resume.work.map((work) => work.company)}
      className="w-full grid gap-6"
    >
      {resume.work.map((work) => (
        <AccordionItem
          key={work.company}
          value={work.company}
          className="w-full border-b-0 grid gap-2"
        >
          <AccordionTrigger className="hover:no-underline p-0 cursor-pointer transition-colors rounded-none group [&>svg]:hidden">
            <div className="flex items-center gap-x-3 justify-between w-full text-left">
              <div className="flex items-center gap-x-3 flex-1 min-w-0">
                <EntryLogo src={work.logoUrl} icon={work.icon} alt={work.company} />
                <div className="flex-1 min-w-0 gap-0.5 flex flex-col">
                  <div className="font-semibold leading-none">
                    {work.company}
                  </div>
                  <div className="font-sans text-sm text-muted-foreground">
                    {work.title}
                  </div>
                  <div className="font-sans text-xs text-muted-foreground/80">
                    {work.location}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1 text-xs tabular-nums text-muted-foreground text-right flex-none">
                <span>
                  {work.start} - {work.end ?? "Present"}
                </span>
                <ChevronDown className="h-3.5 w-3.5 shrink-0 text-muted-foreground stroke-2 -rotate-90 group-data-[state=open]:rotate-0 group-data-[state=open]:translate-y-px" />
              </div>
            </div>
          </AccordionTrigger>
          <AccordionContent className="p-0 ml-11 md:ml-13 text-xs sm:text-sm text-muted-foreground whitespace-pre-line">
            {work.badges.length > 0 && (
              <div className="flex flex-wrap gap-1 mb-2">
                {work.badges.map((badge) => (
                  <span
                    key={badge}
                    className="rounded-md border px-1.5 py-0.5 text-[11px] font-medium text-foreground"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            )}
            {work.description}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

