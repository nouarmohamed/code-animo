import { useEffect, useRef, useState } from 'react'
import CodeBox from './CodeBox'
import WrapperSidebar from './WrapperSideBar'
import CodeBoxSidebar from './ِCodeBoxSideBar'
import TopNavbar from './TopNavbar' // إضافة الاستيراد
import { toPng, toSvg } from 'html-to-image'
import { ZoomIn, ZoomOut, RotateCcw } from 'lucide-react'

const Editor = () => {
    const [language, setLanguage] = useState('javascript')
    const [theme, setTheme] = useState('github-dark-dimmed')
    const [selectedElement, setSelectedElement] = useState<string | null>(null)

    const [isTypingMode, setIsTypingMode] = useState(false)
    const [animatedCode, setAnimatedCode] = useState('')
    const [originalCode, setOriginalCode] = useState('')

    // إضافة state للتكبير/التصغير
    const [canvasZoom, setCanvasZoom] = useState(1)

    const [boxStyle, setBoxStyle] = useState({
        fromColor: '#F7CD69',
        toColor: '#FCA87F',
        width: 816,
        height: 565,
        borderRadius: 24,
        x: 100,
        y: 100,
        rotation: 0,
          gradientType: "linear", // "linear" | "radial" | "solid" | "transparent"
            gradientAngle: 45, // للتدرج الخطي
    gradientPosition: "center", // للتدرج الدائري: "center" | "top" | "bottom" etc.
    })

    const [codeBoxStyles, setCodeBoxStyles] = useState({
        x: 245.14,
        y: 152,
        width: 450, // إضافة
        height: 220, // إضافة
        rotation: 0,
        scale: 100,
        shadowX: 20,
        shadowY: 20,
        paddingTop: 21,
        paddingRight: 21,
        paddingBottom: 21,
        paddingLeft: 21,
        opacity: 100, // إضافة
        borderWidth: 0, // إضافة
        borderColor: '#ffffff', // إضافة
        // خصائص المحاذاة
        alignX: 'center', // إضافة
        alignY: 'center', // إضافة
        autoWidth: false, // إضافة
        autoHeight: false, // إضافة
        headerBackgroundColor: "#2F343A"
    })

    const handleCodeBoxSelect = () => {
        setSelectedElement('codebox')
    }

    const handleBackToBackground = () => {
        setSelectedElement(null)
    }

    // إضافة دالة لتحديث الموضع من Rnd
    const handleRndChange = (d, deltaResizeDir, ref, delta, position) => {
        setCodeBoxStyles((prev) => ({
            ...prev,
            x: position.x,
            y: position.y,
            width: ref.style.width ? parseInt(ref.style.width) : prev.width,
            height: ref.style.height ? parseInt(ref.style.height) : prev.height,
        }))
    }

    // دوال التحكم في التكبير/التصغير
    const handleZoomIn = () => {
        setCanvasZoom((prev) => Math.min(prev + 0.25, 3)) // حد أقصى 3x
    }

    const handleZoomOut = () => {
        setCanvasZoom((prev) => Math.max(prev - 0.25, 0.25)) // حد أدنى 0.25x
    }

    const handleResetZoom = () => {
        setCanvasZoom(1)
    }

    // معالج عجلة الماوس المحسن
    useEffect(() => {
        const preventBrowserZoom = (e: WheelEvent) => {
            if (e.ctrlKey || e.metaKey) {
                // التحقق من أن الحدث يحدث داخل منطقة التحرير
                const target = e.target as Element
                const canvasArea = document.querySelector('.canvas-area')

                if (canvasArea && canvasArea.contains(target)) {
                    e.preventDefault() // منع السلوك الافتراضي للمتصفح

                    // تطبيق التكبير/التصغير
                    const delta = e.deltaY > 0 ? -0.1 : 0.1
                    setCanvasZoom((prev) =>
                        Math.max(0.25, Math.min(3, prev + delta))
                    )
                }
            }
        }

        // إضافة المستمع على مستوى المستند بدلاً من النافذة
        document.addEventListener('wheel', preventBrowserZoom, {
            passive: false,
        })

        return () => {
            document.removeEventListener('wheel', preventBrowserZoom)
        }
    }, [])

    // إضافة اختصارات لوحة المفاتيح مع منع السلوك الافتراضي للمتصفح
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.ctrlKey || e.metaKey) {
                switch (e.key) {
                    case '=':
                    case '+':
                        e.preventDefault()
                        handleZoomIn()
                        break
                    case '-':
                        e.preventDefault()
                        handleZoomOut()
                        break
                    case '0':
                        e.preventDefault()
                        handleResetZoom()
                        break
                }
            }
        }

        window.addEventListener('keydown', handleKeyDown)
        return () => window.removeEventListener('keydown', handleKeyDown)
    }, [])

    const exportRef = useRef<HTMLDivElement>(null)

    // إضافة دالة التصدير
    const handleExport = async (
        format: 'png' | 'svg' | 'pdf',
        scale: number,
        options?: any
    ) => {
        if (!exportRef.current) return

        try {
            let dataUrl: string

            if (format === 'png') {
                dataUrl = await toPng(exportRef.current, {
                    cacheBust: true,
                    pixelRatio: scale,
                    backgroundColor: options?.transparent
                        ? 'transparent'
                        : undefined,
                    quality: options?.quality / 100 || 1,
                })
            } else if (format === 'svg') {
                dataUrl = await toSvg(exportRef.current, {
                    cacheBust: true,
                    backgroundColor: options?.transparent
                        ? 'transparent'
                        : undefined,
                })
            } else if (format === 'pdf') {
                // يمكنك إضافة مكتبة لتحويل PDF هنا
                dataUrl = await toPng(exportRef.current, {
                    cacheBust: true,
                    pixelRatio: scale,
                })
            }

            const link = document.createElement('a')
            link.download = `code-snippet.${format}`
            link.href = dataUrl!
            link.click()
        } catch (error) {
            console.error('خطأ أثناء التصدير:', error)
        }
    }

    return (
        <div className="h-screen w-screen bg-neutral-950 flex flex-col overflow-hidden">
            {/* TopNavbar - ثابت في الأعلى */}
            <div className="flex-shrink-0 z-50">
                <TopNavbar onExport={handleExport} />
            </div>

            <main className="flex flex-1 overflow-hidden">
                {/* مساحة التحرير الرئيسية */}
                <div className="flex-1 relative overflow-hidden canvas-area">
                    {/* شريط أدوات التكبير/التصغير */}
                    <div className="absolute top-4 right-4 z-40 flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-lg p-2">
                        <button
                            onClick={handleZoomOut}
                            className="p-2 text-white hover:bg-white/20 rounded-md transition-colors"
                            title="تصغير (Ctrl + -)"
                        >
                            <ZoomOut className="w-4 h-4" />
                        </button>

                        <span className="text-white text-sm font-mono min-w-[60px] text-center">
                            {Math.round(canvasZoom * 100)}%
                        </span>

                        <button
                            onClick={handleZoomIn}
                            className="p-2 text-white hover:bg-white/20 rounded-md transition-colors"
                            title="تكبير (Ctrl + +)"
                        >
                            <ZoomIn className="w-4 h-4" />
                        </button>

                        <div className="w-px h-6 bg-white/30" />

                        <button
                            onClick={handleResetZoom}
                            className="p-2 text-white hover:bg-white/20 rounded-md transition-colors"
                            title="إعادة تعيين (Ctrl + 0)"
                        >
                            <RotateCcw className="w-4 h-4" />
                        </button>
                    </div>

                    {/* الكانفاس القابل للتكبير/التصغير */}
                    <div className="w-full h-full overflow-hidden">
                        <div
                            className="w-full h-full transition-transform duration-200 ease-out"
                            style={{
                                transform: `scale(${canvasZoom})`,
                                transformOrigin: 'center center',
                            }}
                        >
                            <div ref={exportRef} className="w-full h-full">
                                <CodeBox
                                    language={language}
                                    theme={theme}
                                    boxStyle={boxStyle}
                                    setBackgroundBoxStyles={setBoxStyle}
                                    codeBoxStyles={codeBoxStyles}
                                    setCodeBoxStyles={setCodeBoxStyles}
                                    onRndChange={handleRndChange}
                                    onSelect={handleCodeBoxSelect}
                                    onUnSelect={() => setSelectedElement(null)}
                                    isSelected={selectedElement === 'codebox'}
                                    // Props جديدة للأنيميشن
                                    animatedCode={animatedCode}
                                    isTypingMode={isTypingMode}
                                    onCodeChange={(code) => {
                                        setOriginalCode(code)
                                    }}
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* الشريط الجانبي - ثابت على الجانب مع إمكانية التمرير */}
                <div className="flex-shrink-0  bg-neutral-900 border-l border-neutral-800 flex flex-col h-full">
                    <div className="flex-1 overflow-y-auto overflow-x-hidden">
                        {selectedElement === 'codebox' ? (
                            <CodeBoxSidebar
                                codeBoxStyles={codeBoxStyles}
                                setCodeBoxStyles={setCodeBoxStyles}
                                onBackToBackground={handleBackToBackground}
                                // Props جديدة
                                originalCode={originalCode}
                                animatedCode={animatedCode}
                                setAnimatedCode={setAnimatedCode}
                                isTypingMode={isTypingMode}
                                setIsTypingMode={setIsTypingMode}
                            />
                        ) : (
                            <WrapperSidebar
                                boxStyle={boxStyle}
                                setBoxStyle={setBoxStyle}
                                language={language}
                                setLanguage={setLanguage}
                                theme={theme}
                                setTheme={setTheme}
                            />
                        )}
                    </div>
                </div>
            </main>
        </div>
    )
}
export default Editor
