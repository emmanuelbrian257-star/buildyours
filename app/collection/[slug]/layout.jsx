import React from "react";
import StoreProvider from "@/providers/StoreProvider";
import { ParamProvider } from "../../components/blog/ParamContext";

const BlogsPage = async ({ children, params }) => {
  const { slug } = await params;
  return (
    <StoreProvider>
      <ParamProvider slug={slug}>
        <main>{children}</main>
      </ParamProvider>
    </StoreProvider>
  );
};

export default BlogsPage;
