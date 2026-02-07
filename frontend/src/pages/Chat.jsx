import React, { useState, useEffect, useRef } from 'react';
import { Send, Bot, User, Clock, Mail } from 'lucide-react';
import { mockChatMessages, mockUser } from '../data/mock';

const Chat = () => {
  const [messages, setMessages] = useState(mockChatMessages);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    // Add user message
    const userMessage = {
      id: messages.length + 1,
      messageContent: inputMessage,
      senderType: 'USER',
      timestamp: new Date().toISOString(),
      isRead: true
    };

    setMessages([...messages, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const aiMessage = {
        id: messages.length + 2,
        messageContent: generateAIResponse(inputMessage),
        senderType: 'AI',
        timestamp: new Date().toISOString(),
        isRead: true
      };
      setMessages(prev => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const generateAIResponse = (question) => {
    const lowerQuestion = question.toLowerCase();
    
    if (lowerQuestion.includes('experience') || lowerQuestion.includes('work')) {
      return "I have over 5 years of experience as a Full-Stack Developer, working with companies like Tech Innovations Inc. and Digital Solutions Corp. I specialize in building scalable enterprise applications using modern technologies.";
    } else if (lowerQuestion.includes('skills') || lowerQuestion.includes('technology')) {
      return "I'm proficient in a wide range of technologies including Java, Spring Boot, React, Angular, Node.js, Python, and various databases. I also have experience with cloud platforms like AWS and containerization with Docker and Kubernetes.";
    } else if (lowerQuestion.includes('project')) {
      return "I've worked on various projects including e-commerce platforms, healthcare management systems, real-time analytics dashboards, and AI-powered applications. You can check out my Projects page for detailed information about each project.";
    } else if (lowerQuestion.includes('contact') || lowerQuestion.includes('hire')) {
      return "I'm currently available for new opportunities! You can reach me at john.anderson@portfolio.com or use the contact form on the Get In Touch page. I'd love to discuss how I can contribute to your team.";
    } else {
      return "Thank you for your question! I'm an AI assistant here to help you learn more about my portfolio. Feel free to ask about my experience, skills, projects, or how to get in touch. For more detailed information, please visit the respective pages or use the contact form.";
    }
  };

  const quickTips = [
    "What's your experience?",
    "Tell me about your skills",
    "Show me your projects",
    "How can I contact you?"
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-white py-12 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 text-center mb-4">Chat Assistant</h1>
          <p className="text-xl text-gray-600 text-center">Ask me anything about my portfolio</p>
        </div>
      </section>

      {/* Chat Section */}
      <section className="py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Chat Window */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                {/* Chat Header */}
                <div className="bg-gray-900 text-white p-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                      <Bot className="h-6 w-6 text-gray-900" />
                    </div>
                    <div>
                      <h3 className="font-semibold">Portfolio Assistant</h3>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                        <span className="text-xs text-gray-300">Online</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Messages */}
                <div className="h-[500px] overflow-y-auto p-6 space-y-4 bg-gray-50">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${message.senderType === 'USER' ? 'justify-end' : 'justify-start'} animate-fadeIn`}
                    >
                      <div className={`flex items-start space-x-2 max-w-[75%] ${
                        message.senderType === 'USER' ? 'flex-row-reverse space-x-reverse' : ''
                      }`}>
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                          message.senderType === 'USER' ? 'bg-gray-900' : 'bg-gray-200'
                        }`}>
                          {message.senderType === 'USER' ? (
                            <User className="h-5 w-5 text-white" />
                          ) : (
                            <Bot className="h-5 w-5 text-gray-700" />
                          )}
                        </div>
                        <div>
                          <div className={`rounded-lg p-4 ${
                            message.senderType === 'USER'
                              ? 'bg-gray-900 text-white'
                              : 'bg-white text-gray-900 border border-gray-200'
                          }`}>
                            <p className="text-sm">{message.messageContent}</p>
                          </div>
                          <div className="flex items-center space-x-1 mt-1 text-xs text-gray-500">
                            <Clock className="h-3 w-3" />
                            <span>{new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  {isTyping && (
                    <div className="flex justify-start">
                      <div className="flex items-start space-x-2">
                        <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                          <Bot className="h-5 w-5 text-gray-700" />
                        </div>
                        <div className="bg-white border border-gray-200 rounded-lg p-4">
                          <div className="flex space-x-2">
                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  <div ref={messagesEndRef} />
                </div>

                {/* Input */}
                <form onSubmit={handleSendMessage} className="p-4 bg-white border-t border-gray-200">
                  <div className="flex space-x-2">
                    <input
                      type="text"
                      value={inputMessage}
                      onChange={(e) => setInputMessage(e.target.value)}
                      placeholder="Type your message..."
                      className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                    />
                    <button
                      type="submit"
                      className="px-6 py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors flex items-center space-x-2 font-medium"
                    >
                      <Send className="h-5 w-5" />
                    </button>
                  </div>
                </form>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Profile Card */}
              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
                <div className="text-center mb-4">
                  <img
                    src={mockUser.profileImageUrl}
                    alt={mockUser.fullName}
                    className="w-20 h-20 rounded-full mx-auto mb-3 border-2 border-gray-200"
                  />
                  <h3 className="font-bold text-gray-900">{mockUser.fullName}</h3>
                  <p className="text-sm text-gray-600">Full-Stack Developer</p>
                </div>
                <button className="w-full bg-gray-900 text-white py-2 rounded-lg hover:bg-gray-800 transition-colors flex items-center justify-center space-x-2 text-sm font-medium">
                  <Mail className="h-4 w-4" />
                  <span>Send Email</span>
                </button>
              </div>

              {/* Quick Tips */}
              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
                <h3 className="font-bold text-gray-900 mb-4">Quick Tips</h3>
                <div className="space-y-2">
                  {quickTips.map((tip, idx) => (
                    <button
                      key={idx}
                      onClick={() => setInputMessage(tip)}
                      className="w-full text-left px-4 py-2 bg-gray-50 hover:bg-gray-100 rounded-lg text-sm text-gray-700 transition-colors"
                    >
                      {tip}
                    </button>
                  ))}
                </div>
              </div>

              {/* Info */}
              <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                <h3 className="font-bold text-gray-900 mb-2">About This Chat</h3>
                <p className="text-sm text-gray-600">
                  This AI-powered assistant can answer questions about my experience, skills, projects, and availability.
                  For detailed discussions, please use the contact form.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Chat;