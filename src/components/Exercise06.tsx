"use client"

import React from "react"

type SpinnerProps = {
  color: string
}

function Spinner({ color }: SpinnerProps) {
  return (
    <div
      className={`w-10 h-10 border-4 border-${color}-500 border-t-transparent rounded-full animate-spin`}
    ></div>
  )
}

export default function Exercise06() {
  return (
    <div className="flex flex-col gap-4 items-center">
      <Spinner color="blue" />
      <Spinner color="gray" />
      <Spinner color="green" />
    </div>
  )
}
