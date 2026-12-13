import "./Chat.css";
import { useContext, useState, useEffect, useRef } from "react";
import { MyContext } from "./MyContext";
import ReactMarkdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github-dark.css";
import { RingLoader } from "react-spinners";

function Chat({ loading }) {
    const { newChat, prevChats, reply } = useContext(MyContext);

    const [latestReply, setLatestReply] = useState(null);

    const chatEndRef = useRef(null);

    const scrollToBottom = () => {
        chatEndRef.current?.scrollIntoView({ behavior: "instant" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [prevChats, latestReply, loading]);

    useEffect(() => {
        if (!reply || !prevChats?.length) {
            setLatestReply(null);
            return;
        }

        const content = reply.split(" ");
        let idx = 0;

        setLatestReply("");

        const interval = setInterval(() => {
            setLatestReply(content.slice(0, idx + 1).join(" "));

            idx++;

            if (idx >= content.length) {
                clearInterval(interval);
            }
        }, 40);

        return () => clearInterval(interval);

    }, [prevChats, reply]);

    return (
        <>
            {newChat && <h1>Start a New Chat!</h1>}

            <div className="chats">

                {prevChats?.map((chat, idx) => {

                    const isLatestAssistant =
                        chat.role === "assistant" &&
                        idx === prevChats.length - 1;

                    return (
                        <div
                            className={chat.role === "user" ? "userDiv" : "gptDiv"}
                            key={idx}
                        >

                            {chat.role === "user" ? (

                                <p className="userMessage">
                                    {chat.content}
                                </p>

                            ) : (

                                <ReactMarkdown rehypePlugins={[rehypeHighlight]}>
                                    {isLatestAssistant && latestReply !== null
                                        ? latestReply
                                        : chat.content}
                                </ReactMarkdown>

                            )}

                        </div>
                    );
                })}

                {loading && (
                    <div className="gptDiv">
                        <RingLoader
                            color="#36d7b7"
                            loading={loading}
                            size={35}
                        />
                    </div>
                )}

                <div ref={chatEndRef} />

            </div>
        </>
    );
}

export default Chat;