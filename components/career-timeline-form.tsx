"use client"

import React from "react"
import { motion, AnimatePresence } from "motion/react"
import { Plus, Trash2, GripVertical } from "lucide-react"
import { CareerItem, ProfileData } from "@/lib/types"

interface CareerTimelineFormProps {
  career: CareerItem[]
  onChange: (career: CareerItem[]) => void
}

export function CareerTimelineForm({ career, onChange }: CareerTimelineFormProps) {
  const addCareer = () => {
    const newItem: CareerItem = {
      id: Math.random().toString(36).substr(2, 9),
      organization: "",
      role: "",
      period: "",
      description: "",
    }
    onChange([...career, newItem])
  }

  const removeCareer = (id: string) => {
    onChange(career.filter((item) => item.id !== id))
  }

  const updateItem = (id: string, field: keyof CareerItem, value: string) => {
    onChange(
      career.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">경력 타임라인</h3>
        <button
          onClick={addCareer}
          className="text-blue-600 text-xs font-bold uppercase tracking-tight hover:underline"
        >
          + 항목 추가
        </button>
      </div>

      <div className="space-y-4">
        <AnimatePresence>
          {career.length === 0 && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12 bg-slate-50 dark:bg-slate-900 border border-dashed border-slate-200 dark:border-slate-800 rounded-lg"
            >
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">등록된 경력이 없습니다</p>
            </motion.div>
          )}
          {career.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-5 relative"
            >
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">조직/회사명</label>
                    <input
                      type="text"
                      value={item.organization}
                      onChange={(e) => updateItem(item.id, "organization", e.target.value)}
                      placeholder="예: 구글 코리아"
                      className="w-full bg-transparent border-b border-slate-100 dark:border-slate-800 focus:border-blue-500 outline-none text-sm py-1 font-bold dark:text-white"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">직무 / 역할</label>
                    <input
                      type="text"
                      value={item.role}
                      onChange={(e) => updateItem(item.id, "role", e.target.value)}
                      placeholder="예: 시니어 개발자"
                      className="w-full bg-transparent border-b border-slate-100 dark:border-slate-800 focus:border-blue-500 outline-none text-sm py-1 dark:text-white"
                    />
                  </div>
                  <div className="md:col-span-2 space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">활동 기간</label>
                    <input
                      type="text"
                      value={item.period}
                      onChange={(e) => updateItem(item.id, "period", e.target.value)}
                      placeholder="예: 2021.03 - 현재"
                      className="w-full bg-transparent border-b border-slate-100 dark:border-slate-800 focus:border-blue-500 outline-none text-[11px] py-1 text-slate-500"
                    />
                  </div>
                  <div className="md:col-span-2 space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">주요 성과 및 설명 (Markdown 지원)</label>
                    <textarea
                      value={item.description}
                      onChange={(e) => updateItem(item.id, "description", e.target.value)}
                      rows={3}
                      placeholder="..."
                      className="w-full bg-slate-50 dark:bg-slate-800/50 rounded-lg p-3 outline-none focus:ring-1 focus:ring-blue-500 text-xs leading-relaxed resize-none dark:text-white"
                    />
                  </div>
                </div>
              </div>
              <button
                onClick={() => removeCareer(item.id)}
                className="absolute top-4 right-4 text-slate-300 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  )
}
