"use client"

import React, { useRef, useState } from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "motion/react"
import { Plus, X, Upload, Trash2, GripVertical } from "lucide-react"
import { ProfileData, CareerItem } from "@/lib/types"
import { resizeImage } from "@/lib/image-utils"

interface ProfileFormProps {
  data: ProfileData
  onChange: (data: ProfileData) => void
}

export function ProfileForm({ data, onChange }: ProfileFormProps) {
  const [keywordInput, setKeywordInput] = useState("")
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    onChange({ ...data, [name]: value })
  }

  const handleToggleContact = (key: keyof ProfileData["showContact"]) => {
    onChange({
      ...data,
      showContact: {
        ...data.showContact,
        [key]: !data.showContact[key],
      },
    })
  }

  const handleAddKeyword = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && keywordInput.trim()) {
      e.preventDefault()
      if (!data.keywords.includes(keywordInput.trim())) {
        onChange({ ...data, keywords: [...data.keywords, keywordInput.trim()] })
      }
      setKeywordInput("")
    }
  }

  const removeKeyword = (kw: string) => {
    onChange({ ...data, keywords: data.keywords.filter((k) => k !== kw) })
  }

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    try {
      const resized = await resizeImage(file)
      onChange({ ...data, avatar: resized })
    } catch (err) {
      console.error(err)
      alert("Image processing failed. Please try a different image.")
    }
  }

  return (
    <div className="space-y-10 pb-12">
      <section>
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">기본 정보</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2 flex items-center gap-4 p-4 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg">
            <div 
              className="relative w-16 h-16 rounded bg-white dark:bg-slate-800 flex items-center justify-center overflow-hidden border border-slate-200 dark:border-slate-700 cursor-pointer group shrink-0"
              onClick={() => fileInputRef.current?.click()}
            >
              {data.avatar ? (
                <Image src={data.avatar} alt="Avatar" fill className="object-cover" unoptimized referrerPolicy="no-referrer" />
              ) : (
                <Upload className="w-5 h-5 text-slate-400 group-hover:text-slate-600 transition-colors" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold dark:text-slate-200 uppercase tracking-tight">프로필 사진</p>
              <p className="text-[10px] text-slate-400 font-medium">JPEG 600px • 0.7 품질</p>
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleImageUpload} 
                accept="image/*" 
                className="hidden" 
              />
              {data.avatar && (
                <button 
                  onClick={() => onChange({...data, avatar: ""})}
                  className="mt-1 text-[10px] uppercase font-bold text-red-500 hover:underline flex items-center gap-1"
                >
                  <Trash2 className="w-3 h-3" /> 삭제
                </button>
              )}
            </div>
          </div>

          <InputGroup label="이름" name="name" value={data.name} onChange={handleChange} />
          <InputGroup label="현재 직함" name="title" value={data.title} onChange={handleChange} />
          
          <div className="md:col-span-2">
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">전문가 소개 (Summary)</label>
            <textarea
              name="bio"
              value={data.bio}
              onChange={handleChange}
              rows={3}
              className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none"
              placeholder="자신을 한 줄로 표현해 보세요..."
            />
          </div>
        </div>
      </section>

      <section>
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">연락처 및 공개 설정</h3>
        <div className="space-y-4">
          <ContactToggle 
            label="이메일 주소" 
            name="email" 
            value={data.email} 
            visible={data.showContact.email} 
            onChange={handleChange}
            onToggle={() => handleToggleContact("email")}
          />
          <ContactToggle 
            label="전화번호" 
            name="phone" 
            value={data.phone} 
            visible={data.showContact.phone} 
            onChange={handleChange}
            onToggle={() => handleToggleContact("phone")}
          />
          <ContactToggle 
            label="웹사이트 / 포트폴리오" 
            name="website" 
            value={data.website} 
            visible={data.showContact.website} 
            onChange={handleChange}
            onToggle={() => handleToggleContact("website")}
          />
          <InputGroup label="활동 지역" name="location" value={data.location} onChange={handleChange} />
        </div>
      </section>

      <section>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">스마트 키워드</h3>
          <span className="text-[10px] text-slate-400 font-bold uppercase">Enter로 추가</span>
        </div>
        
        <div className="p-3 bg-slate-50 dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-800 rounded-lg space-y-3">
          <input
            type="text"
            value={keywordInput}
            onChange={(e) => setKeywordInput(e.target.value)}
            onKeyDown={handleAddKeyword}
            placeholder="..."
            className="w-full bg-transparent text-sm outline-none font-medium text-slate-900 dark:text-white"
          />
          <div className="flex flex-wrap gap-2">
            <AnimatePresence>
              {data.keywords.map((kw) => (
                <motion.span
                  key={kw}
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.9, opacity: 0 }}
                  className="px-2 py-1 bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[10px] font-bold uppercase rounded flex items-center gap-1 border border-slate-300 dark:border-slate-700"
                >
                  # {kw}
                  <button onClick={() => removeKeyword(kw)} className="hover:text-red-500">
                    <X className="w-2.5 h-2.5" />
                  </button>
                </motion.span>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>
    </div>
  )
}

function InputGroup({ label, name, value, onChange, placeholder }: any) {
  return (
    <div className="group">
      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">{label}</label>
      <input
        type="text"
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
      />
    </div>
  )
}

function ContactToggle({ label, name, value, visible, onChange, onToggle }: any) {
  return (
    <div className="flex items-end gap-3">
      <div className="flex-1">
        <InputGroup label={label} name={name} value={value} onChange={onChange} />
      </div>
      <button
        onClick={onToggle}
        className={`h-[38px] px-3 rounded text-[10px] font-black uppercase tracking-widest transition-colors border ${
          visible 
            ? "bg-blue-50 text-blue-600 border-blue-200" 
            : "bg-slate-50 text-slate-400 border-slate-200"
        }`}
      >
        {visible ? "ON" : "OFF"}
      </button>
    </div>
  )
}
