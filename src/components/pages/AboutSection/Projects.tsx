'use client'
import Image from 'next/image'
import React, { FC, useState } from 'react'
import projectData from '../../../../public/data/project.json'
import { ArrowUpRight } from '@phosphor-icons/react'
import Link from 'next/link'

const INITIAL_COUNT = 6

const typeStyles: Record<string, string> = {
    Personal: 'bg-mediumTealGreen/15 text-mediumTealGreen border-mediumTealGreen/40',
    Company: 'bg-sky-400/15 text-sky-300 border-sky-400/40',
    Client: 'bg-amber-400/15 text-amber-300 border-amber-400/40',
}

const formatDate = (value?: string) => {
    if (!value) return ''
    return new Date(value).toLocaleDateString('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' })
}

export const Projects: FC = () => {
    const [activeType, setActiveType] = useState('All')
    const [showAll, setShowAll] = useState(false)

    // Latest project first
    const sortedProjects = [...projectData.projects].sort(
        (a: any, b: any) => new Date(b.createdAt ?? 0).getTime() - new Date(a.createdAt ?? 0).getTime()
    )

    const types = ['All', ...Array.from(new Set(sortedProjects.map((p: any) => p.type).filter(Boolean)))] as string[]
    const filteredProjects = activeType === 'All' ? sortedProjects : sortedProjects.filter((p: any) => p.type === activeType)
    const visibleProjects = showAll ? filteredProjects : filteredProjects.slice(0, INITIAL_COUNT)

    return (
        <section id={'projects'} className='px-0 py-12 sm:py-14'>
            <div className='container'>
                {/* Section heading */}
                <div className='pb-8 sm:pb-10 lg:pb-12'>
                    <div data-aos="zoom-in" className='w-full max-w-[900px]'>
                        <div className='flex items-center gap-3'>
                            <div className='h-10 w-1 shrink-0 bg-mediumTealGreen sm:h-14 lg:h-16'></div>
                            <h1 className='ml-1 text-3xl font-semibold leading-tight text-white sm:text-5xl lg:text-[56px]'>My Projects</h1>
                        </div>
                        <p className='mt-3 text-base leading-relaxed text-white250 sm:text-lg'>
                            From my first Todo app to company work and my own AI products: every project here is a step in my journey as a developer. Newest first.
                        </p>
                    </div>
                </div>

                {/* Filter tabs */}
                {types.length > 2 && (
                    <div className='mb-8 flex flex-wrap gap-2'>
                        {types.map((type) => (
                            <button
                                key={type}
                                onClick={() => { setActiveType(type); setShowAll(false) }}
                                className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                                    activeType === type
                                        ? 'border-mediumTealGreen bg-mediumTealGreen text-slate-900'
                                        : 'border-white/20 text-white/70 hover:border-mediumTealGreen/60 hover:text-white'
                                }`}
                            >
                                {type}
                            </button>
                        ))}
                    </div>
                )}

                {/* Cards: 1 per row on mobile, 2 on tablet, 3 on desktop */}
                <div className='grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3 xl:gap-8'>
                    {visibleProjects.map((project: any) => {
                        const techStack = [
                            project.Requirements?.frontend?.technology,
                            project.Requirements?.backend?.technology,
                            project.Requirements?.database?.technology,
                        ].filter(Boolean)

                        const inProgress = project.status === 'In Progress'
                        const detailsHref = { pathname: '/projectDetails', query: { id: project.id } }

                        return (
                            <article
                                key={project.id}
                                className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border bg-slate-800/60 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_40px_-12px_rgba(45,212,191,0.35)] ${
                                    inProgress ? 'border-mediumTealGreen/60' : 'border-white/10 hover:border-mediumTealGreen/60'
                                }`}
                            >
                                {/* Image area with badges on top */}
                                <div className='relative aspect-[16/10] w-full overflow-hidden'>
                                    {project.screenshot ? (
                                        <Image
                                            src={project.screenshot}
                                            alt={project.name}
                                            width={720}
                                            height={450}
                                            className='h-full w-full object-cover transition-transform duration-500 group-hover:scale-105'
                                        />
                                    ) : (
                                        <div className='flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-700 via-slate-800 to-mediumTealGreen/30'>
                                            <div className='flex h-16 w-16 items-center justify-center rounded-2xl border border-mediumTealGreen/40 bg-mediumTealGreen/10 text-2xl font-bold text-mediumTealGreen'>
                                                {project.name
                                                    .split(' ')
                                                    .map((word: string) => word[0])
                                                    .join('')
                                                    .slice(0, 2)
                                                    .toUpperCase()}
                                            </div>
                                        </div>
                                    )}
                                    <div className='pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-slate-800 to-transparent' />

                                    {/* Date (top-left) */}
                                    {project.createdAt && (
                                        <span className='absolute left-3 top-3 rounded-full bg-slate-900/80 px-3 py-1 text-xs font-medium text-white backdrop-blur'>
                                            {formatDate(project.createdAt)}
                                        </span>
                                    )}

                                    {/* Status (top-right) */}
                                    {project.status && (
                                        <span className='absolute right-3 top-3 flex items-center gap-1.5 rounded-full bg-slate-900/80 px-3 py-1 text-xs font-medium text-white backdrop-blur'>
                                            {inProgress && (
                                                <span className='relative flex h-2 w-2'>
                                                    <span className='absolute inline-flex h-full w-full animate-ping rounded-full bg-mediumTealGreen/70' />
                                                    <span className='relative inline-flex h-2 w-2 rounded-full bg-mediumTealGreen' />
                                                </span>
                                            )}
                                            {project.status}
                                        </span>
                                    )}
                                </div>

                                {/* Details */}
                                <div className='flex flex-1 flex-col gap-4 p-5 sm:p-6'>
                                    <div className='flex items-start justify-between gap-3'>
                                        <h2 className='break-words text-xl font-semibold leading-snug text-white transition-colors group-hover:text-mediumTealGreen'>
                                            {project.name}
                                        </h2>
                                        {project.type && (
                                            <span className={`shrink-0 rounded-full border px-2.5 py-1 text-xs leading-none ${typeStyles[project.type] ?? typeStyles.Personal}`}>
                                                {project.type}
                                            </span>
                                        )}
                                    </div>

                                    {/* Tech stack in one row */}
                                    {techStack.length > 0 && (
                                        <div className='flex flex-nowrap items-center gap-2 overflow-hidden'>
                                            {techStack.map((technology: string) => (
                                                <span
                                                    key={technology}
                                                    className='whitespace-nowrap rounded-full border border-white/20 px-3 py-1 text-xs leading-none text-white/80'
                                                >
                                                    {technology}
                                                </span>
                                            ))}
                                        </div>
                                    )}

                                    {project.description && (
                                        <p className='line-clamp-3 text-sm leading-relaxed text-white/70'>{project.description}</p>
                                    )}

                                    {/* Bottom row with arrow button */}
                                    <div className='mt-auto flex items-center justify-between border-t border-white/10 pt-4'>
                                        <span className='text-sm font-medium text-white/60 transition-colors group-hover:text-white'>
                                            View project details
                                        </span>
                                        <Link
                                            href={detailsHref}
                                            aria-label={`View ${project.name} details`}
                                            className='flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-mediumTealGreen text-slate-900 transition-all duration-300 after:absolute after:inset-0 after:content-[""] hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mediumTealGreen group-hover:rotate-45'
                                        >
                                            <ArrowUpRight size={22} weight='bold' />
                                        </Link>
                                    </div>
                                </div>
                            </article>
                        )
                    })}
                </div>

                {/* Show all / Show less */}
                {filteredProjects.length > INITIAL_COUNT && (
                    <div className='mt-10 flex justify-center'>
                        <button
                            onClick={() => setShowAll(!showAll)}
                            className='rounded-full border border-mediumTealGreen/50 px-6 py-2.5 text-sm font-medium text-mediumTealGreen transition-colors hover:bg-mediumTealGreen hover:text-slate-900'
                        >
                            {showAll ? 'Show less' : `Show all ${filteredProjects.length} projects`}
                        </button>
                    </div>
                )}
            </div>
        </section>
    )
}