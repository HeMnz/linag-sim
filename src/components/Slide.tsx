import React from 'react'

export default function Slide({ title, content }: { number?: string | number, title?: string, content?: React.ReactNode }) {
    return (
        <div className='space-y-8 p-8 text-lg'>
            <h1 className='font-bold text-4xl rounded-xl text-center z-30 capitalize bg-[#f7f7f7] p-4'>{title}</h1>
            <hr />
            {content}
        </div>
    )
}
