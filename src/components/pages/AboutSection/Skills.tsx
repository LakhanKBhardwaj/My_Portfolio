import React, { FC, useState } from 'react'
import Image from 'next/image';
import SkillData from '../../../../public/data/data.json'
import PersonalData from '../../../../public/data/personalInfo.json'
import { calculateExperience } from '@/utils/experience';

const { personalInfo } = PersonalData;

// Icon tile: if the SVG file is missing, show the first letter instead of a broken image
const SkillIcon: FC<{ file: string; title: string; decorative?: boolean }> = ({ file, title, decorative }) => {
    const [failed, setFailed] = useState(false);

    return (
        <div className='flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-slate-900/70 ring-1 ring-white/10 transition-all duration-300 group-hover:scale-105 group-hover:ring-mediumTealGreen/50'>
            {failed ? (
                <span className='text-xl font-bold text-mediumTealGreen'>{title.charAt(0)}</span>
            ) : (
                <Image
                    src={`/svgImage/${file}`}
                    width={32}
                    height={32}
                    alt={decorative ? '' : title}
                    className='h-8 w-8 object-contain'
                    onError={() => setFailed(true)}
                />
            )}
        </div>
    );
};

export const Skills: FC = () => {
    const experience = calculateExperience(new Date(personalInfo.careerStartDate));

    return (
        <section id={'skills'} className='border-b border-homeBorderColor px-0 py-12 sm:py-14 lg:py-16'>
            <div className='container'>
                <div className='pb-8 sm:pb-10 lg:pb-14'>
                    <div data-aos="fade-up" className='w-full max-w-[860px]'>
                        <div className='flex items-center gap-3'>
                            <div className='h-10 w-1 shrink-0 bg-mediumTealGreen sm:h-14 lg:h-16'></div>
                            <h1 className='ml-1 text-3xl font-semibold leading-tight text-white sm:text-5xl lg:text-[56px]'>What I Do</h1>
                        </div>
                        <p className='mt-3 text-base leading-relaxed text-white250 sm:text-lg'>{`I have ${experience}+ years of experience building web applications for government and enterprise clients. Want to know more? Check out my resume and project portfolio.`}</p>
                        <p className='mt-3 text-base leading-relaxed text-white250 sm:text-lg'>{`Below is a quick overview of the main skills and technologies I work with every day.`}</p>
                    </div>
                </div>

                <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6 xl:grid-cols-4'>
                    {SkillData.skills.map((skill, index) => (
                        <div key={skill.id} data-aos="fade-up" data-aos-duration={skill.duration} className='h-full'>
                            <div className='group relative flex h-full min-h-[240px] flex-col overflow-hidden rounded-xl border border-skillsBoxBorder bg-gradient-to-b from-slate-800 to-slate-800/60 p-5 transition-all duration-300 hover:-translate-y-2 hover:border-mediumTealGreen/60 hover:shadow-[0_14px_32px_-12px_rgba(120,171,149,0.45)] sm:p-6'>
                                {/* Top accent line that slides in on hover */}
                                <span className='absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-mediumTealGreen to-teal-300 transition-transform duration-500 group-hover:scale-x-100'></span>

                                {/* Soft glow in the corner */}
                                <span className='pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-mediumTealGreen/10 blur-2xl transition-colors duration-300 group-hover:bg-mediumTealGreen/30'></span>

                                {/* Card number */}
                                <span className='absolute right-4 top-4 text-sm font-semibold text-white/15 transition-colors duration-300 group-hover:text-mediumTealGreen/70'>
                                    {String(index + 1).padStart(2, '0')}
                                </span>

                                <div className='relative flex h-14 items-center gap-3'>
                                    <SkillIcon file={skill.icon1} title={skill.title} />
                                    {skill.icon2 && <SkillIcon file={skill.icon2} title={skill.title} decorative />}
                                    {skill.icon3 && <SkillIcon file={skill.icon3} title={skill.title} decorative />}
                                </div>

                                <h4 className='relative mb-2 mt-5 text-lg font-semibold leading-snug text-white transition-colors duration-300 group-hover:text-mediumTealGreen lg:text-xl'>
                                    {skill.title}
                                </h4>
                                <p className='relative text-sm leading-relaxed text-white/75 sm:text-base'>
                                    {skill.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}