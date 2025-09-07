"use client"

import React from "react"

type CartProps = {
  image: string
  title: string
  description: string
  price: string
}

function Cart({ image, title, description, price }: CartProps) {
  return (
    <div className="w-72 rounded-lg border border-gray-200 shadow-sm overflow-hidden bg-white">
      <img src={image} alt={title} className="h-40 w-full object-cover" />
      <div className="p-4">
        <h3 className="text-lg font-semibold">{title}</h3>
        <p className="text-sm text-gray-600 mb-4">{description}</p>
        <div className="flex items-center justify-between">
          <button className="px-3 py-2 rounded-md bg-blue-600 text-white text-sm hover:bg-blue-700">
            Xem chi tiết
          </button>
          <span className="font-medium text-gray-700">{price}</span>
        </div>
      </div>
    </div>
  )
}

export default function Exercise03() {
  return (
    <div className="flex gap-4">
      <Cart
        image="https://cdn.tgdd.vn/Products/Images/44/250192/apple-macbook-air-2018.jpg"
        title="MacBook Air 2018"
        description="The reason I am selling the machine is because it is too much power for what I need"
        price="30.000.000 đ"
      />
      <Cart
        image="https://cdn.tgdd.vn/Products/Images/44/253189/apple-macbook-pro-2019.jpg"
        title="MacBook Pro 2019"
        description="The reason I am selling the machine is because it is too much power for what I need"
        price="30.000.000 đ"
      />
    </div>
  )
}
