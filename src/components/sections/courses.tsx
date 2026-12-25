"use client";

import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { CourseCard } from "@/components/ui/course-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { courses } from "@/data/courses";
import { useT } from "@/i18n/dictionary";

export function Courses() {
  const t = useT();

  return (
    <section id="formations" className="relative px-4 py-24 sm:px-6 sm:py-32">
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-foreground/10 to-transparent"
      />
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="09"
          eyebrow={t.courses.eyebrow}
          title={t.courses.title}
          description={t.courses.description}
        />

        <RevealGroup className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => (
            <RevealItem key={course.slug} className="h-full">
              <CourseCard course={course} />
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
