"use client"

import React from "react"

export default function Buttons() {
  return (
    <div className="flex gap-2">
      <button className="px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700">
        Lưu
      </button>
      <button className="px-4 py-2 rounded-md bg-gray-500 text-white hover:bg-gray-600">
        Hủy
      </button>
      <button className="px-4 py-2 rounded-md bg-green-600 text-white hover:bg-green-700">
        Thành công
      </button>
      <button className="px-4 py-2 rounded-md bg-yellow-400 text-black hover:bg-yellow-500">
        Cảnh báo
      </button>
      <button className="px-4 py-2 rounded-md bg-red-500 text-white hover:bg-red-600">
        Báo lỗi
      </button>
      <button className="px-4 py-2 rounded-md bg-cyan-500 text-white hover:bg-cyan-600">
        Thông tin
      </button>
      <a href="#" className="px-4 py-2 text-blue-600 hover:underline">
        Đường dẫn
      </a>
    </div>
  )
}
