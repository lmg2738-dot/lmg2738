"use client"

import React, { forwardRef } from "react"
import Image from "next/image"
import { Mail, Phone, Globe, MapPin, ExternalLink } from "lucide-react"
import ReactMarkdown from "react-markdown"
import { ProfileData } from "@/lib/types"

interface PreviewCardProps {
  data: ProfileData
}

export const PreviewCard = forwardRef<HTMLDivElement, PreviewCardProps>(
  ({ data }, ref) => {
    return (
      <div 
        ref={ref}
        id="preview-capture-area"
        className="w-full aspect-[210/297] bg-white text-slate-900 shadow-xl mx-auto flex flex-col p-10 overflow-hidden print:p-0 print:shadow-none"
        style={{ fontSize: '14px' }}
      >
        {/* Header Section: Professional Polish - Right aligned contact */}
        <header className="flex justify-between items-end mb-8 gap-8 border-b-2 border-slate-900 pb-6">
          <div className="flex-1">
            <h1 className="text-4xl font-black tracking-tighter uppercase leading-none mb-2">
              {data.name || "YOUR NAME"}
            </h1>
            <p className="text-lg font-medium text-slate-600 tracking-tight">
              {data.title || "Professional Title"}
            </p>
          </div>
          <div className="text-right text-[10px] uppercase tracking-tighter text-slate-400 space-y-0.5 max-w-[180px]">
            {data.showContact.email && data.email && <div>{data.email}</div>}
            {data.showContact.phone && data.phone && <div>{data.phone}</div>}
            {data.showContact.website && data.website && <div>{data.website}</div>}
            {data.location && <div>{data.location}</div>}
          </div>
        </header>

        <div className="flex-1 flex flex-col">
          {/* Bio Section */}
          <section className="mb-8">
            <h3 className="text-xs font-black uppercase tracking-widest text-slate-900 mb-3">경력 요약 (Executive Summary)</h3>
            <p className="text-sm leading-relaxed text-slate-600 italic">
              &quot;{data.bio || "전문가로서의 비전과 성과를 기술해 주세요."}&quot;
            </p>
          </section>

          {/* Keywords Section: Bold list in theme */}
          <div className="mb-8 flex flex-wrap gap-x-3 gap-y-1">
            {data.keywords.map((kw) => (
              <span key={kw} className="text-sm font-bold text-slate-800">
                # {kw}
              </span>
            ))}
          </div>

          {/* Experience Section */}
          <section className="flex-1">
            <h3 className="text-xs font-black uppercase tracking-widest text-slate-900 mb-6 border-b border-slate-100 pb-2">기여 및 경력 (Experience)</h3>
            <div className="space-y-8">
              {data.career.map((item) => (
                <div key={item.id} className="relative pl-8">
                  {/* Timeline Elements from theme */}
                  <div className="absolute left-2 top-2 bottom-0 w-px bg-slate-200" />
                  <div className="absolute left-[5px] top-2 w-2 h-2 rounded-full bg-slate-700 border border-white" />
                  
                  <div className="space-y-1">
                    <div className="flex justify-between items-start mb-1">
                      <h4 className="text-sm font-bold text-slate-900 tracking-tight leading-none">{item.organization}</h4>
                      <span className="text-[10px] font-bold text-slate-400 uppercase">{item.period}</span>
                    </div>
                    <p className="text-xs font-medium text-slate-500 mb-2">{item.role}</p>
                    <div className="text-[11px] leading-snug text-slate-600">
                      <ReactMarkdown>{item.description}</ReactMarkdown>
                    </div>
                  </div>
                </div>
              ))}
              {data.career.length === 0 && (
                <p className="text-slate-300 italic text-sm">등록된 경력 정보가 없습니다.</p>
              )}
            </div>
          </section>
        </div>

        {/* Footer: Theme style */}
        <footer className="mt-auto pt-4 border-t border-slate-100 flex justify-between items-center">
            <div className="text-[9px] text-slate-300 font-mono uppercase tracking-widest">
              인증된 전문가용 프로필 • AUTH_{Math.random().toString(36).substr(2, 4).toUpperCase()}
            </div>
            <div className="h-8 w-8 border border-slate-200 p-1">
              <div className="w-full h-full bg-slate-900"></div>
            </div>
        </footer>
      </div>
    )
  }
)

PreviewCard.displayName = "PreviewCard"
