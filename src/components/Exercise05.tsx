"use client"

import React, { useState } from "react"

type AlertProps = {
  type: "success" | "error" | "warning"
  message: string
}

function Alert({ type, message }: AlertProps) {
  const [visible, setVisible] = useState(true)

  if (!visible) return null

  const baseStyle =
    "flex justify-between items-center p-4 mb-3 rounded-md border"
  const typeStyle = {
    success: "bg-green-100 border-green-200 text-green-800",
    error: "bg-red-100 border-red-200 text-red-800",
    warning: "bg-yellow-100 border-yellow-200 text-yellow-800",
  }

  return (
    <div className={`${baseStyle} ${typeStyle[type]}`}>
      <span>{message}</span>
      <button
        onClick={() => setVisible(false)}
        className="text-gray-600 hover:text-black"
      >
        ✕
      </button>
    </div>
  )
}

export default function Exercise05() {
  return (
    <div className="w-[500px]">
      <Alert type="success" message="Thêm tài khoản thành công." />
      <Alert type="error" message="Thêm mới tài khoản thất bại." />
      <Alert type="warning" message="Tên không được để trống." />
    </div>
  )
}
