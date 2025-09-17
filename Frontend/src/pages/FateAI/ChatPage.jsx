import Sidebar from '../../components/FateAI/Sidebar';
import ChatWindow from '../../components/FateAI/ChatWindow';
import '../../styles/FateAI/ChatPage.css';

function ChatPage() {
  return (
    <div className="chat-page">
      <Sidebar />
      <ChatWindow />
    </div>
  );
}

export default ChatPage;