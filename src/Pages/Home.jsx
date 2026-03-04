import React, { useState } from 'react'
import Dock from '../Componets/Dock/Dock'
import Navbar from '../Componets/Navbar/Navbar'
import GithubWindow from '../Windows/GithubWindow'
import NotesWindow from '../Windows/NotesWindow'
import ResumeWindow from '../Windows/ResumeWindow'
import SpotifyWindow from '../Windows/SpotifyWindow'
import CliWindow from '../Windows/CliWindow'

const Home = () => {
   const [windowsState, setWindowsState] = useState({
    githubWindow: false,
    notesWindow: false,
    resumeWindow: false,
    spotifyWindow: false,
    cliWindow: false
  })
  return (
    <div className=''>
        <Navbar/>
 <Dock windowsState={windowsState} setWindowsState={setWindowsState} />
      { windowsState.githubWindow && <GithubWindow windowName="githubWindow" setWindowsState={setWindowsState} />}
      { windowsState.notesWindow && <NotesWindow windowName="notesWindow" setWindowsState={setWindowsState} />}
      { windowsState.resumeWindow && <ResumeWindow windowName="resumeWindow" setWindowsState={setWindowsState} />}
      { windowsState.spotifyWindow && <SpotifyWindow windowName="spotifyWindow" setWindowsState={setWindowsState} />}
      { windowsState.cliWindow && <CliWindow windowName="cliWindow" setWindowsState={setWindowsState} />}
    </div>
  )
}

export default Home