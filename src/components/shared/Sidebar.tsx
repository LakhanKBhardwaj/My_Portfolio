import Image from 'next/image';
import React, { FC, useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import MyPic from '../../../public/Images/Lakhan.png';
import data from '../../../public/data/data.json';
import PersonalData from '../../../public/data/personalInfo.json';
import {
    Briefcase,
    Code,
    Envelope,
    FacebookLogo,
    GithubLogo,
    House,
    InstagramLogo,
    LinkedinLogo,
    PaperPlaneTilt,
    ReadCvLogo,
    ShoppingBag,
    User,
    XLogo,
    WhatsappLogo
} from '@phosphor-icons/react';

const iconMap = {
    "ph-house": House,
    "ph-user": User,
    "ph-code": Code,
    "ph-shopping-bag": ShoppingBag,
    "ph-read-cv-logo": ReadCvLogo,
    "ph-briefcase": Briefcase,
    "ph-envelope": Envelope,
    "ph-facebook-logo": FacebookLogo,
    "ph-instagram-logo": InstagramLogo,
    "ph-linkedin-logo": LinkedinLogo,
    "ph-x-logo": XLogo,
    "ph-github-logo": GithubLogo,
    "ph-whatsapp-logo": WhatsappLogo,
};

const { personalInfo } = PersonalData;

// Sections on the home page that should highlight their sidebar tab while scrolling
const SECTION_IDS = ['about', 'skills', 'projects', 'contact'];

export const Sidebar: FC = () => {
    const router = useRouter();
    const [circleStyle, setCircleStyle] = useState<React.CSSProperties>({});
    const [animationClass, setAnimationClass] = useState("");
    const [activeSection, setActiveSection] = useState("about");

    // Highlight the sidebar tab of the section currently visible on the home page
    useEffect(() => {
        if (router.pathname !== '/') return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveSection(entry.target.id);
                    }
                });
            },
            { rootMargin: '-40% 0px -50% 0px' }
        );

        SECTION_IDS.forEach((id) => {
            const el = document.getElementById(id);
            if (el) observer.observe(el);
        });

        return () => observer.disconnect();
    }, [router.pathname]);

    const handleMouseEnter = (e: React.MouseEvent<HTMLAnchorElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setCircleStyle({
            left: `${e.clientX - rect.left}px`,
            top: `${e.clientY - rect.top}px`,
        });
        setAnimationClass("animate-hireExplode");
    };

    const handleMouseLeave = (e: React.MouseEvent<HTMLAnchorElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setCircleStyle({
            left: `${e.clientX - rect.left}px`,
            top: `${e.clientY - rect.top}px`,
        });
        setAnimationClass("animate-hireDesplode");
    };

    return (
        <aside className='sidebar fixed left-0 top-0 z-[800] hidden h-screen w-[300px] header-visibility:block'>
            <div className='h-full w-full overflow-y-auto'>
                <div className='flex min-h-full flex-col justify-between gap-6 bg-slate-800 px-5 py-8'>
                    <div className='siderbar-profile'>
                        <div className='relative mx-auto w-[150px]'>
                            <div className='mx-auto flex h-[120px] w-[120px] justify-center overflow-hidden rounded-full bg-mediumTealGreen'>
                               <Image src={MyPic} className='h-full w-full object-cover object-top ' alt={personalInfo.name} priority />
                            </div>
                            <span aria-hidden='true' className='absolute right-[12px] top-[86px] h-4 w-4 rounded-full border-2 border-slate-800 bg-green-400'></span>
                        </div>
                        <h4 className='mt-3 text-center text-[22px] font-semibold leading-tight text-white'>{personalInfo.name}</h4>
                        <span className='mt-1 block text-center text-base text-white/80'>{personalInfo.title}</span>

                        <div className='mt-4 flex items-center justify-center gap-2'>
                            {data.socialMedia.map((icon) => {
                                const IconComponent = iconMap[icon.icon as keyof typeof iconMap];
                                const isExternal = icon.url.startsWith('http');

                                return (
                                    <Link
                                        key={icon.id}
                                        href={icon.url}
                                        target={isExternal ? '_blank' : undefined}
                                        rel={isExternal ? 'noopener noreferrer' : undefined}
                                        className='flex h-8 w-8 items-center justify-center rounded-full border-2 border-whiteLowOpacity text-mediumTealGreen transition-all ease-in-out hover:bg-mediumTealGreen hover:text-white'
                                        aria-label={icon.name}
                                    >
                                        {IconComponent && <IconComponent size={16} />}
                                    </Link>
                                )
                            })}
                        </div>

                        <div className='my-6 h-px w-full bg-whiteLowOpacity'></div>

                        <nav className='menu-list' aria-label='Sidebar navigation'>
                            <ul className='flex flex-col gap-3'>
                                {data.menu.map((menu) => {
                                    const MenuIconComponent = iconMap[menu.icon as keyof typeof iconMap];
                                    const isFile = menu.path.endsWith('.pdf');
                                    const isActive =
                                        router.pathname === '/projectDetails'
                                            ? menu.path === '/#projects'
                                            : router.pathname === '/' && menu.path === `/#${activeSection}`;

                                    return (
                                        <li key={menu.id} className={`rounded-lg transition-colors ${isActive ? 'bg-mediumTealGreen' : 'hover:bg-mediumTealGreen'}`}>
                                            <Link
                                                href={menu.path}
                                                target={isFile ? '_blank' : undefined}
                                                rel={isFile ? 'noopener noreferrer' : undefined}
                                                className='flex items-center gap-2 px-3 py-2 text-[16px] leading-[130%] text-white'
                                            >
                                                {MenuIconComponent && <MenuIconComponent size={20} />}
                                                {menu.name}
                                            </Link>
                                        </li>
                                    )
                                })}
                            </ul>
                        </nav>
                    </div>

                    <div className='flex items-center justify-center'>
                        <div className='relative mb-3 inline-block overflow-hidden rounded-[50px]'>
                            <span style={circleStyle} className={`pointer-events-none absolute left-0 top-0 ml-0 mt-0 h-0 w-0 rounded-full ${animationClass}`}></span>
                            <Link
                                href="/#contact"
                                className="relative z-10 inline-block w-max min-w-[120px] bg-mediumTealGreen px-7 py-4 text-center text-base font-medium text-white no-underline"
                                onMouseEnter={handleMouseEnter}
                                onMouseLeave={handleMouseLeave}
                            >
                                <span className="relative flex items-center justify-center gap-2">
                                    <PaperPlaneTilt width='18px' height='18px' fill='var(--white-color)' />
                                    Hire Me
                                </span>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </aside>
    )
}