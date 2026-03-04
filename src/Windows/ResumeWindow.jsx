import React from 'react'
import MacWindow from './MacWindow'
import resume from '../assets/resume.pdf'

const ResumeWindow = ({ windowName, setWindowsState }) => {
    return (
        <MacWindow windowName={windowName} setWindowsState={setWindowsState}  >
           <div className="w-full h-full bg-neutral-900 overflow-auto p-2">

                <embed  className="w-full h-56 rounded-md" src={resume} ></embed>
            </div>
        </MacWindow>
    )
}

export default ResumeWindow