import { useRef, useEffect } from "react";
import ReactMarkdown from "react-markdown";

export default function Chat(props) {

    const { chats } = props;
    const endRef = useRef(null);

    // runs every time chats changes
    useEffect(() => { 
        endRef.current?.scrollIntoView({ behavior: "smooth" }); 
    }, [chats]);

    function Spinner() {
        return (
            <div className="spinner">
                <div className="dot"></div>
                <div className="dot"></div>
                <div className="dot"></div>
            </div>
        )
    }

    return (
        <>
            {
                chats.map((chat, index) => (
                    <div ref={endRef} className={`d-flex justify-content-${chat.sender == 'user' ? 'end' : 'start'} mb-2`} key={index}>
                        <div className={`p-2 rounded text-white bg-${chat.sender == 'user' ? 'secondary' : 'primary'}`} style={{ maxWidth: "75%" }}>
                            {chat.message == '' ? Spinner() : <ReactMarkdown>{chat.message}</ReactMarkdown> }
                        </div>
                    </div>
                ))
            }
        </>
    )
}