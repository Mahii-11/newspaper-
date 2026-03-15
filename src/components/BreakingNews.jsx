import React from "react";
import { mockBreakingNews } from "../data/mockData";

export function BreakingNews() {
  return (
    <div className="bg-primary text-primary-foreground flex items-center h-10 overflow-hidden relative text-sm hover-pause">
      <div className="bg-primary z-10 px-4 h-full flex items-center font-bold tracking-wider whitespace-nowrap border-r border-red-700 shadow-[2px_0_10px_rgba(0,0,0,0.2)]">
        BREAKING NEWS
      </div>
      <div className="flex-1 overflow-hidden relative h-full flex items-center">
        <div className="animate-marquee whitespace-nowrap flex items-center font-medium">
          {mockBreakingNews.map((news, index) => (
            <React.Fragment key={index}>
              <span className="mx-6 hover:underline cursor-pointer">{news}</span>
              {index < mockBreakingNews.length - 1 && (
                <span className="w-1.5 h-1.5 bg-primary-foreground/50 rounded-full inline-block"></span>
              )}
            </React.Fragment>
          ))}

          {/* Duplicate for seamless loop */}
          <span className="w-1.5 h-1.5 bg-primary-foreground/50 rounded-full inline-block mx-6"></span>

          {mockBreakingNews.map((news, index) => (
            <React.Fragment key={`dup-${index}`}>
              <span className="mx-6 hover:underline cursor-pointer">{news}</span>
              {index < mockBreakingNews.length - 1 && (
                <span className="w-1.5 h-1.5 bg-primary-foreground/50 rounded-full inline-block"></span>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}