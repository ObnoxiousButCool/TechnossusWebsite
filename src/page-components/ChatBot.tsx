'use client';

import React, { useEffect, useRef, useState } from 'react';
import { SearchBar } from '../../components/SearchBar';

const sans = '"General Sans", system-ui, -apple-system, sans-serif';
const red = '#ED2939';
const black = '#010101';
const darkGray = '#383838';
const darkBg = '#1B1B1B';

interface Message {
  id: string;
  role: 'user' | 'ai';
  text: string;
  followUps?: string[];
}

interface ChatRequest {
  question: string;
  session_id: string | null;
}

interface ChatResponse {
  answer: string;
  sources: {
    chunk_id: string;
    score: number;
    metadata: {
      url: string;
      page_type: string;
      start_word: number;
      end_word: number;
      service_name: string | null;
    };
  }[];
  session_id: string;
  follow_ups: string[];
}

function getAiResponse(request: ChatRequest) {
  return new Promise<ChatResponse>((resolve) => {
    setTimeout(() => {
      resolve({
        answer: `Thanks for asking about "${request.question}". This is a placeholder answer until the chatbot API is connected.`,
        sources: [
          {
            chunk_id: 'demo-chunk-001',
            score: 1,
            metadata: {
              url: '/services/ai-business-transformation',
              page_type: 'service',
              start_word: 0,
              end_word: 200,
              service_name: 'AI Led Business Transformation',
            },
          },
        ],
        session_id: request.session_id ?? `session-${Date.now()}`,
        follow_ups: [
          'Show me relevant case studies',
          'How can we start with AI strategy?',
          'What services support this?',
        ],
      });
    }, 1400);
  });
}

function UserMessage({ text }: { text: string }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'flex-end', width: '100%' }}>
      <div
        style={{
          background: darkGray,
          borderRadius: 37,
          padding: '16px 24px',
          maxWidth: 988,
          fontFamily: sans,
          fontWeight: 500,
          fontSize: 18,
          lineHeight: '24px',
          color: '#FFFFFF',
          textAlign: 'center',
        }}
      >
        {text}
      </div>
    </div>
  );
}

function AIMessage({
  text,
  followUps,
  onFollowUpClick,
  disabled,
}: {
  text: string;
  followUps?: string[];
  onFollowUpClick: (value: string) => void;
  disabled: boolean;
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, maxWidth: 988, width: '100%' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <p
          style={{
            fontFamily: sans,
            fontWeight: 600,
            fontSize: 16,
            lineHeight: '28px',
            color: red,
            margin: 0,
          }}
        >
          TECHNOSSUS AI
        </p>
        <div
          style={{
            fontFamily: sans,
            fontWeight: 500,
            fontSize: 18,
            lineHeight: '24px',
            color: '#FFFFFF',
            whiteSpace: 'pre-wrap',
          }}
        >
          {text}
        </div>
      </div>
      {followUps && followUps.length > 0 && (
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
          {followUps.map((followUp) => (
            <button
              key={followUp}
              type="button"
              disabled={disabled}
              onClick={() => onFollowUpClick(followUp)}
              style={{
                background: darkBg,
                border: 'none',
                borderRadius: 37,
                padding: '12px 20px',
                fontFamily: sans,
                fontWeight: 500,
                fontSize: 16,
                lineHeight: '24px',
                color: '#FFFFFF',
                cursor: disabled ? 'not-allowed' : 'pointer',
                whiteSpace: 'nowrap',
                opacity: disabled ? 0.65 : 1,
              }}
            >
              {followUp}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function TypingIndicator() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 988, width: '100%' }}>
      <p
        style={{
          fontFamily: sans,
          fontWeight: 600,
          fontSize: 16,
          lineHeight: '28px',
          color: red,
          margin: 0,
        }}
      >
        TECHNOSSUS AI
      </p>
      <div style={{ display: 'flex', gap: 6, alignItems: 'center', height: 24 }}>
        <span className="chat-dot" style={{ animationDelay: '0s' }} />
        <span className="chat-dot" style={{ animationDelay: '0.2s' }} />
        <span className="chat-dot" style={{ animationDelay: '0.4s' }} />
      </div>
    </div>
  );
}

export default function ChatBot() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const initialPromptSubmittedRef = useRef(false);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSubmit = async (value: string) => {
    const trimmed = value.trim();
    if (!trimmed || isTyping) return;

    const userMsg: Message = { id: `u-${Date.now()}`, role: 'user', text: trimmed };
    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    try {
      const response = await getAiResponse({ question: trimmed, session_id: sessionId });
      setSessionId(response.session_id);

      const aiMsg: Message = {
        id: `a-${Date.now()}`,
        role: 'ai',
        text: response.answer,
        followUps: response.follow_ups,
      };
      setMessages((prev) => [...prev, aiMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  useEffect(() => {
    if (initialPromptSubmittedRef.current) return;

    initialPromptSubmittedRef.current = true;
    const prompt = new URLSearchParams(window.location.search).get('prompt') ?? '';

    if (prompt.trim()) {
      window.history.replaceState(null, '', window.location.pathname);
      void handleSubmit(prompt);
    }
  }, []);

  return (
    <>
      <style>{`
        @keyframes chatBounce {
          0%, 80%, 100% { transform: translateY(0); opacity: 0.4; }
          40% { transform: translateY(-6px); opacity: 1; }
        }
        .chat-dot {
          display: inline-block;
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #949494;
          animation: chatBounce 1.2s infinite;
        }
      `}</style>

      <div
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 9999,
          background: black,
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            flex: 1,
            overflowY: 'auto',
            padding: 'clamp(48px, 6vw, 80px) clamp(20px, 6vw, 96px) 32px',
            display: 'flex',
            flexDirection: 'column',
            gap: 42,
            minHeight: 0,
          }}
        >
          {messages.map((msg) =>
            msg.role === 'user' ? (
              <UserMessage key={msg.id} text={msg.text} />
            ) : (
              <AIMessage
                key={msg.id}
                text={msg.text}
                followUps={msg.followUps}
                onFollowUpClick={handleSubmit}
                disabled={isTyping}
              />
            )
          )}
          {isTyping && <TypingIndicator />}
          <div ref={bottomRef} />
        </div>

        <div style={{ padding: '0 clamp(20px, 6vw, 96px) 32px', flexShrink: 0 }}>
          <SearchBar
            value={inputValue}
            onChange={setInputValue}
            onSubmit={handleSubmit}
            disabled={isTyping}
          />
        </div>
      </div>
    </>
  );
}
