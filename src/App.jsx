import { useState } from 'react'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import Header from './Header.jsx'
import ChatInput from './ChatInput.jsx'
import Chat from './Chat.jsx'

function App() {
  const [chats, setChats] = useState([]);

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="card shadow-lg" style={{ width: "400px", height: "600px" }}>

        <Header />

        <div className="card-body overflow-auto bg-white">
          <Chat chats={ chats }/>
        </div>

        <ChatInput setChats={setChats}/>
        
      </div>
    </div>
  )
}

export default App
