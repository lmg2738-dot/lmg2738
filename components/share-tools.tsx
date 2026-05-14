"use client"

import React, { useState } from "react"
import { toPng } from "html-to-image"
import { Share2, Download, Link, Check, FileJson, AlertCircle } from "lucide-react"
import { ProfileData } from "@/lib/types"
import { generateShareUrl } from "@/lib/storage"

interface ShareToolsProps {
  data: ProfileData
  previewRef: React.RefObject<HTMLDivElement | null>
}

export function ShareTools({ data, previewRef }: ShareToolsProps) {
  const [copied, setCopied] = useState(false)
  const [downloading, setDownloading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleCopyUrl = async () => {
    try {
      const url = generateShareUrl(data)
      if (url.length > 2048) {
        setError("Data is too large for a URL. Try exporting as JSON instead.")
        setTimeout(() => setError(null), 5000)
        return
      }
      await navigator.clipboard.writeText(url)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error(err)
    }
  }

  const handleDownloadPng = async () => {
    if (!previewRef.current) return
    setDownloading(true)
    try {
      const dataUrl = await toPng(previewRef.current, {
        pixelRatio: 2,
        backgroundColor: "#ffffff",
      })
      const link = document.createElement("a")
      link.download = `${data.name.replace(/\s+/g, "_")}_Profile.png`
      link.href = dataUrl
      link.click()
    } catch (err) {
      console.error(err)
      alert("Failed to generate image. Please try again.")
    } finally {
      setDownloading(false)
    }
  }

  const exportJson = () => {
    const jsonString = `data:text/json;chatset=utf-8,${encodeURIComponent(
      JSON.stringify(data)
    )}`
    const link = document.createElement("a")
    link.href = jsonString
    link.download = `${data.name.replace(/\s+/g, "_")}_Data.json`
    link.click()
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      {error && (
        <div className="absolute top-20 right-8 z-50 flex items-center gap-2 p-3 bg-red-50 text-red-600 text-xs rounded border border-red-100 shadow-xl animate-in fade-in slide-in-from-top-4">
          <AlertCircle className="w-4 h-4" />
          {error}
        </div>
      )}
      
      <button
        onClick={exportJson}
        className="px-4 py-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded text-xs font-medium text-slate-200 transition-colors"
      >
        JSON 내보내기
      </button>

      <button
        onClick={handleCopyUrl}
        className="px-4 py-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded text-xs font-medium text-slate-200 transition-colors flex items-center gap-2"
      >
        {copied ? (
          <>
            <Check className="w-3.5 h-3.5" /> 복사 완료
          </>
        ) : (
          <>
            <Link className="w-3.5 h-3.5 opacity-50" /> URL 복사
          </>
        )}
      </button>

      <button
        onClick={handleDownloadPng}
        disabled={downloading}
        className="px-4 py-1.5 bg-blue-600 hover:bg-blue-500 rounded text-xs font-bold text-white transition-colors flex items-center gap-2 disabled:opacity-50"
      >
        <Download className="w-3.5 h-3.5" />
        {downloading ? "이미지 생성 중..." : "PNG 다운로드"}
      </button>
    </div>
  )
}
