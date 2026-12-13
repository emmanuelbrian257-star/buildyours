import React, { ReactNode } from "react";

const layout = async ({ children }) => {
  return (
    <main className="h-screen w-screen">
      <div className="flex [&>*]:flex-1 xs:flex-col lg:flex-row h-full">
        <div className="h-full bg-hero bg-cover bg-no-repeat bg-center" />
        <div className="bg-white gradient xs:px-2 sm:px-4 xs:py-6">
          {children}
        </div>
      </div>
    </main>
  );
};

export default layout;
