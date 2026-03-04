
import React, { useState } from 'react'
import { Rnd } from 'react-rnd'

const MacWindow = ({ children, width = "40vw", height = "40vh", windowName, setWindowsState }) => {
  return (
<Rnd
  default={{
    x: 0,
    y: 0,
    width: 520,
    height: 340,
  }}
  className='bg-black font-sans rounded overflow-hidden'
>
  {/* Top Bar (NOT scrollable) */}
  <div className='flex gap-1 p-1.5 border-b border-white/10 items-center'>
    <div onClick={() => setWindowsState(state => ({ ...state, [windowName]: false }))}   className='bg-red-500 rounded-full w-2.5 h-2.5 hover:cursor-default'></div>
    <div className='bg-yellow-500 rounded-full w-2.5 h-2.5'></div>
    <div className='bg-green-500 rounded-full w-2.5 h-2.5'></div>
    <p className='text-white text-[10px] pl-1.5'>Ruchirtanwar-zsh</p>
  </div>


  {/* Scrollable Area */}
  {/* basically this  customscrollbar is for scrollabar bar prpoerties   */}
  <div className=' overflow-y-auto overflow-x-hidden customScrollbar'>
    <div className='pt-4 px-4 text-white'>
      {children}
    </div>
  </div>
</Rnd>
      )
}

export default MacWindow