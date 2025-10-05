import React from "react";

const CTAButton = () => (
  <div className="fixed bottom-10 left-1/2 -translate-x-1/2">
    <button
      className="bg-[#d2f0a3] border border-gray-300 py-4 px-8 rounded-full text-gray-800 text-lg font-bold text-center font-bdogrotesk-vf transition-all hover:bg-[#B6DB7D] hover:scale-105"
      onClick={() => console.log("CTA Button Clicked")}
    >
      Get 50% OFF
    </button>
  </div>
);

export default CTAButton;