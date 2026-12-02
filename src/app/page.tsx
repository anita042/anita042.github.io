import BlurFade from "@/components/magicui/blur-fade";
import BlurFadeText from "@/components/magicui/blur-fade-text";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { resume } from "@/data/resume";
import Markdown from "react-markdown";
import ContactSection from "@/components/section/contact-section";
import WorkSection from "@/components/section/work-section";
import EntryLogo from "@/components/entry-logo";
import { ArrowUpRight, MapPin } from "lucide-react";
import { withBasePath } from "@/lib/basePath";
import { getIcon } from "@/lib/icons-map";

const BLUR_FADE_DELAY = 0.04;

/** Wraps a row in an external link when it has an href, else a plain div. */
function RowLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  const className = "flex items-center gap-x-3 justify-between group";
  if (!href) return <div className={className}>{children}</div>;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {children}
    </a>
  );
}

function LinkArrow({ href }: { href: string }) {
  if (!href) return null;
  return (
    <ArrowUpRight
      className="h-3.5 w-3.5 text-muted-foreground opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200"
      aria-hidden
    />
  );
}

export default function Page() {
  const firstName = resume.personal.name.split(" ")[0];

  return (
    <main className="min-h-dvh flex flex-col gap-14 relative">
      <section id="hero">
        <div className="mx-auto w-full max-w-2xl space-y-8">
          <div className="gap-2 gap-y-6 flex flex-col md:flex-row justify-between">
            <div className="gap-2 flex flex-col order-2 md:order-1">
              <BlurFadeText
                delay={BLUR_FADE_DELAY}
                className="text-3xl font-semibold tracking-tighter sm:text-4xl lg:text-5xl"
                yOffset={8}
                text={`Namaste, I'm ${firstName}`}
              />
              <BlurFade delay={BLUR_FADE_DELAY * 2}>
                <p
                  lang="hi"
                  className="text-lg font-medium text-muted-foreground"
                >
                  {resume.personal.nameHindi}
                </p>
              </BlurFade>
              <BlurFadeText
                className="text-muted-foreground max-w-[600px] md:text-lg lg:text-xl"
                delay={BLUR_FADE_DELAY * 2}
                text={resume.personal.description}
              />
              <BlurFade delay={BLUR_FADE_DELAY * 3}>
                <a
                  href={resume.personal.locationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  <MapPin className="size-3.5" aria-hidden />
                  {resume.personal.location}
                </a>
              </BlurFade>
            </div>
            <BlurFade delay={BLUR_FADE_DELAY} className="order-1 md:order-2">
              <Avatar className="size-24 md:size-32 border rounded-full shadow-lg ring-4 ring-muted">
                <AvatarImage
                  alt={resume.personal.name}
                  src={withBasePath(resume.personal.avatar)}
                />
                <AvatarFallback>{resume.personal.initials}</AvatarFallback>
              </Avatar>
            </BlurFade>
          </div>
        </div>
      </section>

      <section id="about">
        <div className="flex min-h-0 flex-col gap-y-4">
          <BlurFade delay={BLUR_FADE_DELAY * 3}>
            <h2 className="text-xl font-bold">About</h2>
          </BlurFade>
          <BlurFade delay={BLUR_FADE_DELAY * 4}>
            <div className="prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert">
              <Markdown>{resume.personal.summary}</Markdown>
            </div>
          </BlurFade>
        </div>
      </section>

      <section id="work" className="scroll-mt-12">
        <div className="flex min-h-0 flex-col gap-y-6">
          <BlurFade delay={BLUR_FADE_DELAY * 5}>
            <h2 className="text-xl font-bold">Teaching Experience</h2>
          </BlurFade>
          <BlurFade delay={BLUR_FADE_DELAY * 6}>
            <WorkSection />
          </BlurFade>
        </div>
      </section>

      <section id="education" className="scroll-mt-12">
        <div className="flex min-h-0 flex-col gap-y-6">
          <BlurFade delay={BLUR_FADE_DELAY * 7}>
            <h2 className="text-xl font-bold">Education</h2>
          </BlurFade>
          <div className="flex flex-col gap-8">
            {resume.education.map((education, index) => (
              <BlurFade
                key={education.school}
                delay={BLUR_FADE_DELAY * 8 + index * 0.05}
              >
                <RowLink href={education.href}>
                  <div className="flex items-center gap-x-3 flex-1 min-w-0">
                    <EntryLogo
                      src={education.logoUrl}
                      icon={education.icon}
                      alt={education.school}
                    />
                    <div className="flex-1 min-w-0 flex flex-col gap-0.5">
                      <div className="font-semibold leading-snug flex items-center gap-2">
                        {education.school}
                        <LinkArrow href={education.href} />
                      </div>
                      <div className="font-sans text-sm text-muted-foreground">
                        {education.degree}
                      </div>
                    </div>
                  </div>
                  <div className="text-xs tabular-nums text-muted-foreground text-right flex-none">
                    {education.start
                      ? `${education.start} - ${education.end}`
                      : education.end}
                  </div>
                </RowLink>
              </BlurFade>
            ))}
          </div>
        </div>
      </section>

      <section id="certifications">
        <div className="flex min-h-0 flex-col gap-y-6">
          <BlurFade delay={BLUR_FADE_DELAY * 9}>
            <h2 className="text-xl font-bold">Certifications</h2>
          </BlurFade>
          <div className="flex flex-col gap-8">
            {resume.certifications.map((cert, index) => (
              <BlurFade
                key={cert.title}
                delay={BLUR_FADE_DELAY * 10 + index * 0.05}
              >
                <div className="flex items-start gap-x-3">
                  <EntryLogo
                    src={cert.logoUrl}
                    icon={cert.icon}
                    alt={cert.issuer}
                  />
                  <div className="flex-1 min-w-0 flex flex-col gap-0.5">
                    <div className="flex items-start justify-between gap-x-3">
                      <div className="font-semibold leading-snug">
                        {cert.title}
                      </div>
                      <div className="text-xs tabular-nums text-muted-foreground flex-none pt-0.5">
                        {cert.date}
                      </div>
                    </div>
                    <div className="font-sans text-sm text-muted-foreground">
                      {cert.issuer}
                    </div>
                    <p className="font-sans text-xs sm:text-sm text-muted-foreground mt-1">
                      {cert.description}
                    </p>
                  </div>
                </div>
              </BlurFade>
            ))}
          </div>
        </div>
      </section>

      <section id="skills">
        <div className="flex min-h-0 flex-col gap-y-4">
          <BlurFade delay={BLUR_FADE_DELAY * 11}>
            <h2 className="text-xl font-bold">Skills</h2>
          </BlurFade>
          <div className="flex flex-wrap gap-2">
            {resume.skills.map((skill, id) => (
              <BlurFade
                key={skill.name}
                delay={BLUR_FADE_DELAY * 12 + id * 0.05}
              >
                <div className="border bg-background border-border ring-2 ring-border/20 rounded-xl h-8 w-fit px-4 flex items-center gap-2">
                  {getIcon(skill.icon, "size-4 text-muted-foreground")}
                  <span className="text-foreground text-sm font-medium">
                    {skill.name}
                  </span>
                </div>
              </BlurFade>
            ))}
          </div>
          <BlurFade delay={BLUR_FADE_DELAY * 13}>
            <p className="text-sm text-muted-foreground">
              Languages: {resume.languages.join(", ")}
            </p>
          </BlurFade>
        </div>
      </section>

      <section id="contact">
        <BlurFade delay={BLUR_FADE_DELAY * 14}>
          <ContactSection />
        </BlurFade>
      </section>
    </main>
  );
}
