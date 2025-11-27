import React, { useState } from 'react';
import './ChatWindow.css';
import Chat from './Chat';
import { MyContext } from './MyContext';
import { useContext  , useEffect} from 'react';
import {ClimbingBoxLoader} from 'react-spinners';

function ChatWindow  ()  {
    const {prompt , setPrompt , reply , setReply , currThreadId , setPrevChats, setNewChats} = useContext(MyContext);
    const [loading , setLoading] = useState(false);

    const getReply = async()=>{
        setLoading(true);
        console.log("message", prompt , "threadId" , currThreadId);
        const options = {
            method : 'POST',
            headers:{
                "Content-Type" : "application/json",
            }, 
           body: JSON.stringify({
             message: prompt,
               threadId: currThreadId
           })
        };
        try{
          const response =  await fetch('http://localhost:8080/api/chat' , options);
          const res = await response.json();
          console.log(res);
          setReply(res.reply);
        } catch(err){
            console.log(err);
        }
        setLoading(false);
    }

      // Append new chats to prevChats

           useEffect(() => {
        if(prompt && reply) {
            setPrevChats(prevChats => (
                [...prevChats, {
                    role: "user",
                    content: prompt
                },{
                    role: "assistant",
                    content: reply
                }]
            ));
        }

        setPrompt("");
    }, [reply]);


    const handleProfileClick = () => {
        setIsOpen(!isOpen);
    }


    return (
        <div className='chatwindow'>
            <div className="navbar">
                <span>
                    AstroMind <i className="fa-solid fa-chevron-down"></i>
                </span>

                <div className="userIconDiv">
                   <span className='userIcon'> <i className="fa-solid fa-user"></i> </span>
                </div>
            </div>
           <Chat></Chat>
           <ClimbingBoxLoader color='#0000FF' loading={loading}></ClimbingBoxLoader>  
           <div className='chatInput'>
                <div className="inputBox">
                  <input placeholder='Ask anything'
                  value = {prompt}
                  onChange={(e)=> setPrompt(e.target.value)}
                  onKeyDown={(e)=> e.key === 'Enter' ? getReply() : ''}
                  ></input>
                  <div id='submit' onClick={getReply}><i className="fa-solid fa-paper-plane"></i></div>
                </div>
             <p className='info'>AstroMind can make mistakes. Check important info. See Cookie Preferences.</p>
           </div>
        </div>
    );
}

export default ChatWindow;



