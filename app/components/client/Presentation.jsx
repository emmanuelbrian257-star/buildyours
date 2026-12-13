import { Button } from "@/components/ui/button";
import React, { useEffect, useLayoutEffect, useRef, useState } from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { groq } from "next-sanity";
import { BookOpen } from "lucide-react";
import client, { urlFor } from "@/app/lib/sanity/client";
const fetchHomeDetailsQuery = groq`*[_type=='home']`;

gsap.registerPlugin(ScrollTrigger);

const Presentation = () => {
  const container = useRef();
  const imageContainer = useRef([]);
  const cardContainer = useRef([]);
  const refImages = useRef();
  const headingTitle = useRef();
  const [details, setDetails] = useState([]);

  const fetchHomeDetails = async () => {
    const result = await client.fetch(fetchHomeDetailsQuery);
    console.log(result, "fetchHome");
    if (result) {
      setDetails(result);
    }
  };

  useEffect(() => {
    fetchHomeDetails();
  }, []);

  useLayoutEffect(() => {
    if (!details) return;

    const ctx = gsap.context(() => {
      const imageContainerWidth =
        imageContainer?.current?.lastChild?.getBoundingClientRect().width;

      const timeline = gsap.timeline({ repeat: -1 });

      // Ensure all sections except the first one start hidden

      imageContainer.current.forEach((section, index) => {
        let sections = gsap.utils.toArray(section.querySelectorAll("section"));
        gsap.set(sections, { opacity: (index) => (index === 0 ? 1 : 0) });

        sections?.forEach((section, index) => {
          console.log(section, "sectionsContainer");
          const nextSection = sections[(index + 1) % sections.length];

          timeline.to({}, { duration: 2 });

          timeline.to(section, {
            opacity: 0,
            duration: 0.8,
            ease: "power2.inOut",
          });

          timeline.to(
            nextSection,
            {
              opacity: 1,
              duration: 0.8,
              ease: "power2.inOut",
            },
            "<"
          );
        });
      });

      cardContainer.current.forEach((card) => {
        ScrollTrigger.create({
          trigger: card,
          start: "top top",
          end: "+=300",
          pin: true,
        });
      });
    });
    return () => ctx.revert();
  }, [details]);
  return (
    <div ref={container}>
      <div className="">
        {details?.length > 0 &&
          details?.map((items, index) => (
            <section
              ref={(el) => (cardContainer.current[index] = el)}
              className="lg:flex w-screen h-screen   "
            >
              <div className="flex-1 sxs:h-1/2 lg:h-full overflow-y-auto overflow-x-hidden px-10 flex flex-col  items-center">
                <div className="space-y-10">
                  <h1 ref={headingTitle} className="title_text bg-blue-100 p-3">
                    {items?.title}
                  </h1>
                  <h2 className="heading-small font-semibold p-6">
                    {items?.desc}
                  </h2>
                </div>
                <div className="space-y-10">
                  <h2 className="heading-small">{items?.heading}</h2>
                  <h2 className="heading-small">
                    {items?.heading_description}
                  </h2>
                  <h2 className="heading-small">{items?.heading_footer}</h2>
                </div>
                <Button className="heading-small bg-blue-200 my-10 self-start hover:bg-blue-300 duration-500 transition-all px-10 py-5">
                  <span className="mx-4">
                    <BookOpen className="w-4 h-4" />{" "}
                  </span>
                  Read More
                </Button>
              </div>
              <div
                ref={(el) => (imageContainer.current[index] = el)}
                className="relative flex-1 lg:h-full sxs:h-1/2"
              >
                {items?.image?.map((img) => (
                  <section
                    style={{
                      backgroundImage: `url(${urlFor(img.asset._ref).url()})`,
                    }}
                    className={`bg-cover  opacity-0 sxs:h-[300px] sm:h-full z-[99] brightness-50 bg-no-repeat bg-center  absolute left-0 right-0`}
                  />
                ))}
              </div>
            </section>
          ))}
      </div>
    </div>
  );
};

export default Presentation;
