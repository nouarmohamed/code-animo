import { useState, useRef, useEffect } from 'react'
import {
    Play,
    Pause,
    Square,
    Download,
    Settings,
    RotateCcw,
} from 'lucide-react'

interface TypingAnimationProps {
    originalCode: string
    onAnimatedCodeChange: (code: string) => void
    isAnimating: boolean
    setIsAnimating: (value: boolean) => void
}

const TypingAnimation = ({
    originalCode,
    onAnimatedCodeChange,
    isAnimating,
    setIsAnimating,
}: TypingAnimationProps) => {
    const [currentIndex, setCurrentIndex] = useState(0)
    const [animationSpeed, setAnimationSpeed] = useState(50) // ms per character
    const [showCursor, setShowCursor] = useState(true)
    const [isPaused, setIsPaused] = useState(false)

    const intervalRef = useRef<NodeJS.Timeout | null>(null)
    const cursorIntervalRef = useRef<NodeJS.Timeout | null>(null)

    // أضف هذه الخيارات المحسنة:
    const [pauseOnSpace, setPauseOnSpace] = useState(true) // توقف قصير عند المسافات
    const [pauseOnNewline, setPauseOnNewline] = useState(true) // توقف أطول عند السطر الجديد

    // Cursor blinking effect
    useEffect(() => {
        if (isAnimating) {
            cursorIntervalRef.current = setInterval(() => {
                setShowCursor((prev) => !prev)
            }, 500)
        } else {
            setShowCursor(true)
        }

        return () => {
            if (cursorIntervalRef.current) {
                clearInterval(cursorIntervalRef.current)
            }
        }
    }, [isAnimating])

    // Main typing animation - محسن مع التوقفات
    useEffect(() => {
        if (isAnimating && !isPaused && currentIndex < originalCode.length) {
            const currentChar = originalCode[currentIndex]
            let delay = animationSpeed

            // تأخير إضافي للمسافات والأسطر الجديدة
            if (pauseOnSpace && currentChar === ' ') {
                delay += 100
            } else if (pauseOnNewline && currentChar === '\n') {
                delay += 300
            }

            intervalRef.current = setTimeout(() => {
                setCurrentIndex((prev) => prev + 1)
            }, delay)
        } else if (currentIndex >= originalCode.length && isAnimating) {
            // Animation finished
            setIsAnimating(false)
            setCurrentIndex(0)
        }

        return () => {
            if (intervalRef.current) {
                clearTimeout(intervalRef.current)
            }
        }
    }, [
        isAnimating,
        isPaused,
        currentIndex,
        originalCode.length,
        animationSpeed,
        pauseOnSpace,
        pauseOnNewline,
        setIsAnimating,
    ])

    // Update animated code
    useEffect(() => {
        const animatedText = originalCode.slice(0, currentIndex)
        const cursorChar = showCursor && isAnimating ? '|' : ''
        onAnimatedCodeChange(animatedText + cursorChar)
    }, [
        currentIndex,
        showCursor,
        isAnimating,
        originalCode,
        onAnimatedCodeChange,
    ])

    const startAnimation = () => {
        setCurrentIndex(0)
        setIsAnimating(true)
        setIsPaused(false)
    }

    const pauseAnimation = () => {
        setIsPaused(!isPaused)
    }

    const stopAnimation = () => {
        setIsAnimating(false)
        setIsPaused(false)
        setCurrentIndex(0)
        onAnimatedCodeChange(originalCode)
    }

    const resetAnimation = () => {
        stopAnimation()
        setCurrentIndex(0)
    }

    const progress =
        originalCode.length > 0 ? (currentIndex / originalCode.length) * 100 : 0

    return (
        <div className="bg-gray-800 border-t border-gray-700 p-4">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-white font-medium">Typing Animation</h3>
                <div className="flex items-center gap-2">
                    <span className="text-gray-400 text-sm">
                        {currentIndex}/{originalCode.length} characters
                    </span>
                </div>
            </div>

            {/* Progress Bar */}
            <div className="mb-4">
                <div className="w-full bg-gray-700 rounded-full h-2">
                    <div
                        className="bg-blue-500 h-2 rounded-full transition-all duration-200"
                        style={{ width: `${progress}%` }}
                    />
                </div>
            </div>

            {/* Control Buttons */}
            <div className="flex items-center gap-2 mb-4">
                {!isAnimating ? (
                    <button
                        onClick={startAnimation}
                        className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-3 py-2 rounded-md transition-colors"
                    >
                        <Play className="w-4 h-4" />
                        Start
                    </button>
                ) : (
                    <button
                        onClick={pauseAnimation}
                        className="flex items-center gap-2 bg-yellow-600 hover:bg-yellow-700 text-white px-3 py-2 rounded-md transition-colors"
                    >
                        {isPaused ? (
                            <Play className="w-4 h-4" />
                        ) : (
                            <Pause className="w-4 h-4" />
                        )}
                        {isPaused ? 'Resume' : 'Pause'}
                    </button>
                )}

                <button
                    onClick={stopAnimation}
                    className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded-md transition-colors"
                >
                    <Square className="w-4 h-4" />
                    Stop
                </button>

                <button
                    onClick={resetAnimation}
                    className="flex items-center gap-2 bg-gray-600 hover:bg-gray-700 text-white px-3 py-2 rounded-md transition-colors"
                >
                    <RotateCcw className="w-4 h-4" />
                    Reset
                </button>

                <div className="w-px h-8 bg-gray-600" />

                <button
                    onClick={() => alert('Export feature coming soon!')}
                    className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-3 py-2 rounded-md transition-colors"
                >
                    <Download className="w-4 h-4" />
                    Export (Soon)
                </button>
            </div>

            {/* Settings */}
            <div className="space-y-3">
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                        <Settings className="w-4 h-4 text-gray-400" />
                        <label className="text-gray-400 text-sm">Speed:</label>
                        <input
                            type="range"
                            min="10"
                            max="200"
                            value={animationSpeed}
                            onChange={(e) =>
                                setAnimationSpeed(Number(e.target.value))
                            }
                            className="w-20"
                        />
                        <span className="text-gray-400 text-sm">
                            {animationSpeed}ms
                        </span>
                    </div>
                </div>

                {/* أضف هذه الخيارات في واجهة الإعدادات: */}
                <div className="flex items-center gap-4">
                    <label className="flex items-center gap-2 text-gray-400 text-sm">
                        <input
                            type="checkbox"
                            checked={pauseOnSpace}
                            onChange={(e) => setPauseOnSpace(e.target.checked)}
                            className="w-4 h-4"
                        />
                        Pause on spaces
                    </label>

                    <label className="flex items-center gap-2 text-gray-400 text-sm">
                        <input
                            type="checkbox"
                            checked={pauseOnNewline}
                            onChange={(e) =>
                                setPauseOnNewline(e.target.checked)
                            }
                            className="w-4 h-4"
                        />
                        Pause on new lines
                    </label>
                </div>
            </div>
        </div>
    )
}

export default TypingAnimation
