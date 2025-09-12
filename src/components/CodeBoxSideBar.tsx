import { useState } from 'react'
import { Input } from './ui/input'
import { Label } from './ui/label'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from './ui/select'
import TypingAnimation from './TypingAnimation'
import type { CodeBoxSidebarProps } from '../lib/types/editor'

const CodeBoxSidebar = ({ ...props }: CodeBoxSidebarProps) => {
    const [activeTab, setActiveTab] = useState('design')

    // دوال التحكم
    const handleAlignX = (align) => {
        let x = props.codeBoxStyles.x
        switch (align) {
            case 'left':
                x = 50
                break
            case 'center':
                x = 400
                break
            case 'right':
                x = 750
                break
        }
        props.setCodeBoxStyles({ ...props.codeBoxStyles, x, alignX: align })
    }

    const handleAlignY = (align) => {
        let y = props.codeBoxStyles.y
        switch (align) {
            case 'top':
                y = 50
                break
            case 'center':
                y = 250
                break
            case 'bottom':
                y = 450
                break
        }
        props.setCodeBoxStyles({ ...props.codeBoxStyles, y, alignY: align })
    }

    const toggleAutoWidth = () => {
        props.setCodeBoxStyles({
            ...props.codeBoxStyles,
            autoWidth: !props.codeBoxStyles.autoWidth,
        })
    }

    const toggleAutoHeight = () => {
        props.setCodeBoxStyles({
            ...props.codeBoxStyles,
            autoHeight: !props.codeBoxStyles.autoHeight,
        })
    }

    return (
        <aside className="w-72 pr-5 bg-neutral-900 text-white border-l border-neutral-800 flex flex-col">
            {/* Header with Tabs */}
            <div className="p-4 border-b border-neutral-800">
                <div className="flex gap-1 mb-4">
                    <button
                        className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                            activeTab === 'design'
                                ? 'bg-neutral-700 text-white'
                                : 'bg-transparent text-neutral-400 hover:text-white'
                        }`}
                        onClick={() => setActiveTab('design')}
                    >
                        Design
                    </button>
                    <button
                        className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                            activeTab === 'animation'
                                ? 'bg-neutral-700 text-white'
                                : 'bg-transparent text-neutral-400 hover:text-white'
                        }`}
                        onClick={() => setActiveTab('animation')}
                    >
                        Animation
                    </button>
                    <div className="ml-auto">
                        <div className="w-5 h-5 bg-green-500 rounded flex items-center justify-center">
                            <span className="text-xs text-white">✓</span>
                        </div>
                    </div>
                </div>

                {/* Toolbar Icons */}
                <div className="flex items-center gap-2 mb-4">
                    <button
                        className="p-2 bg-neutral-800 rounded hover:bg-neutral-700"
                        onClick={props.onBackToBackground}
                        title="Back to Background"
                    >
                        ←
                    </button>
                    <button className="p-2 bg-neutral-800 rounded hover:bg-neutral-700">
                        +
                    </button>
                    <button className="p-2 bg-neutral-800 rounded hover:bg-neutral-700">
                        ⊞
                    </button>
                    <button className="p-2 bg-neutral-800 rounded hover:bg-neutral-700">
                        T
                    </button>
                    <button className="p-2 bg-neutral-800 rounded hover:bg-neutral-700">
                        ⌘
                    </button>
                    <button className="p-2 bg-neutral-800 rounded hover:bg-neutral-700 underline">
                        U
                    </button>
                </div>

                {/* Position - قابلة للتعديل */}
                <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                        <Label className="text-xs text-neutral-400 mb-1 block">
                            X
                        </Label>
                        <Input
                            type="number"
                            value={Math.round(props.codeBoxStyles.x * 100) / 100}
                            onChange={(e) =>
                                props.setCodeBoxStyles({
                                    ...props.codeBoxStyles,
                                    x: parseFloat(e.target.value) || 0,
                                })
                            }
                            className="bg-neutral-800 rounded px-3 py-2 text-sm text-white border-neutral-700 h-8"
                        />
                    </div>
                    <div>
                        <Label className="text-xs text-neutral-400 mb-1 block">
                            Y
                        </Label>
                        <Input
                            type="number"
                            value={Math.round(props.codeBoxStyles.y * 100) / 100}
                            onChange={(e) =>
                                props.setCodeBoxStyles({
                                    ...props.codeBoxStyles,
                                    y: parseFloat(e.target.value) || 0,
                                })
                            }
                            className="bg-neutral-800 rounded px-3 py-2 text-sm text-white border-neutral-700 h-8"
                        />
                    </div>
                </div>

                {/* Size - قابلة للتعديل */}
                <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                        <Label className="text-xs text-neutral-400 mb-1 block">
                            W
                        </Label>
                        <div className="bg-neutral-800 rounded px-3 py-2 text-sm flex items-center justify-between h-8">
                            {props.codeBoxStyles.autoWidth ? (
                                <span className="text-neutral-400">auto</span>
                            ) : (
                                <Input
                                    type="number"
                                    value={props.codeBoxStyles.width || 450}
                                    onChange={(e) =>
                                        props.setCodeBoxStyles({
                                            ...props.codeBoxStyles,
                                            width:
                                                parseInt(e.target.value) || 450,
                                        })
                                    }
                                    className="bg-transparent border-none text-white text-sm p-0 h-6"
                                />
                            )}
                            <button
                                className={`text-xs ml-2 ${
                                    props.codeBoxStyles.autoWidth
                                        ? 'text-blue-400'
                                        : 'text-neutral-400'
                                }`}
                                onClick={toggleAutoWidth}
                            >
                                🔗
                            </button>
                        </div>
                    </div>
                    <div>
                        <Label className="text-xs text-neutral-400 mb-1 block">
                            H
                        </Label>
                        <div className="bg-neutral-800 rounded px-3 py-2 text-sm flex items-center justify-between h-8">
                            {props.codeBoxStyles.autoHeight ? (
                                <span className="text-neutral-400">auto</span>
                            ) : (
                                <Input
                                    type="number"
                                    value={props.codeBoxStyles.height || 220}
                                    onChange={(e) =>
                                        props.setCodeBoxStyles({
                                            ...props.codeBoxStyles,
                                            height:
                                                parseInt(e.target.value) || 220,
                                        })
                                    }
                                    className="bg-transparent border-none text-white text-sm p-0 h-6"
                                />
                            )}
                            <button
                                className={`text-xs ml-2 ${
                                    props.codeBoxStyles.autoHeight
                                        ? 'text-blue-400'
                                        : 'text-neutral-400'
                                }`}
                                onClick={toggleAutoHeight}
                            >
                                +
                            </button>
                        </div>
                    </div>
                </div>

                {/* Rotation and Scale - قابلة للتعديل */}
                <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                        <Label className="text-xs text-neutral-400 mb-1 block">
                            ↻ Rotation
                        </Label>
                        <Input
                            type="number"
                            value={props.codeBoxStyles.rotation || 0}
                            onChange={(e) =>
                                props.setCodeBoxStyles({
                                    ...props.codeBoxStyles,
                                    rotation: parseInt(e.target.value) || 0,
                                })
                            }
                            className="bg-neutral-800 rounded px-3 py-2 text-sm text-white border-neutral-700 h-8"
                        />
                    </div>
                    <div>
                        <Label className="text-xs text-neutral-400 mb-1 block">
                            Scale
                        </Label>
                        <div className="flex items-center gap-2">
                            <Input
                                type="number"
                                value={props.codeBoxStyles.scale || 100}
                                onChange={(e) =>
                                    props.setCodeBoxStyles({
                                        ...props.codeBoxStyles,
                                        scale: parseInt(e.target.value) || 100,
                                    })
                                }
                                className="flex-1 bg-neutral-800 border-neutral-700 text-white text-xs h-8"
                                min="10"
                                max="500"
                            />
                            <span className="text-xs text-neutral-400">%</span>
                        </div>
                    </div>
                </div>
            </div>
            <div className="p-4 border-b border-neutral-800">
                <h3 className="text-white font-medium mb-4">Header Style</h3>

                {/* Header Background Color */}
                <div className="mb-4">
                    <Label className="text-sm text-neutral-300 mb-2 block">
                        Header Background
                    </Label>
                    <Input
                        type="color"
                        value={props.codeBoxStyles.headerBackgroundColor}
                        onChange={(e) =>
                            props.setCodeBoxStyles({
                                ...props.codeBoxStyles,
                                headerBackgroundColor: e.target.value,
                            })
                        }
                        className="w-full h-10 bg-neutral-800 border-neutral-700"
                    />
                </div>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto">
                {activeTab === 'design' && (
                    <div className="p-6 space-y-6">
                        {/* Position Constraints */}
                        <div>
                            <Label className="text-sm font-medium text-neutral-300 mb-3 block">
                                Position Constraints
                            </Label>
                            <div className="bg-neutral-800 rounded p-4 flex items-center justify-center mb-4">
                                <div className="relative">
                                    <div className="w-12 h-12 border-2 border-neutral-600 rounded flex items-center justify-center">
                                        <div className="w-2 h-2 bg-blue-500 rounded"></div>
                                    </div>
                                    <div className="absolute -top-2 -left-2 w-4 h-4 border-2 border-neutral-500"></div>
                                    <div className="absolute -top-2 -right-2 w-4 h-4 border-2 border-neutral-500"></div>
                                    <div className="absolute -bottom-2 -left-2 w-4 h-4 border-2 border-neutral-500"></div>
                                    <div className="absolute -bottom-2 -right-2 w-4 h-4 border-2 border-neutral-500"></div>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <div className="flex items-center justify-between">
                                    <Label className="text-xs text-neutral-400">
                                        X
                                    </Label>
                                    <Select
                                        value={props.codeBoxStyles.alignX || 'center'}
                                        onValueChange={handleAlignX}
                                    >
                                        <SelectTrigger className="w-24 h-6 text-xs bg-neutral-800 border-neutral-700">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent className="bg-neutral-800 border-neutral-700">
                                            <SelectItem
                                                value="center"
                                                className="text-white"
                                            >
                                                Center
                                            </SelectItem>
                                            <SelectItem
                                                value="left"
                                                className="text-white"
                                            >
                                                Left
                                            </SelectItem>
                                            <SelectItem
                                                value="right"
                                                className="text-white"
                                            >
                                                Right
                                            </SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="flex items-center justify-between">
                                    <Label className="text-xs text-neutral-400">
                                        Y
                                    </Label>
                                    <Select
                                        value={props.codeBoxStyles.alignY || 'center'}
                                        onValueChange={handleAlignY}
                                    >
                                        <SelectTrigger className="w-24 h-6 text-xs bg-neutral-800 border-neutral-700">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent className="bg-neutral-800 border-neutral-700">
                                            <SelectItem
                                                value="center"
                                                className="text-white"
                                            >
                                                Center
                                            </SelectItem>
                                            <SelectItem
                                                value="top"
                                                className="text-white"
                                            >
                                                Top
                                            </SelectItem>
                                            <SelectItem
                                                value="bottom"
                                                className="text-white"
                                            >
                                                Bottom
                                            </SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>
                        </div>

                        {/* Advanced Styles */}
                        <div>
                            <Label className="text-sm font-medium text-neutral-300 mb-3 block">
                                Advanced Styles
                            </Label>
                            <div className="space-y-4">
                                {/* Opacity */}
                                <div className="flex items-center gap-2">
                                    <div
                                        className="w-4 h-4 bg-neutral-700 rounded-full"
                                        style={{
                                            opacity:
                                                (props.codeBoxStyles.opacity || 100) /
                                                100,
                                        }}
                                    ></div>
                                    <Input
                                        type="number"
                                        value={props.codeBoxStyles.opacity || 100}
                                        onChange={(e) =>
                                            props.setCodeBoxStyles({
                                                ...props.codeBoxStyles,
                                                opacity: Math.max(
                                                    0,
                                                    Math.min(
                                                        100,
                                                        parseInt(
                                                            e.target.value
                                                        ) || 100
                                                    )
                                                ),
                                            })
                                        }
                                        className="w-16 bg-neutral-800 border-neutral-700 text-white text-xs h-6"
                                        min="0"
                                        max="100"
                                    />
                                    <span className="text-xs text-neutral-400">
                                        %
                                    </span>
                                    <button className="text-xs ml-auto hover:text-white">
                                        ↻
                                    </button>
                                    <button className="text-xs hover:text-white">
                                        📋
                                    </button>
                                    <span className="text-xs text-neutral-400">
                                        10
                                    </span>
                                    <span className="text-xs text-neutral-400">
                                        px
                                    </span>
                                    <button className="text-xs hover:text-white">
                                        ↻
                                    </button>
                                </div>

                                {/* Border */}
                                <div className="flex items-center gap-2">
                                    <div
                                        className="w-4 h-4 rounded-full"
                                        style={{
                                            border: `${
                                                props.codeBoxStyles.borderWidth || 0
                                            }px solid ${
                                                props.codeBoxStyles.borderColor ||
                                                '#ffffff'
                                            }`,
                                            backgroundColor: 'transparent',
                                        }}
                                    ></div>
                                    <Input
                                        type="number"
                                        value={props.codeBoxStyles.borderWidth || 0}
                                        onChange={(e) =>
                                            props.setCodeBoxStyles({
                                                ...props.codeBoxStyles,
                                                borderWidth: Math.max(
                                                    0,
                                                    parseInt(e.target.value) ||
                                                        0
                                                ),
                                            })
                                        }
                                        className="w-16 bg-neutral-800 border-neutral-700 text-white text-xs h-6"
                                        min="0"
                                    />
                                    <span className="text-xs text-neutral-400">
                                        px
                                    </span>
                                    <button className="text-xs ml-auto hover:text-white">
                                        ↻
                                    </button>
                                    <Input
                                        type="color"
                                        value={
                                            props.codeBoxStyles.borderColor ||
                                            '#ffffff'
                                        }
                                        onChange={(e) =>
                                            props.setCodeBoxStyles({
                                                ...props.codeBoxStyles,
                                                borderColor: e.target.value,
                                            })
                                        }
                                        className="w-8 h-6 bg-neutral-800 border-neutral-700 rounded cursor-pointer"
                                    />
                                    <span className="text-xs text-neutral-400">
                                        100
                                    </span>
                                    <span className="text-xs text-neutral-400">
                                        %
                                    </span>
                                    <button className="text-xs hover:text-white">
                                        ↻
                                    </button>
                                </div>

                                {/* Shadow */}
                                <div className="flex items-center gap-2">
                                    <span className="text-xs text-neutral-400 w-4">
                                        S
                                    </span>
                                    <span className="text-xs text-neutral-400 w-8">
                                        0
                                    </span>
                                    <span className="text-xs text-neutral-400">
                                        %
                                    </span>
                                    <button className="text-xs ml-auto hover:text-white">
                                        ↻
                                    </button>
                                    <div className="w-4 h-4 bg-neutral-700 rounded-full"></div>
                                    <span className="text-xs text-neutral-400 w-8">
                                        0
                                    </span>
                                    <button className="text-xs hover:text-white">
                                        ↻
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Box Shadow */}
                        <div>
                            <button className="w-full bg-neutral-800 hover:bg-neutral-700 rounded px-4 py-2 text-sm text-white transition-colors">
                                Change Box-Shadow
                            </button>
                        </div>

                        {/* Shadow Preview */}
                        <div className="bg-neutral-800 rounded p-4">
                            <div className="flex items-center gap-3 mb-3">
                                <div className="w-8 h-8 bg-blue-500 rounded"></div>
                                <div>
                                    <div className="text-sm text-white">
                                        Shadow
                                    </div>
                                    <div className="text-xs text-neutral-400">
                                        Box Shadow
                                    </div>
                                </div>
                                <button className="ml-auto text-xs hover:text-white">
                                    ↻
                                </button>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <Label className="text-xs text-neutral-400 mb-1 block">
                                        X
                                    </Label>
                                    <Input
                                        type="number"
                                        value={props.codeBoxStyles.shadowX || 0}
                                        onChange={(e) =>
                                            props.setCodeBoxStyles({
                                                ...props.codeBoxStyles,
                                                shadowX:
                                                    parseInt(e.target.value) ||
                                                    0,
                                            })
                                        }
                                        className="w-full h-8 bg-neutral-700 border-neutral-600 text-white text-xs"
                                    />
                                </div>
                                <div>
                                    <Label className="text-xs text-neutral-400 mb-1 block">
                                        Y
                                    </Label>
                                    <Input
                                        type="number"
                                        value={props.codeBoxStyles.shadowY || 0}
                                        onChange={(e) =>
                                            props.setCodeBoxStyles({
                                                ...props.codeBoxStyles,
                                                shadowY:
                                                    parseInt(e.target.value) ||
                                                    0,
                                            })
                                        }
                                        className="w-full h-8 bg-neutral-700 border-neutral-600 text-white text-xs"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Padding */}
                        <div>
                            <Label className="text-sm font-medium text-neutral-300 mb-3 block">
                                Padding
                            </Label>
                            <div className="space-y-2">
                                <div className="grid grid-cols-2 gap-2">
                                    <div className="flex items-center gap-1">
                                        <span className="text-xs">↑</span>
                                        <Input
                                            type="number"
                                            value={
                                                props.codeBoxStyles.paddingTop || 21
                                            }
                                            onChange={(e) =>
                                                props.setCodeBoxStyles({
                                                    ...props.codeBoxStyles,
                                                    paddingTop: Math.max(
                                                        0,
                                                        parseInt(
                                                            e.target.value
                                                        ) || 21
                                                    ),
                                                })
                                            }
                                            className="flex-1 h-6 bg-neutral-800 border-neutral-700 text-white text-xs"
                                            min="0"
                                        />
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <span className="text-xs">🔒</span>
                                        <Input
                                            type="number"
                                            value={
                                                props.codeBoxStyles.paddingRight || 21
                                            }
                                            onChange={(e) =>
                                                props.setCodeBoxStyles({
                                                    ...props.codeBoxStyles,
                                                    paddingRight: Math.max(
                                                        0,
                                                        parseInt(
                                                            e.target.value
                                                        ) || 21
                                                    ),
                                                })
                                            }
                                            className="flex-1 h-6 bg-neutral-800 border-neutral-700 text-white text-xs"
                                            min="0"
                                        />
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-2">
                                    <div className="flex items-center gap-1">
                                        <span className="text-xs">←</span>
                                        <Input
                                            type="number"
                                            value={
                                                props.codeBoxStyles.paddingLeft || 21
                                            }
                                            onChange={(e) =>
                                                props.setCodeBoxStyles({
                                                    ...props.codeBoxStyles,
                                                    paddingLeft: Math.max(
                                                        0,
                                                        parseInt(
                                                            e.target.value
                                                        ) || 21
                                                    ),
                                                })
                                            }
                                            className="flex-1 h-6 bg-neutral-800 border-neutral-700 text-white text-xs"
                                            min="0"
                                        />
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <span className="text-xs">🔒</span>
                                        <span className="text-xs">→</span>
                                        <Input
                                            type="number"
                                            value={
                                                props.codeBoxStyles.paddingBottom ||
                                                21
                                            }
                                            onChange={(e) =>
                                                props.setCodeBoxStyles({
                                                    ...props.codeBoxStyles,
                                                    paddingBottom: Math.max(
                                                        0,
                                                        parseInt(
                                                            e.target.value
                                                        ) || 21
                                                    ),
                                                })
                                            }
                                            className="flex-1 h-6 bg-neutral-800 border-neutral-700 text-white text-xs"
                                            min="0"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'animation' && (
                    <div>
                        <div className="text-center text-neutral-400 py-8">
                            <div className="text-4xl mb-4">🎬</div>
                            <h3 className="text-lg mb-2">Animation Controls</h3>
                            <p className="text-sm">
                                Animation settings will appear here
                            </p>
                        </div>
                        <TypingAnimation
                            originalCode={ props.originalCode }
                            onAnimatedCodeChange={props.setAnimatedCode}
                            isAnimating={props.isTypingMode}
                            setIsAnimating={props.setIsTypingMode}
                        />
                    </div>
                )}
            </div>
        </aside>
    )
}

export default CodeBoxSidebar
