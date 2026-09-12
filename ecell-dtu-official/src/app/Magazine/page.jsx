"use client"
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'
import Image from "next/image"
import New from "../../components/New"

export default function page() {
  return (
    <div id='main'>
      {/* <New /> */}
      <App />
    </div>
  )
}
