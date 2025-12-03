"use client";
import { useState } from "react";

export default function List({
  items,
  title,
  description,
}: {
  items: { id: string; title: string; description: string; date: string }[];
  title: string;
  description: string;
}) {
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleExpand = () => {
    setIsExpanded(!isExpanded);
  };

  function ListItem({
    title,
    summary,
    date,
  }: {
    title: string;
    summary: string;
    date: string;
  }) {
    return (
      <div className="flex gap-4 bg-[#141a1f] px-4 py-3">
        <div className="flex size-7 items-center justify-center">
          <input
            type="checkbox"
            className="h-5 w-5 rounded border-[#3d4d5c] border-2 bg-transparent text-[#dce8f3] checked:bg-[#dce8f3] checked:border-[#dce8f3] checked:bg-[image:--checkbox-tick-svg] focus:ring-0 focus:ring-offset-0 focus:border-[#3d4d5c] focus:outline-none"
          />
        </div>
        <div className="flex flex-1 flex-col justify-center">
          <p className="text-white text-base font-medium leading-normal">
            {title || "none"}
          </p>
          <p className="text-[#9daebe] text-sm font-normal leading-normal">
            {summary || "none"}
          </p>
          <p className="text-[#9daebe] text-sm font-normal leading-normal">
            {date || "none"}
          </p>
        </div>
      </div>
    );
  }
  return (
    <>
      <div className="flex items-center gap-4 bg-[#141a1f] px-4 min-h-[72px] py-2 justify-between">
        <div className="flex items-center gap-4">
          <div
            className="text-white flex items-center justify-center rounded-lg bg-[#2b3640] shrink-0 size-12"
            data-icon="Newspaper"
            data-size="24px"
            data-weight="regular"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24px"
              height="24px"
              fill="currentColor"
              viewBox="0 0 256 256"
            >
              <path d="M88,112a8,8,0,0,1,8-8h80a8,8,0,0,1,0,16H96A8,8,0,0,1,88,112Zm8,40h80a8,8,0,0,0,0-16H96a8,8,0,0,0,0,16ZM232,64V184a24,24,0,0,1-24,24H32A24,24,0,0,1,8,184.11V88a8,8,0,0,1,16,0v96a8,8,0,0,0,16,0V64A16,16,0,0,1,56,48H216A16,16,0,0,1,232,64Zm-16,0H56V184a23.84,23.84,0,0,1-1.37,8H208a8,8,0,0,0,8-8Z"></path>
            </svg>
          </div>
          <div className="flex flex-col justify-center">
            <p className="text-white text-base font-medium leading-normal line-clamp-1">
              {title}
            </p>
            <p className="text-[#9daebe] text-sm font-normal leading-normal line-clamp-2">
              {description}
            </p>
          </div>
        </div>
        <div className="shrink-0">
          <button
            onClick={toggleExpand}
            className="flex size-7 items-center justify-center text-[#9daebe] hover:text-white transition-colors p-1 rounded hover:bg-[#2a3843]"
          >
            <span
              className={`material-symbols-outlined ${isExpanded ? "rotate-90" : ""}`}
            >
              arrow_forward
            </span>
          </button>
        </div>
      </div>
      {isExpanded && (
        <div className="animate-in fade-in duration-300">
          {items.map((item) => (
            <ListItem
              key={item.id}
              title={item.title}
              summary={item.description}
              date={item.date}
            />
          ))}
        </div>
      )}
    </>
  );
}
