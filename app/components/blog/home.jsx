"use client";

import React, {
  useState,
  useEffect,
  useMemo,
  useRef,
  useLayoutEffect,
  useContext,
} from "react";
import { groq } from "next-sanity";
import client, { urlFor } from "../../lib/sanity/client";

import gsap from "gsap";
import { useTheme } from "@mui/material";
import { createClient } from "../../../lib/client";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Draggable } from "gsap/Draggable";
import { InertiaPlugin } from "gsap/InertiaPlugin";
import { ClipLoader } from "react-spinners";
import useAppReady from "../../hooks/AppReady";
import { Button } from "@/components/ui/button";
import Header from "../../components/client/Header";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { emailSchema } from "@/app/lib/zod/validation";
import { numericBreakpoints } from "../../constants/breakpoints";
import { useLoader } from "../../hooks/LoadContext";
import { LoaderContext } from "@/providers/LoaderProvider";
import Slider from "../client/Slider";
import CommonForms from "../client/CommonForms";

gsap.registerPlugin(ScrollTrigger);
gsap.registerPlugin(Draggable);

const BookingCard = () => {
  const [date, setDate] = useState(new Date());

  return (
    <Card className="w-full max-w-sm py-3">
      <CardHeader>
        <CardTitle className="font-grotesk uppercase sm:text-2xl sxs:text-base">
          Get started Today!
        </CardTitle>
        <CardDescription className="font-bosch sm:text-2xl">
          Schedule a consultation
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form>
          <div className="flex flex-col gap-6">
            <div className="flex gap-2 items-center">
              <span className="sm:text-2xl font-grotesk sxs:text-base">
                Ksh. 1200
              </span>
              <span className="text-sm line-through text-black">Ksh: 1349</span>
            </div>
            <div className="grid gap-2"></div>
          </div>
        </form>
      </CardContent>
      <CardFooter className="flex-col gap-2">
        <Button type="submit" className="cardButton">
          Book now
        </Button>
      </CardFooter>
    </Card>
  );
};

// We filter the array items inside the projection using the passed $currentSlug
// 1. Find the parent document containing the array
// 2. Reach into the 'card' array and extract ONLY the object matching the slug

const blogDetailsQuery = groq`*[_type == "blogcard"][0].card[blog->BlogTitle == $blogUrl || blog->slug.current match $blogUrl]{
  ...,
  "blog": blog->
}`;

const BlogHomePage = ({ blog }) => {
  const [activeProducts, setActiveProducts] = useState([]);
  const theme = useTheme();
  const container = useRef();
  const ready = useAppReady();
  const readMore = useRef("");
  const [open, setOpen] = useState(false);
  const imageContainer = useRef();
  const supabase = createClient();
  const [blogDetails, setBlogDetails] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const loader = useLoader();
  const { isLoading } = useContext(LoaderContext);

  const handleOpen = () => {
    setOpen(!open);
  };
  /* const ready=useAppReady() */
  const fetchBlogDetails = async () => {
    try {
      const result = await client.fetch(blogDetailsQuery, {
        blogUrl: decodeURIComponent(blog),
      });
      setBlogDetails(result);
    } catch (error) {
      console.error(error, "Error occured");
    }
  };

  useEffect(() => {
    fetchBlogDetails();

    async function fetchAccessories() {
      const { data: products, error } = await supabase
        .from("products")
        .select("id, name, selling_price, image_path")
        .order("created_at", { ascending: false });

      setActiveProducts(products);

      console.log(products, "products");
    }
    fetchAccessories();
  }, []);

  const blogDetailsLength = blogDetails?.length;

  useLayoutEffect(() => {
    console.log(blogDetailsLength, ready, "blogDetailsLength");
    if (!blogDetailsLength || !ready) return;

    const containerChildren = imageContainer.current.children;
    const ctx = gsap.context(() => {
      gsap.set(containerChildren, {
        xPercent: (index) => index * 100,
      });

      /* Draggable.create(imageContainer.current,{
      type:'x',
      edgeResistance:'0.0005',
      
    }) */

      ScrollTrigger.create({
        trigger: container.current,
        start: "top top",
        end: window.innerHeight * Array.from(containerChildren).length,
        pin: true,
        //markers:false
      });

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: imageContainer.current,
          start: "top 20%",
          // Adjust the end multiplier based on how long you want the total scroll to last
          end: () => `+=${containerChildren.length * 700}`,
          scrub: 1,
          markers: false,
        },
      });

      timeline.to(containerChildren, {
        xPercent: 0,
        ease: "linear",
        stagger: {
          each: 0.8,
          ease: "Power.out",
        }, // This creates the spacing/delay between each element's start
      });
    });

    return () => ctx.revert();
  }, [blogDetailsLength, ready]);

  if (isLoading) {
    return (
      <div className="flex h-screen max-h-screen items-center justify-center">
        {/* <h1 className="font-bosch uppercase tracking-wide font-semibold">Loading</h1> */}
        <ClipLoader color="#fff" size={30} loading={isLoading} />
      </div>
    );
  }

  return (
    <section className="bg-black overflow-hidden  h-full" ref={container}>
      <Header
        cartOpen={cartOpen}
        setCartOpen={setCartOpen}
        open={open}
        setOpen={setOpen}
      />
      <div ref={imageContainer} className="relative w-screen h-screen">
        {blogDetails?.map((blog) => {
          readMore.current = blog.mainDescription;
          return (
            <div className="w-full flex [&>*]:flex-1 h-full absolute top-0 ">
              <div
                style={{
                  backgroundImage: `url(${urlFor(blog.backgroundImage.asset._ref).url()})`,
                }}
                className="w-full sxs:h-[350px] sm:h-full bg-cover bg-center bg-no-repeat"
              />
              {activeProducts?.length > 0 &&
                activeProducts?.map((item) => (
                  <div>
                    <img src={item?.image_path} className="object-cover" />
                  </div>
                ))}
            </div>
          );
        })}
      </div>
      <div className="bg-white text-black flex sm:flex-row sxs:flex-col justify-between sm:px-16 sxs:px-2">
        <div className="mb-4 py-4 sm:max-w-xl">
          <h1 className="sm:text-5xl font-grotesk sxs:text-lg uppercase tracking-wide">
            book your design consultation
          </h1>
          <p className="px-2 font-bosch sm:text-lg">
            Bring clarity and creativity to your next project with professional
            interior design and visualization services. We help you make
            confident decisions by providing realistic previews that turn
            imagination into reality. Whether you're redesigning a single room
            or planning an entire hom, we're here to help you create spaces that
            are both beautiful and functional.
          </p>
          <div>
            <span className="upper">or</span>
            <CommonForms
              emailSchema={emailSchema}
              defaultValues={{ email: "", message: "" }}
              formElement="email"
            />
          </div>
        </div>
        <aside className="sxs:self-start sm:self-end">
          {/* <BookingCard /> */}
        </aside>
      </div>
    </section>
  );
};

export default BlogHomePage;
