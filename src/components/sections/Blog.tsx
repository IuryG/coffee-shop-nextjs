"use client";

import { motion } from "motion/react";
import { Section, Container } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { ZoomImage } from "@/components/ui/ZoomImage";
import { STAGGER } from "@/lib/motion";
import { blog } from "@/lib/content";

export function Blog() {
  return (
    <Section id="blog">
      <Container className="flex flex-col items-center gap-12">
        <SectionHeading lines={blog.heading} />

        <ul className="grid w-full grid-cols-1 gap-6 tb:grid-cols-3">
          {blog.posts.map((post, index) => (
            <li key={post.title} className="h-full">
              <Reveal y={24} delay={index * STAGGER.card} className="h-full">
                <motion.a
                  href={post.href}
                  className="flex h-full flex-col gap-6 rounded-2xl bg-sand p-2 pb-8"
                  initial="rest"
                  animate="rest"
                  whileHover="hover"
                >
                  <ZoomImage
                    src={post.image}
                    alt={post.title}
                    width={790}
                    height={640}
                    sizes="(max-width: 810px) 92vw, 395px"
                    className="aspect-[395/320] rounded-2xl"
                    imageClassName="object-cover"
                  />

                  <div className="flex flex-col gap-3 px-4">
                    <div className="flex items-center gap-4 font-heading text-base leading-[1.4]">
                      <span className="text-brown">{post.category}</span>
                      <span aria-hidden="true" className="h-3 w-px bg-brown/20" />
                      <time className="text-brown/70">{post.date}</time>
                    </div>
                    <h3 className="font-heading text-xl leading-[1.3] text-brown lg:text-2xl dt:text-[1.75rem]">
                      {post.title}
                    </h3>
                  </div>
                </motion.a>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
