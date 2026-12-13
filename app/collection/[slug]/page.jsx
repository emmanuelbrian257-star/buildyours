"use client";
import React, { useState } from "react";
import BlogHomePage from "@/app/components/blog/home";
import { useParam } from "@/app/components/blog/ParamContext";
import Loader from "@/app/components/client/Loader";
import { LoaderContext } from "@/providers/LoaderProvider";
import MainLayout from "../../components/client/ThemeProvider";

const BlogPage = () => {
  const [isLoading, setIsLoading] = useState(false);
  const { slug } = useParam();

  const start = () => {
    setIsLoading(true);
  };

  const stop = () => {
    setIsLoading(false);
  };
  return (
    <LoaderContext.Provider
      value={{
        isLoading,
        start,
        stop,
      }}
    >
      <MainLayout>
        <BlogHomePage blog={slug} />
        {isLoading && <Loader />}
      </MainLayout>
    </LoaderContext.Provider>
  );
};

export default BlogPage;
