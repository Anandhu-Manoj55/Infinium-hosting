import Image from "next/image";
import React from "react";

const Nav = () => {
  return (
    <div className="w-full bg-[#142042] h-30 flex items-center justify-start z-10">
      <Image
        src="/logo/logoone.png"
        alt="logo"
        className="h-"
        width={180}
        height={190}
      />
    </div>
  );
};

export default Nav;
