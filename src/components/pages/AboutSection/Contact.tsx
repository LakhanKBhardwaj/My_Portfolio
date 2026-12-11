import React, { FC, useState } from 'react'
import PersonalData from '../../../../public/data/personalInfo.json'
import { ArrowRight } from '@phosphor-icons/react'

const { personalInfo } = PersonalData;

export const Contact: FC = () => {
    const [circleStyle, setCircleStyle] = useState<React.CSSProperties>({});
    const [animationClass, setAnimationClass] = useState("");

    const handleMouseEnter = (e: React.MouseEvent<HTMLAnchorElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setCircleStyle({
            left: `${e.clientX - rect.left}px`,
            top: `${e.clientY - rect.top}px`,
        });
        setAnimationClass("animate-explode");
    };

    const handleMouseLeave = (e: React.MouseEvent<HTMLAnchorElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setCircleStyle({
            left: `${e.clientX - rect.left}px`,
            top: `${e.clientY - rect.top}px`,
        });
        setAnimationClass("animate-desplode");
    };

    return (
        <section id='contact' className='newProject overflow-hidden py-12 sm:py-16 lg:py-24 xl:py-28'>
            <div className='container newProject-content'>
                <div className='flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end'>
                    <div data-aos="zoom-in-left" className='w-full max-w-[720px]'>
                        <h1 className='text-3xl font-semibold leading-tight text-white sm:text-5xl lg:text-[56px]'>{`Let's Work together`}</h1>
                        <p className='mt-3 text-base leading-relaxed text-white250 sm:text-lg'>{personalInfo.contactText}</p>
                    </div>

                    <div data-aos="zoom-in-right" className='w-full lg:w-auto'>
                        <div className='relative inline-block overflow-hidden rounded-[50px]'>
                            <span style={circleStyle} className={`pointer-events-none absolute left-0 top-0 ml-0 mt-0 h-0 w-0 rounded-full duration-500 ${animationClass}`}></span>
                            <a href={`mailto:${personalInfo.email}`}
                                className="relative z-10 inline-block w-max min-w-[120px] bg-mediumTealGreen px-5 py-4 text-center text-base font-medium text-white no-underline transition duration-700 sm:text-lg"
                                onMouseEnter={handleMouseEnter}
                                onMouseLeave={handleMouseLeave}
                            >
                                <span className="relative flex items-center justify-center gap-2 whitespace-nowrap">
                                    <ArrowRight width='18px' height='18px' fill='var(--white-color)' />
                                    {`Let's Contact Me`}
                                </span>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}