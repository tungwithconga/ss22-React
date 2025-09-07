"use client"

import React from "react"

export default function Inputs() {
  return (
    <div className="flex flex-col gap-4 w-96">
      <input
        type="text"
        placeholder="Input cỡ lớn"
        className="w-full rounded-md border border-gray-300 px-4 py-3 text-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <input
        type="text"
        placeholder="Input cỡ trung bình"
        className="w-full rounded-md border border-gray-300 px-3 py-2 text-base focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <input
        type="text"
        placeholder="Input cỡ bé"
        className="w-full rounded-md border border-gray-300 px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>
  )
}
