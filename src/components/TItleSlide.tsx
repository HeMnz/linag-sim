import React, { type ReactNode } from "react";

export default function TitleSlide({
  number,
  title,
  description,  invert,

}: {
  number?: string | number;
  title?: string;
  description?: string | ReactNode;
  invert?:boolean
}) {
  return (
    <div className={`grid place-content-center text-7xl font-bold capitalize ${invert?"bg-slate-50 text-slate-800":"bg-slate-950 text-white"}`}>
      <div className="space-y-4  max-w-7xl mx-auto">
        <h1 className="opacity-50 font-mono">{number}</h1>
        <h1>{title}</h1>
        <hr className='border-2 border-sky-500 w-40'/>
        <div className="text-4xl font-thin opacity-70">{description}</div>
      </div>
    </div>
  );
}
