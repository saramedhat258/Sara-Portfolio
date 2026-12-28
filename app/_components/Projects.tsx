"use client";
import React from 'react'
import { BackgroundGradient } from './ui/background-gradient';
import { projects } from '../_data';
import Image from 'next/image';
import MagicButton from './ui/MagicButton';
import Link from 'next/link';

export function Projects() {
    return (
        <section className='py-12 sm:py-16' id='projects'>
            <h1 className='text-center sm:text-5xl text-3xl font-semibold tracking-tight'>
                A small selection of{" "}
                <span className='text-purple'>Recent Projects</span>
            </h1>
            {/* cards */}
            <div className='py-8 sm:py-10 grid grid-cols-1 md:grid-cols-2 auto-rows-auto md:auto-rows-fr gap-6 sm:gap-8 lg:gap-10'>
                {
                    projects.map(proj => (
                        <div key={proj.id} className='w-full h-full'>
                            <BackgroundGradient
                                containerClassName="h-full"
                                className="h-full flex flex-col rounded-[22px] p-5 sm:p-7 bg-white dark:bg-zinc-900"
                            >
                                <div className='relative w-full aspect-[4/3] md:aspect-[8/5] overflow-hidden rounded-2xl shrink-0'>
                                    <Image
                                        src={proj.img}
                                        alt={proj.title}
                                        width={800}
                                        height={500}
                                        className="w-full h-full object-cover rounded-2xl"
                                    />
                                </div>
                                <div className='pt-4 sm:pt-5 flex flex-col gap-2 md:flex-1'>
                                    <h2 className='sm:text-2xl lg:text-3xl text-xl font-semibold text-purple tracking-tight'>
                                        {proj.title}
                                    </h2>
                                    <p className='text-sm sm:text-base text-gray-400 leading-relaxed'>
                                        {proj.des}
                                    </p>
                                </div>
                                <div className='flex flex-wrap justify-between items-center gap-3 pt-4 sm:pt-5 mt-4 md:mt-auto'>
                                    <div className='flex items-center'>
                                        {proj?.iconLists.map((icon, index) => (
                                            <div key={index} style={{
                                                transform: `translateX(-${5 * index}px)`,
                                            }}
                                                className='rounded-full border border-white/[0.2] bg-[#161937] p-1.5 sm:p-2 flex items-center justify-center'>
                                                <Image
                                                    src={icon}
                                                    alt={`icon-${index}`}
                                                    width={24}
                                                    height={24}
                                                    className='sm:w-5 sm:h-5 w-4 h-4 object-contain'
                                                />
                                            </div>
                                        ))}
                                    </div>
                                    <div className='flex gap-2 ml-auto'>
                                        {proj.demo &&
                                            <Link href={proj.demo} target='_blank'>
                                                <MagicButton
                                                    text='Demo'
                                                    width='w-fit sm:text-base text-sm'
                                                />
                                            </Link>
                                        }
                                        {proj.github &&
                                            <Link href={proj.github} target='_blank'>
                                                <MagicButton
                                                    text='Code'
                                                    width='w-fit sm:text-base text-sm'
                                                />
                                            </Link>
                                        }
                                    </div>
                                </div>
                            </BackgroundGradient>
                        </div>
                    ))
                }
            </div>
        </section>
    )
}
