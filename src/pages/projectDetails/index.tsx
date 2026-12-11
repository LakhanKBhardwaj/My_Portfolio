import React, { useCallback, useState } from 'react'
import { NextPage } from 'next';
import { Header } from '@/components/shared/Header'
import { Sidebar } from '@/components/shared/Sidebar'
import { Preloader } from '@/components/shared/Preloader'
import { Project } from '@/components/pages/ProjecrDetails/ProjectDetails';
import "aos/dist/aos.css";
import { Footer } from '@/components/shared/Footer';

const ProjectDetails: NextPage = () => {
    const [isEffectActive, setIsEffectActive] = useState(true);

    const handleEffectFinish = useCallback(() => {
      setIsEffectActive(false);
    }, []);

  return (
    <>
      {isEffectActive && <Preloader onFinish={handleEffectFinish} />}
      <div
        className={`transition-opacity duration-700 ${isEffectActive ? 'opacity-20' : 'opacity-100'}`}
      >
        <main className='min-h-screen bg-slate-900'>
          <Sidebar />
          <div className='main-containt min-w-0'>
            <Header />
            <Project />
            <Footer />
          </div>
        </main>
      </div>
    </>
  )
};

export default ProjectDetails;