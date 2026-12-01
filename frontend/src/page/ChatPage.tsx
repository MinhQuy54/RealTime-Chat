import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { clearAuthTokens } from "../api/auth";
import {
    Search,
    Send,
    Smile,
    Paperclip,
    MoreVertical,
    Phone,
    Video,
    LogOut
} from "lucide-react";


const MOCK_CONVERSATIONS = [
    {
        id: "1",
        name: "James Calzoni",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=James",
        lastMessage: "You: Last updates for this project",
        time: "11:15",
        unread: 3,
        online: true,
    },
    {
        id: "2",
        name: "Annual Meeting Group",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Meeting",
        lastMessage: "Jane: See you guys there!",
        time: "10:45",
        unread: 0,
        online: false,
    },
    {
        id: "3",
        name: "BN News Channel",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=News",
        lastMessage: "Cutting-edge features are live...",
        time: "Yesterday",
        unread: 0,
        online: true,
    },
];

const MOCK_MESSAGES = [
    { id: "1", senderId: "other", text: "Xin chào! Bạn đã chuẩn bị báo cáo dự án RealTimeChat chưa?", time: "11:10" },
    { id: "2", senderId: "me", text: "Mình vừa hoàn thành xong phần Auth (Login & Register) rồi nè!", time: "11:12" },
    { id: "3", senderId: "other", text: "Tuyệt vời quá! Giờ làm tiếp phần giao diện nhắn tin đúng không?", time: "11:14" },
    { id: "4", senderId: "me", text: "Đúng rồi, mình đang lên giao diện Chat đây 😄", time: "11:15" },
];

export default function ChatPage() {
    const { user, setUser } = useAuth();
    const navigate = useNavigate();

    const [activeChat, setActiveChat] = useState(MOCK_CONVERSATIONS[0]);
    const [messages, setMessages] = useState(MOCK_MESSAGES);
    const [inputMessage, setInputMessage] = useState("");

    const handleSendMessage = (e: React.FormEvent) => {
        e.preventDefault();
        if (!inputMessage.trim()) return;

        const newMessage = {
            id: Date.now().toString(),
            senderId: "me",
            text: inputMessage.trim(),
            time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        };

        setMessages((prev) => [...prev, newMessage]);
        setInputMessage("");
    };

    const handleLogout = () => {
        clearAuthTokens();
        setUser(null);
        navigate("/login");
    };

    return (
        <div className="chat-container">
            <div className="chat-sidebar">
                <div className="p-3 border-bottom d-flex align-items-center justify-content-between">
                    <div className="d-flex align-items-center gap-2">
                        <img
                            src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.username || "Admin"}`}
                            alt="avatar"
                            className="rounded-circle border"
                            width="40"
                            height="40"
                        />
                        <div>
                            <h6 className="mb-0 fw-bold">{user?.username || "Người dùng"}</h6>
                            <span className="text-success small">● Đang hoạt động</span>
                        </div>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="btn btn-sm btn-outline-danger border-0 p-1"
                        title="Đăng xuất"
                    >
                        <LogOut size={18} />
                    </button>
                </div>
                <div className="p-3">
                    <div className="input-group bg-light rounded-3 px-2 py-1 border">
                        <span className="input-group-text bg-transparent border-0 text-muted p-1">
                            <Search size={18} />
                        </span>
                        <input
                            type="text"
                            className="form-control bg-transparent border-0 shadow-none ps-2"
                            placeholder="Tìm kiếm đoạn chat..."
                        />
                    </div>
                </div>

                <div className="flex-grow-1 overflow-auto px-2">
                    {MOCK_CONVERSATIONS.map((chat) => (
                        <div
                            key={chat.id}
                            onClick={() => setActiveChat(chat)}
                            className={`chat-item d-flex align-items-center gap-3 p-2 mb-1 ${activeChat.id === chat.id ? "active" : ""
                                }`}
                        >
                            <div className="position-relative">
                                <img
                                    src={chat.avatar}
                                    alt={chat.name}
                                    className="rounded-circle border"
                                    width="48"
                                    height="48"
                                />
                                {chat.online && (
                                    <span className="position-absolute bottom-0 end-0 bg-success border border-white rounded-circle p-1" />
                                )}
                            </div>
                            <div className="flex-grow-1 min-w-0">
                                <div className="d-flex justify-content-between align-items-center mb-1">
                                    <span className="fw-semibold text-truncate">{chat.name}</span>
                                    <small className="text-muted">{chat.time}</small>
                                </div>
                                <div className="d-flex justify-content-between align-items-center">
                                    <small className="text-muted text-truncate pe-2">{chat.lastMessage}</small>
                                    {chat.unread > 0 && (
                                        <span className="badge bg-primary rounded-pill">{chat.unread}</span>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="chat-main">

                <div className="bg-white px-4 py-3 border-bottom d-flex align-items-center justify-content-between">
                    <div className="d-flex align-items-center gap-3">
                        <img
                            src={activeChat.avatar}
                            alt={activeChat.name}
                            className="rounded-circle border"
                            width="44"
                            height="44"
                        />
                        <div>
                            <h6 className="mb-0 fw-bold">{activeChat.name}</h6>
                            <small className="text-muted">
                                {activeChat.online ? "Đang trực tuyến" : "Ngoại tuyến"}
                            </small>
                        </div>
                    </div>
                    <div className="d-flex align-items-center gap-2 text-muted">
                        <button className="btn btn-light rounded-circle p-2"><Phone size={18} /></button>
                        <button className="btn btn-light rounded-circle p-2"><Video size={18} /></button>
                        <button className="btn btn-light rounded-circle p-2"><MoreVertical size={18} /></button>
                    </div>
                </div>

                <div className="chat-messages">
                    {messages.map((msg) => (
                        <div
                            key={msg.id}
                            className={`message-bubble ${msg.senderId === "me" ? "message-mine" : "message-other"
                                }`}
                        >
                            <div>{msg.text}</div>
                            <div className="message-time">{msg.time}</div>
                        </div>
                    ))}
                </div>

                <div className="bg-white p-3 border-top">
                    <form onSubmit={handleSendMessage} className="d-flex align-items-center gap-2">
                        <button type="button" className="btn btn-light rounded-circle p-2 text-muted">
                            <Paperclip size={18} />
                        </button>
                        <button type="button" className="btn btn-light rounded-circle p-2 text-muted">
                            <Smile size={18} />
                        </button>
                        <input
                            type="text"
                            className="form-control bg-light border-0 shadow-none px-3 py-2"
                            placeholder="Nhập tin nhắn..."
                            value={inputMessage}
                            onChange={(e) => setInputMessage(e.target.value)}
                        />
                        <button
                            type="submit"
                            className="btn btn-dark rounded-circle p-2 d-flex align-items-center justify-content-center"
                            style={{ width: "40px", height: "40px" }}
                            disabled={!inputMessage.trim()}
                        >
                            <Send size={18} />
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}    