import "./ChatWindow.css";
import Chat from "./Chat.jsx";
import { MyContext } from "./MyContext.jsx";
import { useContext, useState, useEffect } from "react";

function ChatWindow() {
    const { prompt, setPrompt, reply, setReply, currThreadId, setPrevChats, setNewChat } = useContext(MyContext);
    const [loading, setLoading] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    const getReply = async () => {
        const currentPrompt = prompt.trim();
        if (!currentPrompt) return;

        setLoading(true);
        setNewChat(false);
        setPrompt("");

        
        setPrevChats(prev => [
            ...prev,
            { role: "user", content: currentPrompt }
        ]);

        const options = {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                message: currentPrompt,
                threadId: currThreadId
            })
        };

        try {
            const response = await fetch("/api/chat", options);

            if (!response.ok) {
                throw new Error(`Server error: ${response.status}`);
            }

            const res = await response.json();
            setReply(res.reply);

            
            setPrevChats(prev => [
                ...prev,
                { role: "assistant", content: res.reply }
            ]);
        } catch (err) {
            console.error("Chat error:", err);
        } finally {
            setLoading(false);
        }
    };


    // useEffect(() => {
    //     if (prompt && reply) {
    //         setPrevChats(prev => [
    //             ...prev,
    //             {
    //                 role: "user",
    //                 content: prompt
    //             },
    //             {
    //                 role: "assistant",
    //                 content: reply
    //             }
    //         ]);
    //     }
    //     setPrompt("");
    // }, [reply]);

    const handleProfileClick = () => {
        setIsOpen(!isOpen);
    }

    return (
        <div className="ChatWindow">
            <div className="navbar">
                <span>PraxAI <i className="fa-solid fa-angle-down"></i></span>
                <div className="userIconDiv" onClick={handleProfileClick}>
                    <span className="userIcon"><i className="fa-solid fa-user"></i></span>
                </div>
            </div>

            {
                isOpen &&
                <div className="dropDown">
                    <div className="dropDownItem"><i className="fa-solid fa-gear"></i>Settings</div>
                    <div className="dropDownItem"><i className="fa-solid fa-circle-up"></i>Upgrade Plan</div>
                    <div className="dropDownItem"><i className="fa-solid fa-right-from-bracket"></i>Log out</div>
                </div>
            }

            <Chat loading={loading} />

            <div className="chatInput">
                <div className="inputBox">
                    <input
                        placeholder="Ask anything!"
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' ? getReply() : null}
                    />
                    <div id="submit" onClick={getReply}>
                        <i className="fa-solid fa-paper-plane"></i>
                    </div>
                </div>
                <p className="info">PraxAI can make mistakes. Check important info. See cookie preferences.</p>
            </div>
        </div>
    );
}

export default ChatWindow;
