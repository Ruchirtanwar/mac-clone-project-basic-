import React, { useEffect,useState } from 'react'
import Markdown from 'react-markdown'
import SyntaxHighlighter from 'react-syntax-highlighter';
import { atelierDuneDark } from 'react-syntax-highlighter/dist/esm/styles/hljs';
import MacWindow from './MacWindow'
// import "./note.scss"


const NotesWindow = ({ windowName, setWindowsState }) => {

    const [ markdown, setMarkdown ] = useState(null)

    useEffect(() => {
        fetch("../assets/Notes.txt")
            .then(res => res.text())
            .then(text => setMarkdown(text))
    }, [])

    return (
        <MacWindow windowName={windowName} setWindowsState={setWindowsState} >
            <div className="note-window p-2 h-full overflow-y-auto pb-20 text-[9px] ">
                { markdown ? <SyntaxHighlighter language='typescript' style={atelierDuneDark} >{markdown}</SyntaxHighlighter> : <p>Loading...</p> }
            </div>
        </MacWindow>
    )
}

export default NotesWindow