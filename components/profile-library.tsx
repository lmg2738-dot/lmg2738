"use client"

import React from "react"
import { motion, AnimatePresence } from "motion/react"
import { Save, History, Trash2, User, Clock, Check } from "lucide-react"
import { ProfileData } from "@/lib/types"
import { getLibrary, saveToLibrary, deleteFromLibrary } from "@/lib/storage"

interface ProfileLibraryProps {
  currentProfile: ProfileData
  onSelect: (profile: ProfileData) => void
}

export function ProfileLibrary({ currentProfile, onSelect }: ProfileLibraryProps) {
  const [isOpen, setIsOpen] = React.useState(false)
  const [library, setLibrary] = React.useState<ProfileData[]>([])

  React.useEffect(() => {
    if (isOpen) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setLibrary(getLibrary())
    }
  }, [isOpen])

  const handleSaveCurrent = () => {
    saveToLibrary(currentProfile)
    setLibrary(getLibrary())
  }

  const handleSaveAsNew = () => {
    const newProfile = {
      ...currentProfile,
      id: Math.random().toString(36).substr(2, 9),
      name: `${currentProfile.name} (복사본)`,
      updatedAt: Date.now()
    }
    saveToLibrary(newProfile)
    onSelect(newProfile)
    setLibrary(getLibrary())
  }

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation()
    if (confirm("이 프로필을 삭제하시겠습니까?")) {
      deleteFromLibrary(id)
      setLibrary(getLibrary())
    }
  }

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded text-xs font-medium text-slate-200 transition-colors"
      >
        <History className="w-3.5 h-3.5" />
        저장 관리
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <div 
              className="fixed inset-0 z-50 bg-black/20 backdrop-blur-sm"
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="absolute right-0 mt-2 w-[320px] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-2xl z-[60] overflow-hidden"
            >
              <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-900/50">
                <h3 className="text-xs font-black uppercase tracking-widest text-slate-500">프로필 라이브러리</h3>
                <button 
                  onClick={handleSaveCurrent}
                  className="flex items-center gap-1.5 px-2 py-1 bg-blue-600 text-white text-[10px] font-bold rounded hover:bg-blue-700 transition-colors"
                >
                  <Save className="w-3 h-3" /> 현재 저장
                </button>
              </div>

              <div className="max-h-[400px] overflow-y-auto p-2 space-y-1">
                {library.length === 0 ? (
                  <div className="py-8 text-center text-slate-400">
                    <History className="w-8 h-8 mx-auto mb-2 opacity-20" />
                    <p className="text-[10px] uppercase font-bold tracking-wider">저장된 내역이 없습니다</p>
                  </div>
                ) : (
                  library.sort((a, b) => b.updatedAt - a.updatedAt).map((p) => (
                    <button
                      key={p.id}
                      onClick={() => {
                        onSelect(p)
                        setIsOpen(false)
                      }}
                      className={`w-full text-left p-3 rounded-lg flex items-center gap-3 transition-all group ${
                        p.id === currentProfile.id 
                          ? "bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800" 
                          : "hover:bg-slate-50 dark:hover:bg-slate-800 border border-transparent"
                      }`}
                    >
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                        p.id === currentProfile.id ? "bg-blue-600 text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-400"
                      }`}>
                        {p.id === currentProfile.id ? <Check className="w-4 h-4" /> : <User className="w-4 h-4" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[11px] font-black text-slate-900 dark:text-slate-100 truncate uppercase tracking-tight">
                          {p.name || "이름 없음"}
                        </p>
                        <p className="text-[9px] text-slate-500 flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {new Date(p.updatedAt).toLocaleString()}
                        </p>
                      </div>
                      <button
                        onClick={(e) => handleDelete(p.id, e)}
                        className="p-1.5 text-slate-300 hover:text-red-500 rounded transition-colors opacity-0 group-hover:opacity-100"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </button>
                  ))
                )}
              </div>

              <div className="p-3 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50">
                <button
                  onClick={handleSaveAsNew}
                  className="w-full py-2 border border-dashed border-slate-300 dark:border-slate-700 rounded-lg text-[10px] font-bold text-slate-500 hover:bg-white dark:hover:bg-slate-800 transition-all uppercase tracking-widest"
                >
                  새 프로필로 저장
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
