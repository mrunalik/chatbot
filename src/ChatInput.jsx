import { useState } from 'react';
import { getBotReply } from './HuggingFace.js';

export default function ChatInput({ setChats }) {

    const [isbuttonDisable, setIsButtonDisable] = useState(true);

    function handleSubmit(e) {
        e.preventDefault();
        const formData = new FormData(e.target);
        const values = Object.fromEntries(formData.entries());
        setChats(prev => [
            ...prev,
            {
                id: prev.length + 1,
                sender: "user",
                message: values.message
            },
            {
                id: prev.length + 2,
                sender: "bot",
                message: "" // Placeholder for bot's reply
            }
        ]);
        //reset the form
        e.target.reset();

        setIsButtonDisable(true);
        //  setIsLoading(true);
        getBotReply(values.message).then(response => {
            setChats(prevChats => {
                // Copy the array
                const updated = [...prevChats];
                // Find the last item (the placeholder bot bubble you just added)
                const lastIndex = updated.length - 1;
                // Replace its message
                updated[lastIndex] = { ...updated[lastIndex], message: response };
                return updated;
            });
        });
    }

    function checkTheInputContent(e) {
        setIsButtonDisable(e.target.value.trim() === "");
    }

    return (
        <form onSubmit={handleSubmit} className="card-footer d-flex">
            <input onChange={checkTheInputContent} type="text" name="message" className="form-control me-2" placeholder="Type a message..." />
            <button className="btn btn-primary" disabled={isbuttonDisable}>
                Send
            </button>
        </form>
    )
}