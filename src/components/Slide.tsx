import React from 'react'

export default function Slide({ title, content }: { number?: string | number, title?: string, content?: React.ReactNode }) {
    return (
        <div className='space-y-8 p-8 text-lg max-w-7xl mx-auto'>
            <h1 className='font-bold text-4xl rounded-xl text-center text-slate-600 z-30 capitalize bg-[#f7f7f7]'>{title}</h1>
            <hr className='border-2 border-sky-500 max-w-xl mx-auto' />
            {content}
        </div>
    )
}
