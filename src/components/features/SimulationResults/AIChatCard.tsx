// src/components/features/SimulationResults/AIChatCard.tsx
import React, { useState, useRef, useEffect } from 'react'
import {
  Send,
  Loader2,
  Bot,
  User,
  AlertCircle,
  Sparkles,
  X,
} from 'lucide-react'
import type { Message } from '@/types'
import { getAIResponse } from '@/services/aiService'
import { formatTime } from '@/utils'

interface AIChatCardProps {
    simulationId: string
    simulationData: any
    isOpen?: boolean
    onToggle?: () => void
    onClose?: () => void
}

export const AIChatCard: React.FC<AIChatCardProps> = ({simulationId, simulationData, isOpen = true, onToggle, onClose}) => {
    const [messages, setMessages] = useState<Message[]>([])
    const [input, setInput] = useState<string>('')
    const [loading, setLoading] = useState<boolean>(false)
    const [error, setError] = useState<string | null>(null)
    const [showSuggestions, setShowSuggestions] = useState<boolean>(true)

    const messagesEndRef = useRef<HTMLDivElement>(null)
    const inputRef = useRef<HTMLTextAreaElement>(null)

    const getSimulationName = (): string => {
        if (simulationData?.goalName) {
        return simulationData.goalName
        }
        if (simulationData?.nome) {
        return simulationData.nome
        }
        if (simulationData?.titulo) {
        return simulationData.titulo
        }
        if (simulationData?._original?.goalName) {
        return simulationData._original.goalName
        }
        return 'Plano de Ação'
    }

    const getInsightData = () => {
        return simulationData?.insight || simulationData?.insights || null
    }

    const simulationName = getSimulationName()
    const insightData = getInsightData()

    const getSuggestedQuestions = (): string[] => {
        const baseQuestions = [
        'Qual é o objetivo do meu projeto?',
        'Como posso alcançar esse valor?',
        'Quais são os principais riscos?',
        'Como posso maximizar meus resultados?',
        ]

        if (insightData) {
        const extraQuestions = []

        if (insightData.feasibility?.status === 'needs_adjustment') {
            extraQuestions.push('Como posso ajustar meu plano para ser viável?')
        }

        if (insightData.suggestions?.items?.length > 0) {
            extraQuestions.push(
            `Por que "${insightData.suggestions.items[0]}" é uma boa sugestão?`,
            )
        }

        return [...extraQuestions, ...baseQuestions].slice(0, 6)
        }

        return baseQuestions
    }

    useEffect(() => {
        if (simulationId) {
        loadConversation()
        }
    }, [simulationId])

    useEffect(() => {
        scrollToBottom()
    }, [messages])

    const loadConversation = (): void => {
        try {
        const stored = localStorage.getItem(`chat_conversation_${simulationId}`)
        if (stored) {
            const parsed: Message[] = JSON.parse(stored)
            setMessages(parsed)
            if (parsed.length > 0) {
            setShowSuggestions(false)
            }
        } else {
            let welcomeContent = `Olá! Sou seu Educador Financeiro. 👋

    Vamos conversar sobre sua simulação "${simulationName}".`

            if (insightData) {
            welcomeContent += `

    📊 Resumo rápido:
    ${insightData.diagnosis?.content || 'Diagnóstico disponível nos insights.'}

    💡 Principais sugestões:
    ${
    insightData.suggestions?.items
        ?.slice(0, 3)
        .map((item: string, i: number) => `${i + 1}. ${item}`)
        .join('\n') || 'Consulte os insights para mais detalhes.'
    }

    ✨ Motivação:
    ${insightData.motivation?.content || 'Você está no caminho certo!'}

    O que você gostaria de saber mais?`
            } else {
            welcomeContent += `

    Posso te ajudar a entender melhor os resultados da sua simulação e responder suas dúvidas sobre investimentos.`
            }

            const welcomeMessage: Message = {
            id: Date.now().toString(),
            role: 'assistant',
            content: welcomeContent,
            timestamp: new Date().toISOString(),
            }
            setMessages([welcomeMessage])
            saveConversation([welcomeMessage])
        }
        } catch (error) {
        console.error('Erro ao carregar conversa:', error)
        }
    }

    const saveConversation = (messagesList: Message[]): void => {
        try {
        localStorage.setItem(
            `chat_conversation_${simulationId}`,
            JSON.stringify(messagesList),
        )
        } catch (error) {
        console.error('Erro ao salvar conversa:', error)
        }
    }

    const scrollToBottom = (): void => {
        setTimeout(() => {
        messagesEndRef.current?.scrollIntoView({
            behavior: 'smooth',
            block: 'end',
        })
        }, 100)
    }

    const handleSendMessage = async (question?: string): Promise<void> => {
        const messageToSend = question || input.trim()
        if (!messageToSend || loading) return

        const userMessage: Message = {
        id: Date.now().toString(),
        role: 'user',
        content: messageToSend,
        timestamp: new Date().toISOString(),
        }

        const updatedMessages = [...messages, userMessage]
        setMessages(updatedMessages)
        saveConversation(updatedMessages)
        setInput('')
        setError(null)
        setShowSuggestions(false)
        setLoading(true)

        try {
        const aiResponse = await getAIResponse(
            messageToSend,
            simulationData,
            updatedMessages,
        )

        const aiMessage: Message = {
            id: (Date.now() + 1).toString(),
            role: 'assistant',
            content: aiResponse,
            timestamp: new Date().toISOString(),
        }

        const finalMessages = [...updatedMessages, aiMessage]
        setMessages(finalMessages)
        saveConversation(finalMessages)
        } catch (error) {
        setError(
            'Desculpe, tive um problema ao processar sua pergunta. Tente novamente.',
        )
        console.error('Erro na IA:', error)
        } finally {
        setLoading(false)
        }
    }

    const handleKeyPress = (
        e: React.KeyboardEvent<HTMLTextAreaElement>,
    ): void => {
        if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault()
        handleSendMessage()
        }
    }

    const suggestedQuestions = getSuggestedQuestions()

    if (!isOpen) {
        return (
        <button
            onClick={onToggle}
            className="fixed right-6 bottom-6 z-50 rounded-full bg-[var(--primary)] p-4 text-[var(--primary-foreground)] shadow-lg transition-all duration-200 hover:shadow-xl"
        >
            <Bot className="h-6 w-6" />
        </button>
        )
    }

    return (
        <div className="flex h-[500px] flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)] shadow-[4px_4px_18px_0px_rgba(0,0,0,0.2)] lg:h-[550px]">
            <div className="flex-shrink-0 bg-gradient-to-r from-[var(--primary)] to-[var(--primary)]/80 px-6 py-4">
                <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-[var(--primary-foreground)]" />
                    <div>
                    <h3 className="text-base font-semibold text-[var(--primary-foreground)]">
                        Educador Financeiro
                    </h3>
                    <p className="text-xs text-[var(--primary-foreground)]/70">
                        {simulationName} {/* ← Agora usa a função correta */}
                    </p>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1 rounded-full bg-[var(--primary-foreground)]/20 px-2.5 py-1">
                    <div className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
                    <span className="text-[10px] font-medium text-[var(--primary-foreground)]">
                        Online
                    </span>
                    </div>
                    {onClose && (
                    <button
                        onClick={onClose}
                        className="text-[var(--primary-foreground)]/70 transition-colors hover:text-[var(--primary-foreground)]"
                    >
                        <X className="h-5 w-5" />
                    </button>
                    )}
                </div>
            </div>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto bg-[var(--background)]/30 p-4">
            {messages.map((message) => (
                <div
                    key={message.id}
                    className={`flex items-start gap-3 ${
                        message.role === 'user' ? 'flex-row-reverse' : ''
                    }`}
                >
                    <div
                    className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full ${
                        message.role === 'user'
                        ? 'bg-[var(--primary)]'
                        : 'bg-gradient-to-r from-[var(--primary)] to-[var(--primary)]/70'
                    }`}
                    >
                    {message.role === 'user' ? (
                        <User className="h-4 w-4 text-[var(--primary-foreground)]" />
                    ) : (
                        <Bot className="h-4 w-4 text-[var(--primary-foreground)]" />
                    )}
                    </div>

                    <div
                    className={`max-w-[85%] rounded-lg px-4 py-3 ${
                        message.role === 'user'
                        ? 'bg-[var(--primary)] text-[var(--primary-foreground)]'
                        : 'border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)]'
                    }`}
                    >
                    <p className="text-sm leading-relaxed whitespace-pre-wrap">
                        {message.content}
                    </p>
                    <span className="mt-2 block text-[10px] opacity-50">
                        {formatTime(message.timestamp)}
                    </span>
                    </div>
                </div>
            ))}

            {loading && (
                    <div className="flex items-start gap-3">
                        <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-[var(--primary)] to-[var(--primary)]/70">
                        <Bot className="h-4 w-4 text-[var(--primary-foreground)]" />
                    </div>
                    <div className="rounded-lg border border-[var(--border)] bg-[var(--card)] px-4 py-3">
                    <div className="flex items-center gap-2">
                        <Loader2 className="h-4 w-4 animate-spin text-[var(--primary)]" />
                        <span className="text-sm text-[var(--muted-foreground)]">
                        Analisando...
                        </span>
                    </div>
                    </div>
                </div>
            )}

            {error && (
                <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-400">
                        <AlertCircle className="h-5 w-5 flex-shrink-0" />
                    <span className="text-sm">{error}</span>
                </div>
            )}

            {showSuggestions && messages.length <= 1 && (
                <div className="mt-3">
                    <p className="mb-3 text-xs font-medium text-[var(--muted-foreground)]">
                    💡 Perguntas sugeridas:
                    </p>
                    <div className="flex flex-wrap gap-2">
                    {suggestedQuestions.slice(0, 4).map((question, index) => (
                        <button
                        key={index}
                        onClick={() => handleSendMessage(question)}
                        disabled={loading}
                        className="rounded-full border border-[var(--border)] bg-[var(--secondary-button)] px-3 py-1.5 text-xs text-[var(--foreground)] transition-all duration-200 hover:bg-[var(--primary)] hover:text-[var(--primary-foreground)] disabled:cursor-not-allowed disabled:opacity-50"
                        >
                        {question}
                        </button>
                    ))}
                    </div>
                </div>
            )}

                <div ref={messagesEndRef} />
            </div>

            <div className="flex-shrink-0 border-t border-[var(--border)] bg-[var(--card)] p-4">
                <div className="flex gap-2">
                    <textarea
                        ref={inputRef}
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyPress={handleKeyPress}
                        placeholder="Faça uma pergunta sobre seu plano..."
                        className="max-h-24 min-h-[40px] flex-1 resize-none rounded-lg border border-[var(--border)] bg-[var(--background)] px-4 py-2 text-sm text-[var(--foreground)] placeholder-[var(--muted-foreground)] focus:border-transparent focus:ring-2 focus:ring-[var(--primary)] focus:outline-none"
                        rows={1}
                        disabled={loading}
                    />
                    <button
                        onClick={() => handleSendMessage()}
                        disabled={!input.trim() || loading}
                        className="flex flex-shrink-0 items-center gap-1.5 rounded-lg bg-[var(--primary)] px-4 py-2 text-[var(--primary-foreground)] transition-colors duration-200 hover:bg-[var(--primary)]/80 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {loading ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                            <>
                                <Send className="h-4 w-4" />
                                <span className="hidden text-sm sm:inline">Enviar</span>
                            </>
                        )}
                    </button>
                </div>
                <p className="mt-1.5 text-[10px] text-[var(--muted-foreground)]">
                    Enter para enviar · Shift+Enter para nova linha
                </p>
            </div>
        </div>
    )
}
