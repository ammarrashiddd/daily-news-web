import { useState } from "react";

export default function CommentSection() {
  const [comment, setComment] = useState("");

  return (
    <div className="w-full bg-white p-6 rounded-xl">
      {/* Title */}
      <div className="flex items-center gap-2 mb-8">
        <div className="w-1 h-6 bg-primary-500 rounded-full" />
        <h3 className="text-xl font-bold">Komentar</h3>
      </div>

      {/* Input Box */}
      <div className="flex gap-4 mb-10">
        <div className="flex-1">
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Apa yang ingin anda tanyakan?"
            className="w-full p-4 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-100 focus:border-primary-500 transition-all resize-none h-28 text-sm"
            maxLength={250}
          />
          <div className="flex justify-between items-center mt-2">
            <span className="text-xs text-gray-400">{comment.length}/250</span>
            <button className="bg-primary-500 text-white px-6 py-2 rounded-lg font-semibold text-sm hover:bg-primary-600 transition-colors">
              Kirim
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
