import { useState } from "react";
import { FaRegClock, FaUsers, FaFileAlt, FaAward } from "react-icons/fa";

const categoryConfig = {
  General: {
    icon: FaRegClock,
    bg: "bg-stone-100",
    text: "text-stone-600",
    badgeBg: "bg-stone-50",
    badgeText: "text-stone-700",
  },
  Holiday: {
    icon: FaRegClock,
    bg: "bg-blue-100",
    text: "text-blue-600",
    badgeBg: "bg-blue-50",
    badgeText: "text-blue-700",
  },
  Event: {
    icon: FaUsers,
    bg: "bg-purple-100",
    text: "text-purple-600",
    badgeBg: "bg-purple-50",
    badgeText: "text-purple-700",
  },
  Policy: {
    icon: FaFileAlt,
    bg: "bg-orange-100",
    text: "text-orange-600",
    badgeBg: "bg-orange-50",
    badgeText: "text-orange-700",
  },
  Award: {
    icon: FaAward,
    bg: "bg-green-100",
    text: "text-green-600",
    badgeBg: "bg-green-50",
    badgeText: "text-green-700",
  },
  Safety: {
    icon: FaRegClock,
    bg: "bg-red-100",
    text: "text-red-600",
    badgeBg: "bg-red-50",
    badgeText: "text-red-700",
  },
};

const NoticeBox = ({ title, category, date, content, mail }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const {
    icon: Icon,
    bg,
    text,
    badgeBg,
    badgeText,
  } = categoryConfig[category] || categoryConfig["Event"];

  return (
    <>
      {/* Notice Box */}
      <div className="w-full rounded-lg shadow p-6 flex flex-col gap-9">
        <div className="flex justify-between items-center">
          <div className={`p-2 shadow rounded-lg ${bg} ${text}`}>
            <Icon />
          </div>
          <div>
            <div
              className={`text-xs p-1 font-semibold rounded-xl ${badgeBg} ${badgeText}`}
            >
              {category}
            </div>
          </div>
        </div>

        <div className="font-medium">{title}</div>
        <div className="text-stone-600 text-sm">{date}</div>
        <div className="text-stone-600 text-sm">{content}</div>
        <div>
          <button
            className={`w-full border p-1 rounded-2xl ${text} border-${
              text.split("-")[1]
            }-300`}
            onClick={() => setIsModalOpen(true)}
          >
            View Details
          </button>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white flex flex-col rounded-lg p-6 w-[45%] h-[95%] shadow-lg relative">
            {/* Close Button */}
            <button
              className="absolute top-2 right-2 text-stone-500 font-bold"
              onClick={() => setIsModalOpen(false)}
            >
              ✕
            </button>

            {/* Header */}
            <div className="flex items-center gap-2 mb-4">
              <div className={`p-2 shadow rounded-lg ${bg} ${text}`}>
                <Icon />
              </div>
              <span
                className={`text-xs p-1 font-semibold rounded-xl ${badgeBg} ${badgeText}`}
              >
                {category}
              </span>
            </div>

            {/* Title */}
            <h2 className="text-lg font-semibold mb-2">{title}</h2>

            {/* Date */}
            <p className="text-stone-600 text-xs mb-4">{date}</p>

            {/* Content */}
            <div
              className={`p-4 rounded-lg border-l-2 ${text} mb-6 whitespace-pre-line overflow-y-auto max-h-77`}
            >
              {mail}
            </div>

            {/* Close Button */}
            <button
              className={`w-full border p-2 rounded-2xl ${text} border-${
                text.split("-")[1]
              }-300 hover:bg-opacity-20 transition`}
              onClick={() => setIsModalOpen(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default NoticeBox;
