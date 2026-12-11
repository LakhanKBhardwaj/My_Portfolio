import React, { FC } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { Briefcase, Code, Envelope, House, ShoppingBag, User, ReadCvLogo } from '@phosphor-icons/react'
import data from '../../../public/data/data.json'

const iconMap = {
    "ph-house": House,
    "ph-user": User,
    "ph-code": Code,
    "ph-shopping-bag": ShoppingBag,
    "ph-read-cv-logo": ReadCvLogo,
    "ph-briefcase": Briefcase,
    "ph-envelope": Envelope,
};

export const Header: FC = () => {
    const router = useRouter();

    return (
        <header className='header-visibility:hidden fixed inset-x-0 top-0 z-[900] border-b border-slate-700/80 bg-slate-900/95 px-3 py-2 shadow-headerBoxShadow backdrop-blur'>
            <nav className="scrollbar-none mx-auto w-full max-w-screen-sm overflow-x-auto" aria-label="Primary navigation">
                <ul className='flex min-w-max items-center justify-center gap-2 sm:min-w-0 sm:justify-between'>
                    {data.menu.map((menu) => {
                        const MenuIconComponent = iconMap[menu.icon as keyof typeof iconMap];
                        const isActive = router.pathname === menu.path;

                        return (
                            <li key={menu.id} className={`shrink-0 rounded-lg transition-colors ${isActive ? 'bg-mediumTealGreen' : 'hover:bg-mediumTealGreen'}`}>
                                <Link
                                    href={menu.path}
                                    className='flex items-center gap-2 whitespace-nowrap px-3 py-2 text-sm font-semibold leading-[130%] text-white sm:px-4 sm:text-[15px]'
                                >
                                    {MenuIconComponent && <MenuIconComponent size={20} />}
                                    <span className='header-text:hidden'>{menu.name}</span>
                                </Link>
                            </li>
                        )
                    })}
                </ul>
            </nav>
        </header>
    )
}