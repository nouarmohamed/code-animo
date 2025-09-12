import { useEffect } from "react"
import CodeBox from "./CodeBox"
import WrapperSidebar from "./WrapperSideBar" 
import CodeBoxSidebar from "./CodeBoxSideBar"
import TopNavbar from "./TopNavbar"
import { ZoomIn, ZoomOut, RotateCcw } from "lucide-react"
import { useEditorStore } from "../lib/store/editorStore"

const Editor = () => {
  const store = useEditorStore();

  // Zoom controls
  const handleZoomIn = () => {
    store.setCanvasZoom(store.canvasZoom + 0.25);
  }

  const handleZoomOut = () => {
    store.setCanvasZoom(store.canvasZoom - 0.25);
  }

  const handleResetZoom = () => {
    store.setCanvasZoom(1);
  }

// معالج عجلة الماوس المحسن
useEffect(() => {
    const preventBrowserZoom = (e: WheelEvent) => {
        if (e.ctrlKey || e.metaKey) {
            const target = e.target as Element
            const canvasArea = document.querySelector('.canvas-area')

            if (canvasArea && canvasArea.contains(target)) {
                e.preventDefault()

                // تطبيق التكبير/التصغير
                const delta = e.deltaY > 0 ? -0.1 : 0.1
                const newZoom = Math.max(0.25, Math.min(3, store.canvasZoom + delta));
                store.setCanvasZoom(newZoom);
            }
        }
    }

    document.addEventListener('wheel', preventBrowserZoom, { passive: false })

    return () => {
        document.removeEventListener('wheel', preventBrowserZoom)
    }
}, [store.canvasZoom]) // أضف dependency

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
    }, [store.canvasZoom])

  return (
    <div className="h-screen w-screen bg-neutral-950 flex flex-col overflow-hidden">
      <div className="flex-shrink-0 z-50">
        <TopNavbar onExport={store.exportAs} />
      </div>
      
      <main className="flex flex-1 overflow-hidden">
        <div className="flex-1 relative overflow-hidden canvas-area">
          {/* Zoom Controls */}
          <div className="absolute top-4 right-4 z-40 flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-lg p-2">
            <button onClick={handleZoomOut} className="p-2 text-white hover:bg-white/20 rounded-md">
              <ZoomOut className="w-4 h-4" />
            </button>
            <span className="text-white text-sm font-mono min-w-[60px] text-center">
              {Math.round(store.canvasZoom * 100)}%
            </span>
            <button onClick={handleZoomIn} className="p-2 text-white hover:bg-white/20 rounded-md">
              <ZoomIn className="w-4 h-4" />
            </button>
            <div className="w-px h-6 bg-white/30" />
            <button onClick={handleResetZoom} className="p-2 text-white hover:bg-white/20 rounded-md">
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          {/* Canvas */}
          <div className="w-full h-full overflow-hidden">
            <div
              className="w-full h-full transition-transform duration-200 ease-out export-target"
              style={{ transform: `scale(${store.canvasZoom})`, transformOrigin: 'center center' }}
            >
              <CodeBox 
                language={store.language}
                theme={store.theme}
                boxStyle={store.boxStyle}
                codeBoxStyles={store.codeBoxStyles}
                onSelect={() => store.setSelectedElement('codebox')}
                onUnSelect={() => store.setSelectedElement(null)}
                isSelected={store.selectedElement === 'codebox'}
                animatedCode={store.animatedCode}
                isTypingMode={store.isTypingMode}
                onCodeChange={store.setCodeContent}
                setBackgroundBoxStyles={store.updateBoxStyle}
                setCodeBoxStyles={store.updateCodeBoxStyles}
              />
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="flex-shrink-0 w-72 bg-neutral-900 border-l border-neutral-800 flex flex-col h-full">
          <div className="flex-1 overflow-y-auto overflow-x-hidden">
            {store.selectedElement === 'codebox' ? (
              <CodeBoxSidebar 
                codeBoxStyles={store.codeBoxStyles}
                setCodeBoxStyles={store.updateCodeBoxStyles}
                onBackToBackground={() => store.setSelectedElement(null)}
                originalCode={store.originalCode}
                animatedCode={store.animatedCode}
                setAnimatedCode={store.setAnimatedCode}
                isTypingMode={store.isTypingMode}
                setIsTypingMode={store.setIsTypingMode}
              />
            ) : (
              <WrapperSidebar  
                boxStyle={store.boxStyle}
                setBoxStyle={store.updateBoxStyle}
                language={store.language}
                setLanguage={store.setLanguage}
                theme={store.theme}
                setTheme={store.setTheme}
              />
            )}
          </div>
        </div>
      </main>
    </div>
  )
}

export default Editor