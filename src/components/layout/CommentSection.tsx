"use client";

import { useState } from "react";
import { PaperPlaneTilt as PaperPlaneIcon } from "@phosphor-icons/react";

export default function CommentSection() {
  const [comment, setComment] = useState("");

  return (
    <div className="w-full bg-white border border-gray-100 p-8 rounded-3xl shadow-sm">
      {/* Title */}
      <div className="flex items-center gap-3 mb-10">
        <div className="w-1.5 h-8 bg-primary-500 rounded-full" />
        <h3 className="text-2xl font-bold text-dark-900">Komentar</h3>
      </div>

      {/* Input Box */}
      <div className="flex flex-col gap-4">
        <div className="relative">
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Bagikan pendapat Anda tentang berita ini..."
            className="w-full p-6 bg-gray-50 border border-transparent rounded-2xl focus:outline-none focus:bg-white focus:ring-4 focus:ring-primary-50 focus:border-primary-500 transition-all resize-none h-36 text-lg text-dark-700 shadow-inner"
            maxLength={250}
          />
        </div>
        <div className="flex justify-between items-center">
          <span className="text-sm font-medium text-gray-400">
            {comment.length} <span className="text-gray-300">/</span> 250 karakter
          </span>
          <button 
            disabled={!comment.trim()}
            className={`flex items-center gap-2 px-8 py-3 rounded-xl font-bold text-lg transition-all duration-300 ${
              comment.trim() 
                ? "bg-primary-600 text-white hover:bg-primary-700 hover:shadow-lg cursor-pointer scale-100 hover:scale-105 active:scale-95" 
                : "bg-gray-100 text-gray-400 cursor-not-allowed"
            }`}
          >
            <PaperPlaneIcon size={22} weight="bold" />
            Kirim Komentar
          </button>
        </div>
      </div>

      {/* Placeholder for existing comments */}
      <div className="mt-12 pt-12 border-t border-gray-50 text-center">
        <p className="text-gray-400 italic">Belum ada komentar. Jadilah yang pertama!</p>
      </div>
    </div>
  );
}
