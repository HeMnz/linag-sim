import React from "react";

export default function TitleSlide({
  number,
  title,
  description,
}: {
  number?: string | number;
  title?: string;
  description?: string;
}) {
  return (
    <div className="grid place-content-center text-7xl font-bold capitalize bg-slate-950 text-white">
      <div className="space-y-4  max-w-7xl mx-auto">
        <h1 className="opacity-50 font-mono">{number}</h1>
        <h1>{title}</h1>
        <h1 className="text-4xl font-thin opacity-70">{description}</h1>
      </div>
    </div>
  );
}
