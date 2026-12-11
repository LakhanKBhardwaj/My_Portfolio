import React, { useCallback, useState } from 'react'
import { Header } from '@/components/shared/Header'
import { About } from '@/components/pages/AboutSection/About'
import { Sidebar } from '@/components/shared/Sidebar'
import { Skills } from '@/components/pages/AboutSection/Skills'
import { Projects } from '@/components/pages/AboutSection/Projects'
import { Preloader } from '@/components/shared/Preloader'
import { Footer } from '@/components/shared/Footer'
import { Contact } from '@/components/pages/AboutSection/Contact'

export default function Home() {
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
            <About />
            <Skills />
            <Projects />
            <Contact />
            <Footer />
          </div>
        </main>
      </div>
    </>
  )
}