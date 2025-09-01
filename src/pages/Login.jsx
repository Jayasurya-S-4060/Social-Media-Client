import React from "react";
import { assets } from "../assets/assets";
import { Star } from "lucide-react";

const Login = () => {
  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* background image */}
      <img src={assets.bgImage} alt="" className="absolute " />

      <div className="flex-1 flex flex-col items-start justify-between p-6 md:p-10 lg:pl-10">
        <img src={assets.logo} alt="" className="h-12 object-contain" />
        <div>
          <div className="flex items-center gap-3 mb-4 max-md:mt-10">
            <img src={assets.group_users} alt="" className="h-8 md:h-10" />
            <div>
              <div className="flex">
                {Array(5)
                  .fill()
                  .map((_, i) => (
                    <Star
                      key={i}
                      className="size-4 md:size-4.5 text-transparent fill-amber-500"
                    />
                  ))}
              </div>
              <p className="">Used by 12k+ developers</p>
            </div>
          </div>
          <hl
            className="text-3xl md:text-6x1 md:pb-2 font-bold bg-gradient-to-r
from-indigo-950 to-indigo-800 bg-clip-text text-transparent"
          >
            More than just friends truly connect
          </hl>
          <p
            className="text-x1 md:text-3x1 text-indigo-900 max-2-72
md:max-w-md"
          >
            connect with global community on pingup.
          </p>
        </div>
        <span className="md:h-10"></span>
      </div>
    </div>
  );
};

export default Login;
