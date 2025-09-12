import { useEffect, useRef, useState, useCallback } from 'react'
import { Rnd } from 'react-rnd'
import Editor from '@monaco-editor/react'
import { createHighlighter } from 'shiki'
import { shikiToMonaco } from '@shikijs/monaco'
import * as monaco from 'monaco-editor'
import type { CodeBoxProps } from '../lib/types/editor';

import {
    cn,
    generateGradientStyle,
    getExtensionFromFilename,
    getFileExtension,
    getFileIcon,
} from '../lib/utils'
import { availableLanguages, availableThemes } from '../lib/constents'


const CodeBox = ({ ...props }: CodeBoxProps) => {
    const [editorInstance, setEditorInstance] = useState<monaco.editor.IStandaloneCodeEditor | null>(null)
    const [fileName, setFileName] = useState<string | null>(null)
    const [editingName, setEditingName] = useState(false)
    const [isHighlighterReady, setIsHighlighterReady] = useState(false)
    const ref = useRef<HTMLDivElement | null>(null)
    const wrapperRef = useRef<HTMLDivElement | null>(null)
    const innerRef = useRef<HTMLDivElement | null>(null)
    const [codeContent, setCodeContent] = useState(`function sayHello() {
    console.log("Hello, World!");
}`)
    const [isLoadingHighlighter, setIsLoadingHighlighter] = useState(true);
    const [editorBgColor, setEditorBgColor] = useState('#1e1e1e');
    const [highlighter, setHighlighter] = useState(null);
    const isUpdatingFromAnimation = useRef(false)
    // onClickOutside
    useEffect(() => {
        const wrapper = wrapperRef.current
        if (!wrapper) return

        function handleWrapperClick(event: MouseEvent) {
            const target = event.target as Node
            // إذا innerRef موجود والهدف داخل inner => نعتبره select
            if (innerRef.current && innerRef.current.contains(target)) {
                // click inside codebox
                props.onSelect()
                return
            }
            // أما لو الهدف داخل الـ section (wrapper) لكن ليس داخل inner => unselect
            if (
                wrapper &&
                wrapper.contains(target) &&
                (!innerRef.current || !innerRef.current.contains(target))
            ) {
                props.onUnSelect()
            }
        }

        // نربط على mousedown لرد فعل أسرع (أو استخدم click لو تفضّل)
        wrapper.addEventListener('mousedown', handleWrapperClick)
        return () =>
            wrapper.removeEventListener('mousedown', handleWrapperClick)
    }, [props.onSelect, props.onUnSelect])

    // تحديث اللغة عند تغيير البروبس
    useEffect(() => {
        if (editorInstance && props.language && isHighlighterReady) {
            const model = editorInstance.getModel()
            if (model) {
                monaco.editor.setModelLanguage(model, props.language)
            }
        }
    }, [props.language, editorInstance, isHighlighterReady])

useEffect(() => {
  if (props.theme && isHighlighterReady && highlighter) { // أضف شرط highlighter
    monaco.editor.setTheme(props.theme);
    
    // تحديث لون الخلفية للثيم الجديد
    try {
      const themeData = highlighter.getTheme(props.theme);
      const bgColor = themeData.bg || '#1e1e1e';
      setEditorBgColor(bgColor);
    } catch (error) {
      console.log('Could not get theme background color');
    }
  }
}, [props.theme, isHighlighterReady, highlighter]); // أضف highlighter للتبعيات

const handleEditorWillMount = async (monacoInstance: typeof monaco) => {
  setIsLoadingHighlighter(true);
  try {
    console.log('Loading highlighter with all themes and languages...');
    
    const newHighlighter = await createHighlighter({
      themes: [props.theme,...availableThemes],
      langs: availableLanguages,
    });
    
    setHighlighter(newHighlighter); // احفظ الـ highlighter
    shikiToMonaco(newHighlighter, monacoInstance);
    
    // استخراج لون خلفية الثيم الحالي
    const themeData = newHighlighter.getTheme(props.theme);
    const bgColor = themeData.bg || '#1e1e1e';
    setEditorBgColor(bgColor);
    
    setIsHighlighterReady(true);
    console.log('All themes and languages loaded successfully');
    
  } catch (error) {
    console.error('Error loading highlighter:', error);
    
    // fallback
    try {
      const fallbackHighlighter = await createHighlighter({
        themes: [props.theme, 'github-dark', 'github-light', 'one-dark-pro'],
        langs: [props.language, 'javascript', 'typescript', 'html', 'css']
      });
      
      setHighlighter(fallbackHighlighter); // احفظ الـ fallback أيضاً
      shikiToMonaco(fallbackHighlighter, monacoInstance);

      const themeData = fallbackHighlighter.getTheme(props.theme);
      const bgColor = themeData.bg || '#1e1e1e';
      setEditorBgColor(bgColor);
      
      setIsHighlighterReady(true);
      console.log('Fallback themes and languages loaded');
      
    } catch (fallbackError) {
      console.error('Even fallback failed:', fallbackError);
    }
  } finally {
    setIsLoadingHighlighter(false);
  }
};

    const ext = getExtensionFromFilename(fileName ?? '')
    const icon = getFileIcon[ext] ?? getFileIcon['txt']

    //animation
    // دالة معالجة تغيير المحرر
    const handleEditorChange = useCallback(
        (value: string | undefined) => {
            if (value !== undefined && !isUpdatingFromAnimation.current) {
                setCodeContent(value)
                props.onCodeChange?.(value)
            }
        },
        [props.onCodeChange]
    )

    // تحديث المحرر عند تغيير الكود المتحرك
    useEffect(() => {
        if (props.isTypingMode && props.animatedCode !== undefined && editorInstance) {
            isUpdatingFromAnimation.current = true

            editorInstance.setValue(props.animatedCode)
            setCodeContent(props.animatedCode)

            // إعادة تعيين المؤشر في نهاية النص
            const model = editorInstance.getModel()
            if (model) {
                const lineCount = model.getLineCount()
                const lastLineLength = model.getLineLength(lineCount)
                editorInstance.setPosition({
                    lineNumber: lineCount,
                    column: lastLineLength + 1,
                })
            }

            setTimeout(() => {
                isUpdatingFromAnimation.current = false
            }, 50)
        }
    }, [props.animatedCode, props.isTypingMode, editorInstance])
    // نهاية animation

    return (
        <section
            ref={wrapperRef}
            className="flex justify-center items-center w-full h-full"
        >
            <Rnd
                default={{
                    x: props.boxStyle?.x || 100,
                    y: props.boxStyle?.y || 100,
                    width: props.boxStyle?.width || props.boxStyle.width,
                    height: props.boxStyle?.height || props.boxStyle.height,
                }}
                size={{
                    width: props.boxStyle?.width || props.boxStyle.width,
                    height: props.boxStyle?.height || props.boxStyle.height,
                }}
                position={{
                    x: props.boxStyle?.x || 100,
                    y: props.boxStyle?.y || 100,
                }}
                onDragStop={(e, d) => {
                    props.setBackgroundBoxStyles?.({
                        ...props.boxStyle,
                        x: d.x,
                        y: d.y,
                    })
                }}
                onResizeStop={(e, direction, ref, delta, position) => {
                    props.setBackgroundBoxStyles?.({
                        ...props.boxStyle,
                        width: parseInt(ref.style.width),
                        height: parseInt(ref.style.height),
                        x: position.x,
                        y: position.y,
                    })

                    // تحديث boxStyle أيضاً
                    props.setBackgroundBoxStyles?.((prev) => ({
                        ...prev,
                        width: parseInt(ref.style.width),
                        height: parseInt(ref.style.height),
                    }))
                }}
                style={{
                    rotate: `${props.boxStyle?.rotation || 0}deg`,
                    borderRadius: props.boxStyle.borderRadius,
                }}
                dragHandleClassName="background-drag-handle"
            >
                <div
                    ref={ref}
                    className="cursor-move relative w-full h-full background-drag-handle"
                      style={{
    background: generateGradientStyle(props.boxStyle),
    borderRadius: props.boxStyle.borderRadius,
  }}
                >
                    <Rnd
                    onMouseDown={(e) => e.stopPropagation()}
                        default={{
                            x: props.codeBoxStyles.x,
                            y: props.codeBoxStyles.y,
                            width: props.codeBoxStyles.autoWidth
                                ? 'auto'
                                : props.codeBoxStyles.width,
                            height: props.codeBoxStyles.autoHeight
                                ? 'auto'
                                : props.codeBoxStyles.height,
                        }}
                        size={{
                            width: props.codeBoxStyles.autoWidth
                                ? 'auto'
                                : props.codeBoxStyles.width,
                            height: props.codeBoxStyles.autoHeight
                                ? 'auto'
                                : props.codeBoxStyles.height,
                        }}
                        position={{ x: props.codeBoxStyles.x, y: props.codeBoxStyles.y }}
                        enableResizing={
                            !props.codeBoxStyles.autoWidth ||
                            !props.codeBoxStyles.autoHeight
                        }
                        dragHandleClassName="drag-handle"
                        onDragStop={(e, d) => {
                            props.setCodeBoxStyles({
                                ...props.codeBoxStyles,
                                x: d.x,
                                y: d.y,
                            })
                        }}
                        onResizeStop={(e, direction, ref, delta, position) => {
                            props.setCodeBoxStyles({
                                ...props.codeBoxStyles,
                                width: parseInt(ref.style.width),
                                height: parseInt(ref.style.height),
                                x: position.x,
                                y: position.y,
                            })
                        }}
                        style={{
                            rotate: `${props.codeBoxStyles.rotation}deg`,
                            borderRadius: '16px',
                            overflow: 'hidden',
                            transform: 'translate(-50%, -50%)',
                            boxShadow: `${props.codeBoxStyles.shadowX}px ${props.codeBoxStyles.shadowY}px 30px rgba(0, 0, 0, 0.3)`,
                            opacity: props.codeBoxStyles.opacity / 100,
                            border: `${props.codeBoxStyles.borderWidth}px solid ${props.codeBoxStyles.borderColor}`,
                            scale: props.codeBoxStyles.scale / 100,
                        }}
                        onClick={props.onSelect}
                    >
                        {isLoadingHighlighter && (
  <div className="absolute inset-0 bg-black/50 flex items-center justify-center z-50 rounded-2xl">
    <div className="text-white text-center">
      <div className="animate-spin w-8 h-8 border-2 border-white border-t-transparent rounded-full mx-auto mb-2" />
      <p>Loading themes...</p>
    </div>
  </div>
)}
                        <div
                            ref={innerRef}
                            className={cn(
                                'rounded-2xl overflow-hidden h-full shadow-lg group cursor-move'
                            )}
                        >
                            <div   style={{ 
    backgroundColor: props.codeBoxStyles.headerBackgroundColor,
  }} className="drag-handle flex gap-3 bg-[#2F343A] rounded-t-2xl h-17 items-center px-5">
                                <div className="rounded-full h-5 w-5 bg-[#FF5F57]"></div>
                                <div className="rounded-full h-5 w-5 bg-[#FEBC2E]"></div>
                                <div className="rounded-full h-5 w-5 bg-[#28C840]"></div>
                                {editingName ? (
                                    <div style={{ backgroundColor: editorBgColor }} className=" px-3 h-full mt-4 ml-3 overflow-hidden flex items-center rounded-t-lg group">
                                        {icon && (
                                            <img
                                                src={icon}
                                                alt={ext}
                                                className="w-11 pl-3"
                                            />
                                        )}
                                        <input
                                            className="pl-3 text-gray-300 font-Poppins text-lg font-medium outline-none mr-[-90px]"
                                            placeholder={`untitled.${getFileExtension(
                                                props.language
                                            )}`}
                                            defaultValue={fileName ?? ''}
                                            onChange={(e) =>
                                                setFileName(e.target.value)
                                            }
                                            autoFocus
                                        />
                                        <button
                                        style={{backgroundColor: props.codeBoxStyles.headerBackgroundColor}}
                                            className={cn(
                                                'p-2 cursor-pointer rounded-full transition-all duration-300 ease-in-out opacity-0 group-hover:opacity-100'
                                            )}
                                            onClick={() => {
                                                setEditingName(false)
                                                setFileName(null)
                                            }}
                                        >
                                            <img
                                                src="/icons/x.svg"
                                                alt="Add file"
                                                className="w-5 invert"
                                            />
                                        </button>
                                    </div>
                                ) : (
                                    <button
                                     style={{ backgroundColor: editorBgColor }}
                                        className={cn(
                                            'p-2 cursor-pointer rounded-full transition-all duration-300 ease-in-out opacity-0 group-hover:opacity-100'
                                        )}
                                        onClick={() => setEditingName(true)}
                                    >
                                        <img
                                            src="/icons/plus.svg"
                                            alt="Add file"
                                            className="w-5"
                                        />
                                    </button>
                                )}
                            </div>

                            <Editor
                                theme={props.theme}
                                language={props.language}
                                value={codeContent} // بدلاً من defaultValue
                                onChange={handleEditorChange} // أضف هذا
                                beforeMount={handleEditorWillMount}
                                onMount={(editor) => {
                                    setEditorInstance(editor)

                                    // إضافة مستمع تغيير المحتوى
                                    editor.onDidChangeModelContent(() => {
                                        const value = editor.getValue()
                                        handleEditorChange(value)
                                    })

                                    // تطبيق الثيم بعد التحميل مباشرة
                                    if (isHighlighterReady) {
                                        monaco.editor.setTheme(props.theme)
                                    }
                                }}
                                options={{
                                    minimap: { enabled: false },
                                    scrollbar: {
                                        vertical: 'hidden',
                                        horizontal: 'hidden',
                                        handleMouseWheel: true,
                                        verticalScrollbarSize: 0,
                                        horizontalScrollbarSize: 0,
                                    },

                                    lineNumbers: 'off',
                                    scrollBeyondLastLine: false,
                                    padding: {
                                        top: props.codeBoxStyles.paddingTop,
                                        bottom: props.codeBoxStyles.paddingBottom,
                                        left: props.codeBoxStyles.paddingLeft,
                                        right: props.codeBoxStyles.paddingRight,
                                    },
                                    lineHeight: 24,
                                    fontFamily:
                                        "Fira Code, Consolas, Monaco, 'Courier New', monospace",
                                    fontLigatures: true,
                                    wordWrap: 'on',
                                    wordWrapColumn: 120,
                                    wrappingIndent: 'indent',
                                    renderLineHighlight: 'none',
                                    readOnly: props.isTypingMode, // أضف هذا السطر
                                    cursorBlinking: props.isTypingMode
                                        ? 'solid'
                                        : 'blink', // عدّل هذا السطر
                                    smoothScrolling: true,
                                    fontSize: 20,
                                    guides: {
                                        bracketPairs: false,
                                        bracketPairsHorizontal: false,
                                        indentation: false,
                                    },
                                }}
                            />
                        </div>
                    </Rnd>
                </div>
            </Rnd>
        </section>
    )
}

export default CodeBox
