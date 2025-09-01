import { useState } from "react"
import CodeBox from "./CodeBox"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select"
import * as monaco from "monaco-editor"
import { availableThemes } from "../lib/constents"

const Editor = () => {
  const [language, setLanguage] = useState('javascript')
  const [theme, setTheme] = useState('github-dark-dimmed')
  const languages = monaco.languages.getLanguages();
  return (
    <main className="overflow-x-hidden w-dvw">
        <Select
          onValueChange={(value) => {setLanguage(value)}}
          value={language}
        >
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Language" />
          </SelectTrigger>
          <SelectContent>
            {languages.map((lang) =>
              <SelectItem key={lang.id} value={lang.id}>{lang.id}</SelectItem>
            )}
          </SelectContent>
        </Select>
        <Select
          onValueChange={(value) => {setTheme(value)}}
          value={theme}
        >
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Theme" />
          </SelectTrigger>
          <SelectContent>
            {availableThemes.map((theme) =>
              <SelectItem key={theme} value={theme}>{theme}</SelectItem>
            )}
          </SelectContent>
        </Select>
        <CodeBox language={language} theme={theme}/>
    </main>
  )
}

export default Editor