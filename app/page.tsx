"use client"

import React, { useState, useEffect, useRef } from "react"
import { motion } from "motion/react"
import { Sun, Moon, Briefcase, User, Eye, Pencil, FileUp, Info } from "lucide-react"
import { useTheme } from "next-themes"
import { ProfileData, DEFAULT_PROFILE } from "@/lib/types"
import { saveProfile, loadProfile, decompressData } from "@/lib/storage"
import { useDebounce } from "@/hooks/use-debounce"
import { ProfileForm } from "@/components/profile-form"
import { CareerTimelineForm } from "@/components/career-timeline-form"
import { PreviewCard } from "@/components/preview-card"
import { ShareTools } from "@/components/share-tools"
import { ProfileLibrary } from "@/components/profile-library"

export default function Dashboard() {
  const [profile, setProfile] = useState<ProfileData>(DEFAULT_PROFILE)
  const [activeTab, setActiveTab] = useState<"edit" | "preview">("edit")
  const [isLoaded, setIsLoaded] = useState(false)
  const previewRef = useRef<HTMLDivElement>(null)
  const { theme, setTheme } = useTheme()
  const debouncedProfile = useDebounce(profile, 500)

  // Initialization: Load from local storage or URL
  useEffect(() => {
    const searchParams = new URLSearchParams(window.location.search)
    const compressed = searchParams.get("p")
    
    if (compressed) {
      const data = decompressData(compressed)
      if (data) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setProfile(data)
        setActiveTab("preview")
      }
    } else {
      const saved = loadProfile()
      setProfile(saved)
    }
    setIsLoaded(true)
  }, [])

  // Auto-save on change
  useEffect(() => {
    if (isLoaded) {
      saveProfile(debouncedProfile)
    }
  }, [debouncedProfile, isLoaded])

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      try {
        const data = JSON.parse(ev.target?.result as string)
        setProfile(data)
      } catch (err) {
        alert("Invalid JSON file")
      }
    }
    reader.readAsText(file)
  }

  if (!isLoaded) return null

  return (
    <div className="h-screen flex flex-col font-sans overflow-hidden bg-slate-50 dark:bg-slate-950">
      {/* Navbar: Professional Polish style - dark, shadow, z-index */}
      <nav className="h-16 bg-slate-900 text-white flex items-center justify-between px-4 md:px-8 shrink-0 shadow-lg z-10">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-500 rounded flex items-center justify-center font-bold text-lg text-white">
            M
          </div>
          <div className="flex items-baseline gap-2">
            <h1 className="text-xl font-semibold tracking-tight">MyProfile</h1>
            <span className="text-slate-400 font-normal text-xs underline underline-offset-4 decoration-slate-600 hidden sm:inline">v1.1 RC</span>
          </div>
        </div>

        <div className="hidden lg:block">
           <ShareTools data={profile} previewRef={previewRef} />
        </div>

        <div className="flex items-center gap-2">
          <ProfileLibrary currentProfile={profile} onSelect={setProfile} />
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="p-2 rounded bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-400 hover:text-white transition-colors"
          >
            {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          
          <label className="p-2 rounded bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-400 cursor-pointer hover:text-white transition-colors lg:hidden">
            <FileUp className="w-4 h-4" />
            <input type="file" onChange={handleImport} accept=".json" className="hidden" />
          </label>
        </div>
      </nav>

      {/* Mobile Tab Switcher */}
        <div className="lg:hidden flex border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 shrink-0 z-40">
        <button
          onClick={() => setActiveTab("edit")}
          className={`flex-1 flex items-center justify-center gap-2 py-4 text-sm font-bold transition-all ${
            activeTab === "edit" ? "text-blue-600 border-b-2 border-blue-600" : "text-slate-400"
          }`}
        >
          <Pencil className="w-4 h-4" /> 편집 (Edit)
        </button>
        <button
          onClick={() => setActiveTab("preview")}
          className={`flex-1 flex items-center justify-center gap-2 py-4 text-sm font-bold transition-all ${
            activeTab === "preview" ? "text-blue-600 border-b-2 border-blue-600" : "text-slate-400"
          }`}
        >
          <Eye className="w-4 h-4" /> 미리보기 (Preview)
        </button>
      </div>

      <main className="flex-1 flex overflow-hidden">
        {/* Left Side: Editor - Fixed width 420px as per theme */}
        <aside 
          className={`w-full lg:w-[420px] h-full overflow-y-auto p-6 md:p-8 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 shrink-0 transition-all ${
            activeTab === "preview" ? "hidden lg:block" : "block"
          }`}
        >
          <div className="space-y-12">
            <header>
              <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">대시보드</h2>
              <p className="text-slate-500 dark:text-slate-400 text-sm">전문가 프로필 편집기</p>
            </header>

            <ProfileForm data={profile} onChange={setProfile} />
            <CareerTimelineForm career={profile.career} onChange={(career) => setProfile({ ...profile, career })} />
            
            <div className="pt-8 lg:hidden">
               <ShareTools data={profile} previewRef={previewRef} />
            </div>
          </div>
        </aside>

        {/* Right Side: Preview - Light slate-100 background */}
        <section 
          className={`flex-1 h-full overflow-y-auto bg-slate-100 dark:bg-slate-900 flex justify-center items-start p-8 transition-all ${
            activeTab === "edit" ? "hidden lg:flex" : "flex"
          }`}
        >
          <div className="w-full max-w-[700px] animate-in fade-in zoom-in-95 duration-500">
             <div className="relative">
               <PreviewCard ref={previewRef} data={profile} />
               <div className="mt-8 text-center text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-[0.3em] font-bold">
                 Design Architecture • v1.1 RC
               </div>
             </div>
          </div>
        </section>
      </main>
      
      {/* Import Modal / Tooltip can go here if needed */}
    </div>
  )
}
