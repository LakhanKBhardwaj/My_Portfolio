import React, { FC, useEffect, useRef, useState, useCallback } from 'react';
import { Typed } from 'react-typed';
import Image from 'next/image';
import BackImage from '../../../../public/Images/pattern.png';
import MyPic from '../../../../public/Images/Lakhan.png';
import { ResumeSvgIcons } from '@/SvgIcons/svgIcons';
import Projects from '../../../../public/data/project.json';
import PersonalData from '../../../../public/data/personalInfo.json';
import { calculateExperience } from '@/utils/experience';

const { personalInfo } = PersonalData;

const imageMap: Record<string, any> = {
  'pattern.png': BackImage,
  'Lakhan.png': MyPic,
};

const useCountUp = (target: number, duration = 1000) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (target <= 0) return;
    let current = 0;
    const stepTime = Math.max(Math.floor(duration / target), 50);
    const timer = setInterval(() => {
      current += 1;
      setCount(current);
      if (current >= target) clearInterval(timer);
    }, stepTime);
    return () => clearInterval(timer);
  }, [target, duration]);

  return count;
};

export const About: FC = () => {
  const experience = calculateExperience(new Date(personalInfo.careerStartDate));
  const experienceCount = useCountUp(experience);
  // Count only finished projects (In Progress ones are not "completed")
  const completedProjects = Projects.projects.filter((p: { status?: string }) => p.status === 'Completed').length;
  const projectCount = useCountUp(completedProjects);

  const textRef = useRef<HTMLSpanElement>(null);
  const [circleStyle, setCircleStyle] = useState<React.CSSProperties>({});
  const [animationClass, setAnimationClass] = useState('');

  const handleMouseEnter = useCallback((e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCircleStyle({ left: `${e.clientX - rect.left}px`, top: `${e.clientY - rect.top}px` });
    setAnimationClass('animate-explode');
  }, []);

  const handleMouseLeave = useCallback((e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCircleStyle({ left: `${e.clientX - rect.left}px`, top: `${e.clientY - rect.top}px` });
    setAnimationClass('animate-desplode');
  }, []);

  useEffect(() => {
    if (!textRef.current) return;
    const typed = new Typed(textRef.current, {
      strings: personalInfo.typedRoles,
      typeSpeed: 100,
      backSpeed: 100,
      backDelay: 1000,
      loop: true,
      autoInsertCss: true,
    });
    return () => typed.destroy();
  }, []);

  const bio = personalInfo.bio.replace('{experience}', String(experience));

  return (
    <section
      id="about"
      className="border-b border-homeBorderColor px-0 pb-12 pt-8 sm:pb-14 md:pt-10 lg:pb-16 lg:pt-12 xl:pb-16"
    >
      <div className="container">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(280px,380px)] lg:gap-14 xl:gap-20">
          <div className="max-w-[620px] text-center sm:text-left">
            <span
              className="block text-lg font-medium leading-snug tracking-wide text-white/70 animate-slideTop sm:text-2xl"
              style={{ animationDelay: '1s' }}
            >
              {`Hello, I'm`}
            </span>

            <h1
              className="mt-2 break-words text-3xl font-bold leading-tight tracking-normal text-white animate-slideLeft sm:text-4xl md:text-[42px]"
              style={{ animationDelay: '1s' }}
            >
              {personalInfo.name}
            </h1>

            <h3 className="mb-4 mt-4 animate-slideBottom" style={{ animationDelay: '1s' }}>
              <span className="block text-base font-semibold leading-snug tracking-wide text-white/90 sm:text-xl md:text-2xl">
                {`And I'm a`}
              </span>
              <span
                ref={textRef}
                aria-label={personalInfo.typedRoles.join(', ')}
                className="mt-2 block min-h-[1.2em] break-words text-2xl font-bold leading-tight text-mediumTealGreen sm:text-4xl md:text-5xl"
              ></span>
            </h3>

            <p
              className="mx-auto max-w-[560px] text-base leading-relaxed text-white/80 animate-slideRight sm:mx-0 sm:text-lg"
              style={{ animationDelay: '1s' }}
            >
              {bio}
            </p>

            <div className="mt-6 flex justify-center sm:mt-8 sm:justify-start">
              <div className="relative inline-block overflow-hidden rounded-[50px]">
                <span
                  style={circleStyle}
                  className={`pointer-events-none absolute left-0 top-0 ml-0 mt-0 h-0 w-0 rounded-full duration-500 ${animationClass}`}
                ></span>
                <a
                  href={personalInfo.resume.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative z-10 inline-block w-max min-w-[120px] bg-mediumTealGreen px-5 py-3 text-center text-base font-medium text-white no-underline shadow-lg shadow-mediumTealGreen/20 transition duration-700 hover:shadow-mediumTealGreen/40 sm:px-7 sm:py-4 sm:text-lg"
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                >
                  <span className="relative flex items-center justify-center gap-2 whitespace-nowrap">
                    <ResumeSvgIcons width="18px" height="18px" fill="var(--white-color)" />
                    {personalInfo.resume.label}
                  </span>
                </a>
              </div>
            </div>
          </div>

          <div className="flex w-full justify-center lg:justify-self-center">
            <div className="back-image relative overflow-hidden rounded-2xl border border-transparent animate-border">
              {/* Rotating background pattern, clipped inside the box */}
              <Image
                src={imageMap[personalInfo.backgroundPattern]}
                alt=""
                aria-hidden="true"
                fill
                className="scale-110 object-cover animate-rotatedBg"
                sizes="(max-width: 767px) 280px, 325px"
              />
              {/* Profile photo, always fully inside the box */}
              <Image
                src={imageMap[personalInfo.profileImage]}
                alt={personalInfo.name}
                fill
                priority
                className="origin-bottom -translate-x-10 scale-125 object-contain object-bottom"
                sizes="(max-width: 767px) 380px, 325px"
              />
            </div>
          </div>
        </div>

        <div className="mt-10 grid w-full max-w-[720px] grid-cols-1 gap-4 sm:grid-cols-2 md:mt-14 lg:mt-16">
          <div className="flex min-w-0 items-center gap-3 rounded-lg border border-whiteLowOpacity bg-slate-800/40 p-4 sm:bg-transparent sm:p-0 sm:border-0">
            <p className="m-0 block shrink-0 p-0 font-heading text-5xl font-semibold leading-[120%] text-mediumTealGreen sm:text-6xl lg:text-7xl">
              {experienceCount}
            </p>
            <div className="h-10 w-px shrink-0 bg-white/30"></div>
            <span className="text-sm leading-snug text-white/80 sm:text-base">Years of Experience</span>
          </div>

          <div className="flex min-w-0 items-center gap-3 rounded-lg border border-whiteLowOpacity bg-slate-800/40 p-4 sm:bg-transparent sm:p-0 sm:border-0">
            <p className="m-0 block shrink-0 p-0 font-heading text-5xl font-semibold leading-[120%] text-mediumTealGreen sm:text-6xl lg:text-7xl">
              {projectCount}
            </p>
            <div className="h-10 w-px shrink-0 bg-white/30"></div>
            <span className="text-sm leading-snug text-white/80 sm:text-base">Projects Completed</span>
          </div>
        </div>
      </div>
    </section>
  );
};