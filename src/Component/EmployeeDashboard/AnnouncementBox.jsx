import React from "react";
import { FaRegClock } from "react-icons/fa6";

const AnnouncementBox = () => {
  return (
    <div className="flex gap-2 rounded-lg bg-white mb-3 p-3 mr-1">
      <div className="rounded-lg text-blue-600 p-1">
        <FaRegClock />
      </div>
      <div className="flex flex-col">
        <div className="text-sm">MessageMesage Message Message</div>
        <div className="text-sm">14-09-2002</div>
      </div>
    </div>
  );
};

export default AnnouncementBox;
