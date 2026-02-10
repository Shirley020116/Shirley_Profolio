import Header from './components/Header/Header'
import { LightRays } from "@/components/ui/light-rays"

function App() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-screen w-full overflow-hidden">
        {/* 基礎漸層背景 */}
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/30 via-purple-50/20 to-pink-50/30" />
        
        {/* 柔和光暈效果 */}
        <LightRays count={4} />
        
        {/* 額外的大片光暈裝飾 */}
        <div className="absolute -top-1/2 -right-1/4 h-[800px] w-[800px] rounded-full bg-gradient-radial from-indigo-200/20 via-purple-200/10 to-transparent blur-3xl" />
        <div className="absolute -bottom-1/2 -left-1/4 h-[800px] w-[800px] rounded-full bg-gradient-radial from-pink-200/20 via-purple-200/10 to-transparent blur-3xl" />
        
        {/* 內容 */}
        <div className="relative z-10 flex h-full flex-col items-center justify-center px-4">
          <div className="mb-8 inline-block rounded-full bg-white/40 px-6 py-2 backdrop-blur-md border border-white/20">
            <span className="text-sm font-medium bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Premium Experience
            </span>
          </div>
          
          <h1 className="mb-6 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 bg-clip-text text-7xl font-light tracking-tight text-transparent md:text-8xl">
            Welcome
          </h1>
          
          <p className="max-w-2xl text-center text-xl font-light text-slate-600/80 leading-relaxed">
            Experience elegance and sophistication in every detail
          </p>
          
          <div className="mt-12 flex gap-4">
            <button className="group relative overflow-hidden rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 px-8 py-3 text-sm font-medium text-white transition-all hover:shadow-xl hover:shadow-indigo-500/25">
              <span className="relative z-10">Get Started</span>
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-500 opacity-0 transition-opacity group-hover:opacity-100" />
            </button>
            <button className="rounded-full border border-slate-200 bg-white/60 px-8 py-3 text-sm font-medium text-slate-700 backdrop-blur-md transition-all hover:bg-white hover:shadow-lg">
              Learn More
            </button>
          </div>
        </div>
      </section>
      
      <Header />
      
      <main className="container mx-auto px-4 py-20">
        {/* 你的內容 */}
      </main>
    </div>
  )
}

export default App