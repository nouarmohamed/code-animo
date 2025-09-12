import { useState } from 'react'
import { Slider } from './ui/slider'
import { Input } from './ui/input'
import { Label } from './ui/label'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from './ui/select'
import { availableLanguages, availableThemes } from '../lib/constents'
import type { SidebarProps } from '../lib/types/editor'

const WrapperSidebar = ({ ...props }: SidebarProps) => {
    const [sizeMode, setSizeMode] = useState('fixed')
    return (
        <aside className="w-72 bg-neutral-900 text-white border-l border-neutral-800 flex flex-col">
            {/* Background Section */}
            <div className="p-6 border-b border-neutral-800">
                <div className="flex items-center gap-2 mb-6">
                    <div className="w-6 h-6 bg-green-500 rounded flex items-center justify-center">
                        <span className="text-sm text-white">✓</span>
                    </div>
                    <h2 className="text-lg font-semibold text-white">
                        Background
                    </h2>
                </div>

                {/* Size Mode */}
                <div className="mb-6">
                    <Label className="text-sm font-medium text-neutral-300 mb-3 block">
                        Size Mode
                    </Label>
                    <div className="flex gap-3">
                        <button
                            className={`flex-1 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                                sizeMode === 'fixed'
                                    ? 'bg-neutral-700 text-white'
                                    : 'bg-neutral-800 text-neutral-400 hover:bg-neutral-700'
                            }`}
                            onClick={() => setSizeMode('fixed')}
                        >
                            Fixed
                        </button>
                        <button
                            className={`flex-1 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                                sizeMode === 'auto'
                                    ? 'bg-neutral-700 text-white'
                                    : 'bg-neutral-800 text-neutral-400 hover:bg-neutral-700'
                            }`}
                            onClick={() => setSizeMode('auto')}
                        >
                            Auto
                        </button>
                    </div>
                </div>

                {/* Position */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                    <div>
                        <Label className="text-xs text-neutral-400 mb-2 block">
                            X
                        </Label>
                        <Input
                            type="number"
                            value={props.boxStyle.x || 0}
                            onChange={(e) =>
                                props.setBoxStyle({
                                    ...props.boxStyle,
                                    x: parseInt(e.target.value) || 0,
                                })
                            }
                            className="w-full h-9 bg-neutral-800 border-neutral-700 text-white text-sm px-3"
                        />
                    </div>
                    <div>
                        <Label className="text-xs text-neutral-400 mb-2 block">
                            Y
                        </Label>
                        <Input
                            type="number"
                            value={props.boxStyle.y || 0}
                            onChange={(e) =>
                                props.setBoxStyle({
                                    ...props.boxStyle,
                                    y: parseInt(e.target.value) || 0,
                                })
                            }
                            className="w-full h-9 bg-neutral-800 border-neutral-700 text-white text-sm px-3"
                        />
                    </div>
                </div>

                {/* Dimensions */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                    <div>
                        <Label className="text-xs text-neutral-400 mb-2 block">
                            W
                        </Label>
                        <Input
                            type="number"
                            value={props.boxStyle.width}
                            onChange={(e) =>
                                props.setBoxStyle({
                                    ...props.boxStyle,
                                    width: parseInt(e.target.value) || 400,
                                })
                            }
                            className="w-full h-9 bg-neutral-800 border-neutral-700 text-white text-sm px-3"
                        />
                    </div>
                    <div>
                        <Label className="text-xs text-neutral-400 mb-2 block">
                            H
                        </Label>
                        <Input
                            type="number"
                            value={props.boxStyle.height}
                            onChange={(e) =>
                                props.setBoxStyle({
                                    ...props.boxStyle,
                                    height: parseInt(e.target.value) || 200,
                                })
                            }
                            className="w-full h-9 bg-neutral-800 border-neutral-700 text-white text-sm px-3"
                        />
                    </div>
                </div>

                {/* Fill Section */}
                <div className="mb-6">
                    <Label className="text-sm font-medium text-neutral-300 mb-3 block">
                        Fill
                    </Label>
                    <div className="flex gap-3">
                        <div
                            className="w-14 h-9 rounded-md border border-neutral-700"
                            style={{ backgroundColor: props.boxStyle.fromColor }}
                        />
                        <div
                            className="w-14 h-9 rounded-md border border-neutral-700"
                            style={{ backgroundColor: props.boxStyle.toColor }}
                        />
                    </div>
                </div>
            </div>
            {/* Gradient Type Section */}
            <div className="p-6">
                <Label className="text-sm font-medium text-neutral-300 mb-3 block">
                    Background Type
                </Label>
                <div className="grid grid-cols-2 gap-3 mb-3">
                    <button
                        className={`px-4 py-2 rounded-md text-sm transition-colors ${
                            props.boxStyle.gradientType === 'linear'
                                ? 'bg-neutral-700 text-white'
                                : 'bg-neutral-800 text-neutral-400 hover:bg-neutral-700'
                        }`}
                        onClick={() =>
                            props.setBoxStyle({ ...props.boxStyle, gradientType: 'linear' })
                        }
                    >
                        Linear
                    </button>
                    <button
                        className={`px-4 py-2 rounded-md text-sm transition-colors ${
                            props.boxStyle.gradientType === 'radial'
                                ? 'bg-neutral-700 text-white'
                                : 'bg-neutral-800 text-neutral-400 hover:bg-neutral-700'
                        }`}
                        onClick={() =>
                            props.setBoxStyle({ ...props.boxStyle, gradientType: 'radial' })
                        }
                    >
                        Radial
                    </button>
                    <button
                        className={`px-4 py-2 rounded-md text-sm transition-colors ${
                            props.boxStyle.gradientType === 'solid'
                                ? 'bg-neutral-700 text-white'
                                : 'bg-neutral-800 text-neutral-400 hover:bg-neutral-700'
                        }`}
                        onClick={() =>
                            props.setBoxStyle({ ...props.boxStyle, gradientType: 'solid' })
                        }
                    >
                        Solid
                    </button>
                    <button
                        className={`px-4 py-2 rounded-md text-sm transition-colors ${
                            props.boxStyle.gradientType === 'transparent'
                                ? 'bg-neutral-700 text-white'
                                : 'bg-neutral-800 text-neutral-400 hover:bg-neutral-700'
                        }`}
                        onClick={() =>
                            props.setBoxStyle({
                                ...props.boxStyle,
                                gradientType: 'transparent',
                            })
                        }
                    >
                        Transparent
                    </button>
                    <button
                        className={`px-4 py-2 rounded-md text-sm transition-colors ${
                            props.boxStyle.gradientType === "conic" 
                                ? "bg-neutral-700 text-white" 
                                : "bg-neutral-800 text-neutral-400 hover:bg-neutral-700"
                        }`}
                        onClick={() => props.setBoxStyle({ ...props.boxStyle, gradientType: "conic" })}
                    >
                        Conic
                    </button>
                </div>
            </div>
            {/* Gradient Angle - أظهر فقط للخطي */}
            {props.boxStyle.gradientType === 'linear' && (
                <div className="px-6 pb-6">
                    <Label className="text-sm font-medium text-neutral-300 mb-2 block">
                        Gradient Angle ({props.boxStyle.gradientAngle}°)
                    </Label>
                    <Slider
                        value={[props.boxStyle.gradientAngle]}
                        min={0}
                        max={360}
                        step={1}
                        onValueChange={(val) =>
                            props.setBoxStyle({ ...props.boxStyle, gradientAngle: val[0] })
                        }
                        className="w-full"
                    />
                </div>
            )}

            {/* Gradient Position - أظهر فقط للدائري */}
            {props.boxStyle.gradientType === 'radial' && (
                <div className="px-6 pb-6">
                    <Label className="text-sm font-medium text-neutral-300 mb-2 block">
                        Position
                    </Label>
                    <Select
                        value={props.boxStyle.gradientPosition}
                        onValueChange={(value) =>
                            props.setBoxStyle({
                                ...props.boxStyle,
                                gradientPosition: value,
                            })
                        }
                    >
                        <SelectTrigger className="w-full bg-neutral-800 border-neutral-700 text-white">
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-neutral-800 border-neutral-700">
                            <SelectItem
                                value="center"
                                className="text-white hover:bg-neutral-700"
                            >
                                Center
                            </SelectItem>
                            <SelectItem
                                value="top"
                                className="text-white hover:bg-neutral-700"
                            >
                                Top
                            </SelectItem>
                            <SelectItem
                                value="bottom"
                                className="text-white hover:bg-neutral-700"
                            >
                                Bottom
                            </SelectItem>
                            <SelectItem
                                value="left"
                                className="text-white hover:bg-neutral-700"
                            >
                                Left
                            </SelectItem>
                            <SelectItem
                                value="right"
                                className="text-white hover:bg-neutral-700"
                            >
                                Right
                            </SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            )}

            {/* Controls Section */}
            <div className="p-6 flex-1 space-y-6 overflow-y-auto">
                {/* Language */}
                <div>
                    <Label className="text-sm font-medium text-neutral-300 mb-2 block">
                        Language
                    </Label>
                    <Select value={props.language} onValueChange={props.setLanguage}>
                        <SelectTrigger className="w-full bg-neutral-800 border-neutral-700 text-white">
                            <SelectValue placeholder="Language" />
                        </SelectTrigger>
                        <SelectContent className="bg-neutral-800 border-neutral-700">
                            {availableLanguages.map((lang, i) => (
                                <SelectItem
                                    key={i}
                                    value={lang}
                                    className="text-white hover:bg-neutral-700"
                                >
                                    {lang}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>

                {/* Theme */}
                <div>
                    <Label className="text-sm font-medium text-neutral-300 mb-2 block">
                        Theme
                    </Label>
                    <Select value={props.theme} onValueChange={props.setTheme}>
                        <SelectTrigger className="w-full bg-neutral-800 border-neutral-700 text-white">
                            <SelectValue placeholder="Theme" />
                        </SelectTrigger>
                        <SelectContent className="bg-neutral-800 border-neutral-700">
                            {availableThemes.map((t) => (
                                <SelectItem
                                    key={t}
                                    value={t}
                                    className="text-white hover:bg-neutral-700"
                                >
                                    {t}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>

                {/* Gradient Colors */}
                <div>
                    <Label className="text-sm font-medium text-neutral-300 mb-2 block">
                        Gradient From
                    </Label>
                    <Input
                        type="color"
                        value={props.boxStyle.fromColor}
                        onChange={(e) =>
                            props.setBoxStyle({
                                ...props.boxStyle,
                                fromColor: e.target.value,
                            })
                        }
                        className="w-full h-10 bg-neutral-800 border-neutral-700"
                    />
                </div>

                <div>
                    <Label className="text-sm font-medium text-neutral-300 mb-2 block">
                        Gradient To
                    </Label>
                    <Input
                        type="color"
                        value={props.boxStyle.toColor}
                        onChange={(e) =>
                            props.setBoxStyle({
                                ...props.boxStyle,
                                toColor: e.target.value,
                            })
                        }
                        className="w-full h-10 bg-neutral-800 border-neutral-700"
                    />
                </div>

                {/* Sliders */}
                <div>
                    <Label className="text-sm font-medium text-neutral-300 mb-2 block">
                        Width ({props.boxStyle.width}px)
                    </Label>
                    <Slider
                        value={[props.boxStyle.width]}
                        min={400}
                        max={1200}
                        step={10}
                        onValueChange={(val) =>
                            props.setBoxStyle({ ...props.boxStyle, width: val[0] })
                        }
                        className="w-full"
                    />
                </div>

                <div>
                    <Label className="text-sm font-medium text-neutral-300 mb-2 block">
                        Height ({props.boxStyle.height}px)
                    </Label>
                    <Slider
                        value={[props.boxStyle.height]}
                        min={200}
                        max={800}
                        step={10}
                        onValueChange={(val) =>
                            props.setBoxStyle({ ...props.boxStyle, height: val[0] })
                        }
                        className="w-full"
                    />
                </div>

                <div>
                    <Label className="text-sm font-medium text-neutral-300 mb-2 block">
                        Border Radius ({props.boxStyle.borderRadius}px)
                    </Label>
                    <Slider
                        value={[props.boxStyle.borderRadius]}
                        min={0}
                        max={64}
                        step={2}
                        onValueChange={(val) =>
                            props.setBoxStyle({ ...props.boxStyle, borderRadius: val[0] })
                        }
                        className="w-full"
                    />
                </div>

                {/* Position Sliders */}
                <div>
                    <Label className="text-sm font-medium text-neutral-300 mb-2 block">
                        X Position ({props.boxStyle.x || 0}px)
                    </Label>
                    <Slider
                        value={[props.boxStyle.x || 0]}
                        min={-200}
                        max={800}
                        step={5}
                        onValueChange={(val) =>
                            props.setBoxStyle({ ...props.boxStyle, x: val[0] })
                        }
                        className="w-full"
                    />
                </div>

                <div>
                    <Label className="text-sm font-medium text-neutral-300 mb-2 block">
                        Y Position ({props.boxStyle.y || 0}px)
                    </Label>
                    <Slider
                        value={[props.boxStyle.y || 0]}
                        min={-200}
                        max={600}
                        step={5}
                        onValueChange={(val) =>
                            props.setBoxStyle({ ...props.boxStyle, y: val[0] })
                        }
                        className="w-full"
                    />
                </div>

                {/* Rotation */}
                <div>
                    <Label className="text-sm font-medium text-neutral-300 mb-2 block">
                        Rotation ({props.boxStyle.rotation || 0}°)
                    </Label>
                    <Slider
                        value={[props.boxStyle.rotation || 0]}
                        min={-180}
                        max={180}
                        step={1}
                        onValueChange={(val) =>
                            props.setBoxStyle({ ...props.boxStyle, rotation: val[0] })
                        }
                        className="w-full"
                    />
                    <div className="flex justify-center mt-3">
                        <button
                            onClick={() =>
                                props.setBoxStyle({ ...props.boxStyle, rotation: 0 })
                            }
                            className="text-xs text-neutral-400 hover:text-white px-3 py-1 rounded bg-neutral-800 hover:bg-neutral-700"
                        >
                            Reset
                        </button>
                    </div>
                </div>

                {/* Reset All Button */}
                <div className="pt-6 border-t border-neutral-800">
                    <button
                        onClick={() =>
                            props.setBoxStyle({
                                ...props.boxStyle,
                                x: 100,
                                y: 100,
                                rotation: 0,
                                width: 816,
                                height: 565,
                                borderRadius: 24,
                            })
                        }
                        className="w-full text-sm text-neutral-400 hover:text-white px-4 py-2 rounded bg-neutral-800 hover:bg-neutral-700 transition-colors"
                    >
                        Reset Position & Size
                    </button>
                </div>
            </div>
        </aside>
    )
}

export default WrapperSidebar