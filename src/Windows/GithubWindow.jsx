
import React from 'react'
import { Link } from "react-router-dom";
import MacWindow from './MacWindow'
import githubdata from '../Github.json'


  const GithubCard = ({ data }) => {
    return (
      <div className="p-4 border  rounded bg-gray-600/20 text-white">
        
        <img src={data.image} alt={data.title} className="w-24 h-24 rounded" />
        
        <h1 className="text-xl font-bold mt-2">{data.title}</h1>
        
        <p className="text-sm opacity-80">{data.description}</p>

        <div className="flex flex-wrap gap-2 mt-2">
          {data.tag.map((elem, indx) => (
            <span 
              key={indx} 
              className="text-xs bg-white/10 px-2 py-1 rounded"
            >
              {elem}
            </span>
          ))}
        </div>

        <div className='links flex gap-4 mt-3'>
         {data.repoLink && (
    <a 
      href={data.repoLink} 
      target="_blank" 
      rel="noopener noreferrer"
      className="underline"
    >
      Repo
    </a>
  )}

  {data.demoLink && (
    <a 
      href={data.demoLink} 
      target="_blank" 
      rel="noopener noreferrer"
      className="underline"
    >
      Demo
    </a>
  )}
        </div>

      </div>
    )
  }
const GithubWindow = ({ windowName, setWindowsState }) => {

  return (
    <MacWindow windowName={windowName} setWindowsState={setWindowsState} >
      <div className="grid grid-cols-2 gap-4 p-4">
        {githubdata.map((item) => (
          <GithubCard key={item.id} data={item} />
        ))}
      </div>
    </MacWindow>
  )
}

export default GithubWindow