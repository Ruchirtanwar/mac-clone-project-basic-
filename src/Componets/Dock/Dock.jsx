import React from "react";

const Dock = ({windowsState, setWindowsState}) => {
  return (
    <div className="flex items-center gap-3 
    bg-white/10 backdrop-blur-md 
    px-6 py-3 rounded-2xl 
    text-2xl absolute top-167.5   text-white left-[50%]  -translate-x-1/2">
  
      <div
  onClick={() => { setWindowsState(state => ({ ...state, githubWindow: true })) }}

      className="icons bg-black p-0.5 rounded-xl">
        <i className="ri-github-fill"></i>
      </div>
      <div 
                      onClick={() => { setWindowsState(state => ({ ...state, notesWindow: true })) }}

      className="icons bg-amber-300 p-0.5 rounded-xl">
        <i className="ri-sticky-note-add-fill"></i>
      </div>
      <div
                      onClick={() => { setWindowsState(state => ({ ...state, resumeWindow: true })) }}

      className="icons bg-red-500 p-0.5 rounded-xl">
        <i className="ri-file-pdf-2-fill"></i>
      </div>
      <div
       onClick={()=>{window.open("https://calendar.google.com/","_blank")}}
      className="icons bg-blue-500 p-0.5 rounded-xl">
        <i className="ri-calendar-2-fill"></i>
      </div>
      <div 
        onClick={() => { setWindowsState(state => ({ ...state, spotifyWindow: true })) }}
      className="icons">
        <i className="ri-spotify-fill"></i>
      </div>
      <div 
       onClick={()=>{window.open("mailto:tanwarrt114123@gmail.com","_blank")}}
       className="icons">
        <i className="ri-mail-ai-line"></i>
      </div>
      <div  
       onClick={()=>{window.open("https://www.linkedin.com/in/ruchir-tanwar","_blank")}}
      className="icons">
        <i className="ri-links-fill"></i>
      </div>
      <div 
        onClick={() => { setWindowsState(state => ({ ...state, cliWindow: true })) }}
      className="icons">
        <i className="ri-clipboard-line"></i>
      </div>
    </div>
  );
};

export default Dock;
