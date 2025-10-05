import React from "react";
import Button from "../ui/Button";

function Hero() {
  return (
    <section className="py-48 w-full flex flex-col justify-center items-center text-center gap-8 font-bdogrotesk-vf text-gray-800 px-4 sm:px-8 md:px-16 lg:px-24 bg-gray-50">
      <span className="text-lg px-6 py-2 rounded-full bg-gray-200">
        Personal Growth
      </span>
      <h1 className="text-5xl md:text-7xl lg:text-9xl font-bold max-w-5xl w-full">
        Feel more human every day
      </h1>
      <Button
        className="text-lg px-10 py-5 !rounded-full !text-[#415326]"
        onClick={() => console.log("Request demo button clicked in Hero")}
      >
        Request demo
      </Button>
    </section>
  );
}

export default Hero;
