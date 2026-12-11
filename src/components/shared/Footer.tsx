import React, { FC } from 'react'
import PersonalData from '../../../public/data/personalInfo.json';

const { personalInfo } = PersonalData;

export const Footer: FC = () => {
  return (
    <footer className="footerContainer flex flex-col items-center justify-center gap-2 pb-5 pt-8 text-center sm:flex-row sm:justify-between sm:pb-8">
      <span className="text-sm font-semibold leading-relaxed text-white/80 sm:text-base">
        © {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
      </span>
    </footer>
  )
}