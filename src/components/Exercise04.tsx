"use client"

import React, { useState } from "react"

export default function Exercise04() {
  const [open, setOpen] = useState(false)

  return (
    <div className="relative inline-block text-left">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-48 px-4 py-2 border border-gray-300 rounded-md bg-white text-gray-700 hover:bg-gray-50"
      >
        Nguyễn Văn Nam
        <svg
          className="w-4 h-4 ml-2"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-48 rounded-md shadow-lg bg-white border border-gray-200">
          <ul className="py-1 text-gray-700">
            <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">Cài đặt</li>
            <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">Đổi mật khẩu</li>
            <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">Đăng xuất</li>
          </ul>
        </div>
      )}
    </div>
  )
}
