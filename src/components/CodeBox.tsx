import { useEffect, useRef, useState, useCallback } from "react";
import { Rnd } from "react-rnd";
import Editor from '@monaco-editor/react';
import { createHighlighter } from "shiki";
import { shikiToMonaco } from "@shikijs/monaco";
import * as monaco from "monaco-editor";
import { cn, getExtensionFromFilename, getFileExtension, getFileIcon } from "../lib/utils";

interface BoxStyleProps {
  fromColor: string
  toColor: string
  width: number
  height: number
  borderRadius: number
}

type CodeBoxStyles = {
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  scale: number;
  shadowX: number;
  shadowY: number;
  paddingTop: number;
  paddingRight: number;
  paddingBottom: number;
  paddingLeft: number;
  opacity: number;
  borderWidth: number;
  borderColor: string;
  alignX: "left" | "center" | "right";
  alignY: "top" | "center" | "bottom";
  autoWidth: boolean;
  autoHeight: boolean;
};

type DownloadType = "png" | "svg";
interface Props {
    language?: string
    theme?: string
    boxStyle: BoxStyleProps
    onSelect: () => void
    onUnSelect: () => void
    isSelected: boolean
    codeBoxStyles: CodeBoxStyles
    setCodeBoxStyles: (styles: CodeBoxStyles) => void
    onRndChange: (d: any, deltaResizeDir: any, ref: any, delta: any, position: any) => void
      animatedCode?: string
    isTypingMode?: boolean
    onCodeChange?: (code: string) => void
  }
const CodeBox = ({language = "javascript", theme = "github-dark-dimmed", boxStyle, codeBoxStyles, onSelect, onUnSelect, isSelected, setCodeBoxStyles, onRndChange, animatedCode, isTypingMode = false, onCodeChange }: Props) => {
    const [editorInstance, setEditorInstance] = useState<monaco.editor.IStandaloneCodeEditor | null>(null);
    const [fileName, setFileName] = useState<string | null>(null);
    const [editingName, setEditingName] = useState(false);
    const [isHighlighterReady, setIsHighlighterReady] = useState(false);
    const ref = useRef<HTMLDivElement | null>(null);
    const wrapperRef = useRef<HTMLDivElement | null>(null);
    const innerRef = useRef<HTMLDivElement | null>(null);
        const [codeContent, setCodeContent] = useState(`function sayHello() {
    console.log("Hello, World!");
}`);
    const isUpdatingFromAnimation = useRef(false);
    // onClickOutside
  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    function handleWrapperClick(event: MouseEvent) {
      const target = event.target as Node;
      // إذا innerRef موجود والهدف داخل inner => نعتبره select
      if (innerRef.current && innerRef.current.contains(target)) {
        // click inside codebox
        onSelect();
        return;
      }
      // أما لو الهدف داخل الـ section (wrapper) لكن ليس داخل inner => unselect
      if (wrapper && wrapper.contains(target) && (!innerRef.current || !innerRef.current.contains(target))) {
        onUnSelect();
      }
    }

    // نربط على mousedown لرد فعل أسرع (أو استخدم click لو تفضّل)
    wrapper.addEventListener("mousedown", handleWrapperClick);
    return () => wrapper.removeEventListener("mousedown", handleWrapperClick);
  }, [onSelect, onUnSelect]);
    
    // تحديث اللغة عند تغيير البروبس
    useEffect(() => {
        if (editorInstance && language && isHighlighterReady) {
            const model = editorInstance.getModel();
            if (model) {
                monaco.editor.setModelLanguage(model, language);
            }
        }
    }, [language, editorInstance, isHighlighterReady]);
    
    // تحديث الثيم عند تغيير البروبس
    useEffect(() => {
        if (theme && isHighlighterReady) {
            monaco.editor.setTheme(theme);
        }
    }, [theme]);  
    
    const handleEditorWillMount = async (monacoInstance: typeof monaco) => {
        try {
            const highlighter = await createHighlighter({
                themes: [theme, 'one-dark-pro'], 
                langs: [language, 'html']
            });
            shikiToMonaco(highlighter, monacoInstance);
            setIsHighlighterReady(true);
        } catch (error) {
            console.error("Error loading highlighter:", error);
        }
    };
    
    const ext = getExtensionFromFilename(fileName ?? "");
    const icon = getFileIcon[ext] ?? getFileIcon["txt"];

  //animation
  // دالة معالجة تغيير المحرر
  const handleEditorChange = useCallback((value: string | undefined) => {
    if (value !== undefined && !isUpdatingFromAnimation.current) {
      setCodeContent(value);
      onCodeChange?.(value);
    }
  }, [onCodeChange]);

  // تحديث المحرر عند تغيير الكود المتحرك
  useEffect(() => {
    if (isTypingMode && animatedCode !== undefined && editorInstance) {
      isUpdatingFromAnimation.current = true;
      
      editorInstance.setValue(animatedCode);
      setCodeContent(animatedCode);
      
      // إعادة تعيين المؤشر في نهاية النص
      const model = editorInstance.getModel();
      if (model) {
        const lineCount = model.getLineCount();
        const lastLineLength = model.getLineLength(lineCount);
        editorInstance.setPosition({ lineNumber: lineCount, column: lastLineLength + 1 });
      }
      
      setTimeout(() => {
        isUpdatingFromAnimation.current = false;
      }, 50);
    }
  }, [animatedCode, isTypingMode, editorInstance]);
  // نهاية animation

    return (
      <section ref={wrapperRef} className="flex justify-center items-center w-full h-full">
        <div 
            ref={ref}
            className="relative"
            style={{
                background: `linear-gradient(to right, ${boxStyle.fromColor}, ${boxStyle.toColor})`,
                width: boxStyle.width,
                height: boxStyle.height,
                borderRadius: boxStyle.borderRadius
            }}
        >
          <Rnd
            default={{
              x: codeBoxStyles.x,
              y: codeBoxStyles.y,
              width: codeBoxStyles.autoWidth ? "auto" : codeBoxStyles.width,
              height: codeBoxStyles.autoHeight ? "auto" : codeBoxStyles.height,
            }}
            size={{
              width: codeBoxStyles.autoWidth ? "auto" : codeBoxStyles.width,
              height: codeBoxStyles.autoHeight ? "auto" : codeBoxStyles.height,
            }}
            position={{ x: codeBoxStyles.x, y: codeBoxStyles.y }}
            enableResizing={!codeBoxStyles.autoWidth || !codeBoxStyles.autoHeight}
            dragHandleClassName="drag-handle"
            onDragStop={(e, d) => {
              setCodeBoxStyles({ ...codeBoxStyles, x: d.x, y: d.y })
            }}
            onResizeStop={(e, direction, ref, delta, position) => {
              setCodeBoxStyles({
                ...codeBoxStyles,
                width: parseInt(ref.style.width),
                height: parseInt(ref.style.height),
                x: position.x,
                y: position.y,
              })
            }}
            style={{
              rotate: `${codeBoxStyles.rotation}deg`,
              borderRadius: "16px",
              overflow: "hidden",
              transform: "translate(-50%, -50%)",
              boxShadow: `${codeBoxStyles.shadowX}px ${codeBoxStyles.shadowY}px 30px rgba(0, 0, 0, 0.3)`,
              opacity: codeBoxStyles.opacity / 100,
              border: `${codeBoxStyles.borderWidth}px solid ${codeBoxStyles.borderColor}`,
            }}
            onClick={onSelect}
            className={cn(isSelected ? "ring-2 ring-white ring-opacity-50" : "")}
          >
            <div
              ref={innerRef}
              className={cn("rounded-2xl overflow-hidden h-full shadow-lg group cursor-move")}
            >
              <div className="drag-handle flex gap-3 bg-[#2F343A] rounded-t-2xl h-17 items-center px-5">
                <div className="rounded-full h-5 w-5 bg-[#FF5F57]"></div>
                <div className="rounded-full h-5 w-5 bg-[#FEBC2E]"></div>
                <div className="rounded-full h-5 w-5 bg-[#28C840]"></div>
                    {editingName ? (
                        <div className="bg-[#22272E] px-3 h-full mt-4 ml-3 overflow-hidden flex items-center rounded-t-lg gap-2">
                            {icon && <img src={icon} alt={ext} className="w-8" />}
                            <input
                                className=" text-gray-300 font-Poppins text-lg font-medium outline-none"
                                placeholder={`untitled.${getFileExtension(language)}`}
                                defaultValue={fileName ?? ''}
                                onChange={(e) => setFileName(e.target.value)}
                                autoFocus
                            />
                            <button
                                className={cn(
                                `bg-[#22272E]`,
                                "p-2 cursor-pointer rounded-full transition-all duration-300 ease-in-out opacity-0 group-hover:opacity-100"
                                )}
                                onClick={() => {setEditingName(false); setFileName(null)}}
                            >
                                <img src="/icons/plus.svg" alt="Add file" className="w-3" />
                            </button>
                        </div>
                    ) : (
                        <button
                            className={cn(
                            `bg-[#22272E]`,
                            "p-2 cursor-pointer rounded-full transition-all duration-300 ease-in-out opacity-0 group-hover:opacity-100"
                            )}
                            onClick={() => setEditingName(true)}
                        >
                            <img src="/icons/plus.svg" alt="Add file" className="w-5" />
                        </button>
                    )}
                </div>

                <Editor
                    theme={theme}
                    language={language}
                    value={codeContent} // بدلاً من defaultValue
                    onChange={handleEditorChange} // أضف هذا
                    beforeMount={handleEditorWillMount}
                    onMount={(editor) => {
                      setEditorInstance(editor);
                      
                      // إضافة مستمع تغيير المحتوى
                      editor.onDidChangeModelContent(() => {
                        const value = editor.getValue();
                        handleEditorChange(value);
                      });

                      // تطبيق الثيم بعد التحميل مباشرة
                      if (isHighlighterReady) {
                          monaco.editor.setTheme(theme);
                      }
                    }}
                    options={{
                    minimap: { enabled: false },
                    scrollbar: {
                        vertical: "hidden",
                        horizontal: "hidden",
                        handleMouseWheel: true,
                        verticalScrollbarSize: 0,
                        horizontalScrollbarSize: 0,
                    },

                    lineNumbers: "off",
                    scrollBeyondLastLine: false,
                    padding: { 
                        top: codeBoxStyles.paddingTop, 
                        bottom: codeBoxStyles.paddingBottom,
                        left: codeBoxStyles.paddingLeft,
                        right: codeBoxStyles.paddingRight,
                    },
                    lineHeight: 24,
                    fontFamily: "Fira Code, Consolas, Monaco, 'Courier New', monospace",
                    fontLigatures: true,
                    wordWrap: "on",
                    wordWrapColumn: 120,
                    wrappingIndent: "indent",
                    renderLineHighlight: "none",
                    readOnly: isTypingMode, // أضف هذا السطر
                    cursorBlinking: isTypingMode ? "solid" : "blink", // عدّل هذا السطر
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
      </section>
    );
}

export default CodeBox;