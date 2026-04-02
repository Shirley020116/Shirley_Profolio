"use client";

import Header from '@/components/Header/Header'
import { Footer } from '@/components/Footer'
import { Outlet } from 'react-router-dom'
import { LightRays } from "@/components/ui/light-rays"
import { Snowfall } from '@/components/SnowFall';

export default function MainLayout() {
  return (
    <div className="relative min-h-screen w-full bg-slate-100 overflow-hidden">
      {/* 背景光影層 */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[#f0f4f8]" />
        
        {/* 光束 */}
        <LightRays count={5} />
        
        {/* 雪花層 - 放在光束上面，文字下面 */}
        <Snowfall />

        {/* 增加深度的漸層 */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-50/10 to-white/30" />
      </div>

      <div className="relative z-10">
        <Header />
        <main>
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  );
}