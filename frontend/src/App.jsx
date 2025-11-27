
import reactLogo from './assets/react.svg'
import SideBar from './SideBar.jsx';
import ChatWindow from './ChatWindow.jsx';
import { MyContext } from './MyContext.jsx';
import { useState } from 'react';
import {v1 as uuidv1} from 'uuid';

import './App.css'

function App() {
  const [prompt , setPrompt] = useState("")
  const [reply , setReply] = useState(null)
  const [currThreadId , setCurrThreadId] = useState(uuidv1());
  const [ prevChats , setPrevChats ] = useState([]);
  const [ newChats , setNewChats ] = useState(true);
  const [allThreads, setAllThreads] = useState([]);


  const providervalues = {
    prompt , setPrompt,
    reply , setReply , 
    currThreadId , setCurrThreadId,
    newChats , setNewChats,
    prevChats , setPrevChats ,
      allThreads, setAllThreads
 }
   
    

  return (
   <div className='app'>
    <MyContext.Provider value={providervalues}>
       <SideBar></SideBar>
        <ChatWindow></ChatWindow>
    </MyContext.Provider>
   </div>
  )
}

export default App;
