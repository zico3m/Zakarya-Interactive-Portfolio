import { useEffect, useRef, useState } from 'react'

type ChatWidgetProps = {
  lang: 'ar' | 'en'
}

type Message = {
  id: string
  role: 'user' | 'assistant'
  content: string
  isError?: boolean
  retryQuestion?: string
  timestamp: number
}
const API_URL = 'https://zakarya-ai-assistant.onrender.com/api/ask'
/* ====================================== */
/* AI Brain Icon (reusable)               */
/* ====================================== */

function AiIcon({ className = 'h-7 w-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {/* Brain outline */}
      <path d="M12 5a3 3 0 0 0-3 3v.5A2.5 2.5 0 0 0 6.5 11v1A2.5 2.5 0 0 0 9 14.5V15a3 3 0 0 0 3 3 3 3 0 0 0 3-3v-.5a2.5 2.5 0 0 0 2.5-2.5v-1A2.5 2.5 0 0 0 15 8.5V8a3 3 0 0 0-3-3Z" />
      {/* Circuit nodes */}
      <circle cx="12" cy="9" r="1" fill="currentColor" />
      <circle cx="9.5" cy="12.5" r="0.8" fill="currentColor" />
      <circle cx="14.5" cy="12.5" r="0.8" fill="currentColor" />
      {/* Sparkles */}
      <path d="M19 3v2M19 7v2M17 5h2M21 5h-2" />
      <path d="M5 17v1.5M5 20.5V22M3.5 19h1.5M6.5 19h1.5" />
    </svg>
  )
}

export default function ChatWidget({ lang }: ChatWidgetProps) {
  /* ====================================== */
  /* States                                 */
  /* ====================================== */

  const [isOpen, setIsOpen] = useState(false)
  const [sessionId] = useState<string>(() => crypto.randomUUID())
  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState<Message[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [hasUnread, setHasUnread] = useState(false)
  const [showScrollDown, setShowScrollDown] = useState(false)
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const messagesEndRef = useRef<HTMLDivElement>(null)
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)
  const abortRef = useRef<AbortController | null>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)

  const isRTL = lang === 'ar'

  /* ====================================== */
  /* Suggested Questions                    */
  /* ====================================== */

  const suggestedQuestions = isRTL
    ? [
        { icon: '🎓', label: 'ما معدله وترتيبه الجامعي؟', question: 'ما هو معدل زكريا التراكمي وترتيبه في بكالوريوس تقنية المعلومات؟' },
        { icon: '🤖', label: 'مشروع تخرجه وميزاته', question: 'ما هو مشروع تخرج زكريا، وما أبرز ميزاته، وكم الدرجة التي حصل عليها فيه، وما مصدر هذه المعلومات؟' },
        { icon: '📜', label: 'ما الشهادات المهنية التي يملكها؟', question: 'ما هي الشهادات المهنية والدورات التي حصل عليها زكريا؟' },
        { icon: '🧭', label: 'ما أهدافه المهنية القادمة؟', question: 'ما هي أهداف زكريا المهنية وطموحاته المستقبلية؟' },
        { icon: '📬', label: 'كيف يمكن التواصل معه؟', question: 'كيف يمكن التواصل مع زكريا والاطلاع على حساباته؟' },
      ]
    : [
        { icon: '🎓', label: 'What are his GPA and ranking?', question: 'What is Zakarya\'s GPA and class ranking in his IT degree?' },
        { icon: '📜', label: 'What certifications does he hold?', question: 'What professional certifications has Zakarya earned?' },
        { icon: '🤖', label: 'Graduation project, features, grade & source', question: "What is Zakarya's graduation project, what are its main features, what grade did he receive, and what is the source of this information?" },
        { icon: '🧭', label: 'What are his career goals?', question: 'What are Zakarya\'s career goals and future plans?' },
        { icon: '📬', label: 'How can I contact him?', question: 'How can I reach Zakarya and view his profiles?' },
      ]

  /* ====================================== */
  /* Auto Scroll to Bottom                  */
  /* ====================================== */


  function ChatBubbleIcon({ className = 'h-7 w-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {/* Speech bubble */}
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      {/* Three dots inside */}
      <circle cx="8.5" cy="11.5" r="1" fill="currentColor" stroke="none" />
      <circle cx="12" cy="11.5" r="1" fill="currentColor" stroke="none" />
      <circle cx="15.5" cy="11.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'end',
      })
    }
  }, [messages, isLoading, isOpen])

  /* ====================================== */
  /* Focus Input on Open + Clear Unread     */
  /* ====================================== */

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => inputRef.current?.focus(), 120)
      return () => clearTimeout(timer)
    }
    setHasUnread(false)
  }, [isOpen])

  /* ====================================== */
  /* Escape Key to Close                    */
  /* ====================================== */

  useEffect(() => {
    if (!isOpen) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false)
        buttonRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [isOpen])

  /* ====================================== */
  /* Abort Fetch on Unmount                 */
  /* ====================================== */

  useEffect(() => {
    return () => abortRef.current?.abort()
  }, [])

  /* ====================================== */
  /* Scroll Detection                       */
  /* ====================================== */

  const handleScroll = () => {
    const el = scrollContainerRef.current
    if (!el) return
    const distance = el.scrollHeight - el.scrollTop - el.clientHeight
    setShowScrollDown(distance > 100)
  }

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'end',
    })
  }

  /* ====================================== */
  /* Send Message                           */
  /* ====================================== */
const handleSend = async (suggestedQuestion?: string) => {
    const question = (suggestedQuestion ?? message).trim()
    if (!question || isLoading) return

    const userMsg: Message = {
      id: crypto.randomUUID(),
      role: 'user',
      content: question,
      timestamp: Date.now(),
    }

    setMessages((prev) => [...prev, userMsg])
    setMessage('')
    if (inputRef.current) inputRef.current.style.height = 'auto'
    setIsLoading(true)

    abortRef.current?.abort()
    const controller = new AbortController()
    abortRef.current = controller
    const timeoutId = setTimeout(() => controller.abort('timeout'), 65000)

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question, session_id: sessionId }),
        signal: controller.signal,
      })

      if (!response.ok) {
        if (response.status === 429) {
          throw new Error('rate_limit')
        }
        throw new Error(`API request failed (${response.status})`)
      }

      const data: unknown = await response.json()
      if (
        typeof data !== 'object' ||
        data === null ||
        !('answer' in data) ||
        typeof data.answer !== 'string'
      ) {
        throw new Error('Invalid API response')
      }

      const assistantMsg: Message = {
        id: crypto.randomUUID(),
        role: 'assistant',
        content: data.answer,
        timestamp: Date.now(),
      }
      setMessages((prev) => [...prev, assistantMsg])
      if (!isOpen) setHasUnread(true)
    } catch (error) {
      const isTimeout = controller.signal.reason === 'timeout'
      if (!isTimeout && (error as Error).name === 'AbortError') return
      console.error('Chat error:', error)

      const isRateLimit = (error as Error).message === 'rate_limit'
      const errorMsg: Message = {
        id: crypto.randomUUID(),
        role: 'assistant',
        content: isRateLimit
          ? isRTL
            ? 'أرسلت عدة طلبات بسرعة. يرجى الانتظار دقيقة ثم المحاولة.'
            : 'Too many requests. Please wait a minute and try again.'
          : isTimeout
            ? isRTL
              ? 'السيرفر يستغرق وقتاً للاستيقاظ. يرجى المحاولة مرة أخرى الآن.'
              : 'The server is waking up and took too long. Please try again.'
            : isRTL
              ? 'تعذر الاتصال بالمساعد حاليًا. يرجى المحاولة لاحقًا.'
              : 'Unable to connect to the assistant. Please try again later.',
        isError: true,
        retryQuestion: question,
        timestamp: Date.now(),
      }
      setMessages((prev) => [...prev, errorMsg])
      if (!isOpen) setHasUnread(true)
    } finally {
      clearTimeout(timeoutId)
      setIsLoading(false)
    }
  }

  /* ====================================== */
  /* Keyboard Handling                      */
  /* ====================================== */

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLTextAreaElement>
  ) => {
    if (
      event.key === 'Enter' &&
      !event.shiftKey &&
      !event.nativeEvent.isComposing
    ) {
      event.preventDefault()
      void handleSend()
    }
  }

  /* ====================================== */
  /* Auto-resize Textarea                   */
  /* ====================================== */

  const handleInputChange = (
    event: React.ChangeEvent<HTMLTextAreaElement>
  ) => {
    setMessage(event.target.value)
    event.target.style.height = 'auto'
    event.target.style.height =
      Math.min(event.target.scrollHeight, 120) + 'px'
  }

  /* ====================================== */
  /* Copy Message                           */
  /* ====================================== */

  const handleCopy = async (id: string, content: string) => {
    try {
      await navigator.clipboard.writeText(content)
      setCopiedId(id)
      setTimeout(
        () => setCopiedId((prev) => (prev === id ? null : prev)),
        2000
      )
    } catch {
      /* ignore */
    }
  }

  /* ====================================== */
  /* Clear Chat                             */
  /* ====================================== */

  const handleClear = () => {
    abortRef.current?.abort()
    setMessages([])
    setMessage('')
    setIsLoading(false)
    if (inputRef.current) inputRef.current.style.height = 'auto'
  }

  /* ====================================== */
  /* Format Timestamp                       */
  /* ====================================== */

  const formatTime = (ts: number) =>
    new Date(ts).toLocaleTimeString(isRTL ? 'ar-SA' : 'en-US', {
      hour: '2-digit',
      minute: '2-digit',
    })

  const showPulseRing = !isOpen && messages.length === 0
  const showUnreadBadge = !isOpen && hasUnread

  /* ====================================== */
  /* Render                                 */
  /* ====================================== */

  return (
    <div className="fixed bottom-5 end-5 z-[100] flex flex-col items-end">
      {/* ====================================== */}
      {/* Chat Window                            */}
      {/* ====================================== */}

      {isOpen && (
        <section
          dir={isRTL ? 'rtl' : 'ltr'}
          aria-label={
            isRTL ? 'مساعد زكريا الذكي' : 'Zakarya AI Assistant'
          }
          className="animate-chat-in relative mb-4 flex h-[min(600px,80dvh)] w-[min(400px,calc(100vw-32px))] flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg)] shadow-2xl shadow-cyan-500/20 backdrop-blur-xl"
        >
          {/* ====================================== */}
          {/* Header                                 */}
          {/* ====================================== */}

          <div className="relative flex items-center justify-between overflow-hidden bg-gradient-to-r from-cyan-500 via-cyan-600 to-blue-600 p-4 text-white">
            <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-white/20 blur-2xl" />

            <div className="relative flex items-center gap-3">
              <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur">
                <AiIcon className="h-5 w-5" />
                <span className="absolute -bottom-0.5 -end-0.5 h-3 w-3 rounded-full border-2 border-cyan-600 bg-emerald-400" />
              </div>
              <div>
                <h3 className="text-sm font-bold">Zakarya AI</h3>
                <p className="text-[11px] text-white/80">
                  {isRTL ? 'مساعد الملف الشخصي' : 'Portfolio Assistant'}
                </p>
              </div>
            </div>

            <div className="relative flex items-center gap-1">
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={handleClear}
                  aria-label={isRTL ? 'مسح المحادثة' : 'Clear chat'}
                  title={isRTL ? 'مسح المحادثة' : 'Clear chat'}
                  className="rounded-lg p-1.5 text-white/80 transition hover:bg-white/20 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6M1 7h22M9 7V4a1 1 0 011-1h4a1 1 0 011 1v3"
                    />
                  </svg>
                </button>
              )}

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label={isRTL ? 'إغلاق المحادثة' : 'Close chat'}
                className="rounded-lg p-1.5 text-white/80 transition hover:bg-white/20 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <svg
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
          </div>

          {/* ====================================== */}
          {/* Messages Area                          */}
          {/* ====================================== */}

          <div
            ref={scrollContainerRef}
            onScroll={handleScroll}
            role="log"
            aria-live="polite"
            aria-relevant="additions"
            aria-busy={isLoading}
            className="relative flex-1 overflow-y-auto overscroll-contain p-4"
          >
            {/* Welcome */}
            <div className="animate-msg-in flex items-start gap-2.5">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-cyan-500/15 text-cyan-400">
                <AiIcon className="h-4 w-4" />
              </div>
              <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-cyan-500/10 p-3 text-sm leading-7 text-[var(--text)]">
                {isRTL
                  ? 'مرحبًا! أنا مساعد زكريا الذكي. يمكنك سؤالي عن دراسته ومشاريعه ومهاراته واهتماماته.'
                  : "Hello! I'm Zakarya's AI assistant. You can ask me about his education, projects, skills, and interests."}
              </div>
            </div>

            {/* Suggested Questions */}
            {messages.length === 0 && !isLoading && (
              <div className="mt-5 space-y-2">
                <p className="text-xs font-medium text-[var(--text-400)]">
                  {isRTL
                    ? 'يمكنك البدء بأحد هذه الأسئلة:'
                    : 'You can start with one of these questions:'}
                </p>

                <div className="flex flex-col gap-2">
                  {suggestedQuestions.map((item, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => void handleSend(item.question)}
                      className="animate-msg-in group flex w-full items-center gap-3 rounded-xl border border-[var(--border-subtle)] bg-cyan-500/[0.04] px-3 py-2.5 text-start transition-all duration-300 hover:border-cyan-500/40 hover:bg-cyan-500/10 hover:shadow-md hover:shadow-cyan-500/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                      style={{ animationDelay: `${index * 60}ms` }}
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-cyan-500/10 text-base">
                        {item.icon}
                      </span>
                      <span className="flex-1 text-xs font-medium text-[var(--text)] transition-colors group-hover:text-cyan-400">
                        {item.label}
                      </span>
                      <span className="text-sm text-cyan-400 transition-transform duration-300 group-hover:translate-x-1">
                        {isRTL ? '←' : '→'}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Conversation Messages */}
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`animate-msg-in mt-4 flex items-end gap-2 ${
                  msg.role === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                {msg.role === 'assistant' && (
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-cyan-500/15 text-cyan-400">
                    <AiIcon className="h-4 w-4" />
                  </div>
                )}

                <div className="group max-w-[85%]">
                  <div
                    dir="auto"
                    className={`whitespace-pre-wrap break-words rounded-2xl p-3 text-sm leading-7 ${
                      msg.role === 'user'
                        ? 'rounded-br-sm bg-gradient-to-r from-cyan-500 to-blue-600 text-white'
                        : msg.isError
                          ? 'rounded-bl-sm border border-red-500/30 bg-red-500/10 text-red-300'
                          : 'rounded-bl-sm border border-[var(--border-subtle)] bg-cyan-500/10 text-[var(--text)]'
                    }`}
                  >
                    {msg.content}
                  </div>

                  {/* Meta row: timestamp + copy */}
                  <div className="mt-1 flex items-center gap-2 px-1">
                    <span className="text-[10px] text-[var(--text-400)]">
                      {formatTime(msg.timestamp)}
                    </span>

                    {msg.role === 'assistant' && !msg.isError && (
                      <button
                        type="button"
                        onClick={() => void handleCopy(msg.id, msg.content)}
                        aria-label={isRTL ? 'نسخ' : 'Copy'}
                        title={isRTL ? 'نسخ' : 'Copy'}
                        className="opacity-0 transition-opacity duration-200 focus-visible:opacity-100 group-hover:opacity-100"
                      >
                        {copiedId === msg.id ? (
                          <svg
                            className="h-3.5 w-3.5 text-emerald-400"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            aria-hidden="true"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2.5}
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                        ) : (
                          <svg
                            className="h-3.5 w-3.5 text-[var(--text-400)] transition hover:text-cyan-400"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            aria-hidden="true"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                            />
                          </svg>
                        )}
                      </button>
                    )}
                  </div>

                  {/* Retry button for errors */}
                  {msg.isError && msg.retryQuestion && (
                    <button
                      type="button"
                      onClick={() => void handleSend(msg.retryQuestion)}
                      disabled={isLoading}
                      className="mt-1 inline-flex items-center gap-1.5 rounded-lg border border-red-500/30 bg-red-500/10 px-2.5 py-1 text-xs font-medium text-red-300 transition hover:bg-red-500/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-400 disabled:opacity-50"
                    >
                      <svg
                        className="h-3.5 w-3.5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                        />
                      </svg>
                      {isRTL ? 'إعادة المحاولة' : 'Retry'}
                    </button>
                  )}
                </div>
              </div>
            ))}

            {/* Typing Indicator */}
            {isLoading && (
              <div className="animate-msg-in mt-4 flex items-end gap-2">
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-cyan-500/15 text-cyan-400">
                  <AiIcon className="h-4 w-4" />
                </div>
                <div
                  role="status"
                  aria-label={isRTL ? 'جاري التفكير' : 'Thinking'}
                  className="flex items-center gap-1.5 rounded-2xl rounded-bl-sm bg-cyan-500/10 px-4 py-3"
                >
                  <span className="animate-typing-dot h-2 w-2 rounded-full bg-cyan-400" />
                  <span
                    className="animate-typing-dot h-2 w-2 rounded-full bg-cyan-400"
                    style={{ animationDelay: '0.2s' }}
                  />
                  <span
                    className="animate-typing-dot h-2 w-2 rounded-full bg-cyan-400"
                    style={{ animationDelay: '0.4s' }}
                  />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Scroll Down Button */}
          {showScrollDown && (
            <button
              type="button"
              onClick={scrollToBottom}
              aria-label={isRTL ? 'التمرير للأسفل' : 'Scroll to bottom'}
              className="animate-msg-in absolute bottom-24 end-6 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg)] text-cyan-400 shadow-lg transition hover:bg-cyan-500/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
            >
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 14l-7 7m0 0l-7-7m7 7V3"
                />
              </svg>
            </button>
          )}

          {/* ====================================== */}
          {/* Input Area                             */}
          {/* ====================================== */}

          <div className="border-t border-[var(--border-subtle)] bg-[var(--bg)]/50 p-3">
            <form
              onSubmit={(event) => {
                event.preventDefault()
                void handleSend()
              }}
              className="flex items-end gap-2"
            >
              <textarea
                ref={inputRef}
                value={message}
                onChange={handleInputChange}
                onKeyDown={handleKeyDown}
                disabled={isLoading}
                maxLength={500}
                rows={1}
                placeholder={
                  isRTL ? 'اسأل عن زكريا...' : 'Ask about Zakarya...'
                }
                aria-label={isRTL ? 'اكتب سؤالك' : 'Type your question'}
                className="min-h-[44px] w-full flex-1 resize-none rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-glass)] px-4 py-2.5 text-sm text-[var(--text)] outline-none transition-colors placeholder:text-[var(--text-400)] focus:border-cyan-500/50 disabled:opacity-60"
                style={{ maxHeight: '120px' }}
              />

              <button
                type="submit"
                disabled={!message.trim() || isLoading}
                aria-label={isRTL ? 'إرسال' : 'Send'}
                className="group/send flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-cyan-500/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
              >
                <svg
                  className="h-5 w-5 transition-transform group-hover/send:translate-x-0.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d={
                      isRTL
                        ? 'M11 19l-7-7 7-7m8 14l-7-7 7-7'
                        : 'M13 5l7 7-7 7M5 12h15'
                    }
                  />
                </svg>
              </button>
            </form>
          </div>
        </section>
      )}

      {/* ====================================== */}
      {/* Floating Button                        */}
      {/* ====================================== */}

      <div className="relative">
        {/* Pulse ring (before first message) */}
        {showPulseRing && (
          <span className="animate-pulse-ring pointer-events-none absolute inset-0 rounded-full bg-cyan-500/40" />
        )}

        <button
          ref={buttonRef}
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={
            isOpen
              ? isRTL
                ? 'إغلاق المساعد الذكي'
                : 'Close AI assistant'
              : isRTL
                ? 'فتح المساعد الذكي'
                : 'Open AI assistant'
          }
          aria-expanded={isOpen}
          className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/30 transition-all duration-300 hover:scale-110 hover:shadow-cyan-500/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
        >
        {/* Chat Bubble Icon */}
<span
  className={`absolute flex items-center justify-center transition-all duration-300 ${
    isOpen
      ? 'rotate-90 scale-0 opacity-0'
      : 'rotate-0 scale-100 opacity-100'
  }`}
  aria-hidden="true"
>
  <ChatBubbleIcon className="h-7 w-7" />
</span>

          {/* Close icon */}
          <span
            className={`absolute transition-all duration-300 ${
              isOpen
                ? 'rotate-0 scale-100 opacity-100'
                : '-rotate-90 scale-0 opacity-0'
            }`}
            aria-hidden="true"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.5}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </span>

          {/* Unread badge */}
          {showUnreadBadge && (
            <span className="absolute -top-1 -end-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white shadow-lg ring-2 ring-[var(--bg)]">
              !
            </span>
          )}
        </button>
      </div>
    </div>
  )
}