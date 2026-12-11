import React, { FC, useEffect, useState } from 'react'
import { useRouter } from 'next/router';
import Image from 'next/image';
import projectData from '../../../../public/data/project.json'
import { ArrowRight } from '@phosphor-icons/react';
import { Projects } from '../AboutSection/Projects';
import PersonalData from '../../../../public/data/personalInfo.json';
import { Contact } from '../AboutSection/Contact';

type ProjectRequirements = {
  frontend?: { technology?: string };
  backend?: { technology?: string };
  database?: { technology?: string };
  features?: string[];
};

type ProjectItem = {
  id: number;
  name: string;
  description?: string;
  service?: string;
  screenshot: string;
  Requirements?: ProjectRequirements;
  frontend?: string;
  backend?: string;
  database?: string;
  projectOverview?: string | string[];
  Challenge?: {
    problemStatement?: string;
    keyChallenges?: string | string[];
  };
  approachAndSolution?: {
    approach?: string;
    solution?: string | string[];
  };
};

const { personalInfo } = PersonalData;

const projects = projectData.projects as ProjectItem[];

const colorClasses = ["red", "blue", "dark", "orange"];

const normalizeContent = (content?: string | string[]) => {
  if (!content) return [];
  return Array.isArray(content) ? content : [content];
};

const ContentBlock = ({ title, content }: { title: string; content?: string | string[] }) => {
  const items = normalizeContent(content);

  if (items.length === 0) return null;

  return (
    <div data-aos="fade-up">
      <h2 className='mb-3 text-2xl font-semibold leading-tight text-white sm:text-3xl lg:text-4xl'>{title}</h2>
      <div className='space-y-3 text-base leading-relaxed text-white/80'>
        {items.map((item, index) => (
          <p key={`${title}-${index}`}>{item}</p>
        ))}
      </div>
    </div>
  );
};

export const Project: FC = () => {
  const router = useRouter();
  const { id } = router.query;

  const [circleStyle, setCircleStyle] = useState<React.CSSProperties>({});
  const [animationClass, setAnimationClass] = useState("");

  const handleMouseEnter = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;

    setCircleStyle({
      left: `${relX}px`,
      top: `${relY}px`,
    });
    setAnimationClass("animate-explode");
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;

    setCircleStyle({
      left: `${relX}px`,
      top: `${relY}px`,
    });
    setAnimationClass("animate-desplode");
  };

  const projectId = Array.isArray(id) ? id[0] : id;

  if (!router.isReady) {
    return (
      <section className="container py-24">
        <p className='text-center text-white/80'>Loading...</p>
      </section>
    );
  }

  const project = projects.find(proj => proj.id.toString() === projectId);

  if (!project) {
    return <Projects />;
  }

  const technologies = [
    project.Requirements?.frontend?.technology ?? project.frontend,
    project.Requirements?.backend?.technology ?? project.backend,
    project.Requirements?.database?.technology ?? project.database,
  ].filter((technology): technology is string => Boolean(technology));

  const features = project.Requirements?.features ?? [];

  return (
    <section className="container py-10 sm:py-12 lg:py-20">
      <div className='pb-10 sm:pb-14'>
        <div data-aos="zoom-in" className='mx-auto w-full max-w-[900px] text-center'>
          <span className='mb-3 block text-sm font-semibold uppercase tracking-[0.18em] text-mediumTealGreen'>Project</span>
          <h1 className='break-words text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl'>
            {project.name}
          </h1>
          {project.description && (
            <p className='mx-auto mt-4 max-w-[760px] text-base leading-relaxed text-white/75 sm:text-lg'>{project.description}</p>
          )}
        </div>
      </div>

      <div className='grid grid-cols-1 gap-6 lg:grid-cols-[280px_minmax(0,1fr)] xl:gap-8'>
        <aside data-aos="fade-left" className='w-full'>
          <div className='grid gap-4 rounded-lg border border-whiteLowOpacity bg-slate-800/60 p-4 sm:grid-cols-3 lg:sticky lg:top-8 lg:grid-cols-1 lg:p-5'>
            <div className='min-w-0'>
              <span className='block text-sm font-medium uppercase tracking-[0.12em] text-white/50'>Service</span>
              <span className='mt-1 block break-words text-lg font-semibold leading-snug text-white'>{project.service ?? 'Web Development'}</span>
            </div>
            {technologies.map((technology, index) => (
              <div key={`${technology}-${index}`} className='min-w-0'>
                <span className='block text-sm font-medium uppercase tracking-[0.12em] text-white/50'>{index === 0 ? 'Frontend' : index === 1 ? 'Backend' : 'Database'}</span>
                <span className='mt-1 block break-words text-lg font-semibold leading-snug text-white'>{technology}</span>
              </div>
            ))}
          </div>
        </aside>

        <div data-aos="fade-right" className='min-w-0'>
          <div className='flex flex-col gap-8 md:gap-12'>
            <div className='overflow-hidden rounded-lg border border-whiteLowOpacity bg-slate-800/50'>
              <Image
                src={project.screenshot}
                alt={project.name}
                width={1200}
                height={700}
                className='h-auto w-full object-cover project-detail-img'
              />
            </div>

            {features.length > 0 && (
              <div data-aos="fade-up">
                <h2 className='mb-4 text-2xl font-semibold leading-tight text-white sm:text-3xl lg:text-4xl'>Project Requirements</h2>
                <ul className='project-requirements'>
                  {features.map((feature, index) => (
                    <li key={`${project.id}-${index}-${feature}`} className={colorClasses[index % colorClasses.length]}>
                      <div className="content">
                        <div className="title">{feature}</div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <ContentBlock title='Project Overview' content={project.projectOverview} />
            <ContentBlock title='The Challenge' content={project.Challenge?.problemStatement} />
            <ContentBlock title='Key Challenges' content={project.Challenge?.keyChallenges} />
            <ContentBlock title='The Approach' content={project.approachAndSolution?.approach} />
            <ContentBlock title='The Solution' content={project.approachAndSolution?.solution} />
          </div>
        </div>
      </div>
      <Contact />
    </section>
  )
}