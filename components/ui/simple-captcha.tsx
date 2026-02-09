"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { RefreshCw } from "lucide-react"

interface SimpleCaptchaProps {
  onVerify: (isValid: boolean) => void
}

export function SimpleCaptcha({ onVerify }: SimpleCaptchaProps) {
  const [captchaCode, setCaptchaCode] = useState("")
  const [userInput, setUserInput] = useState("")
  const [isVerified, setIsVerified] = useState(false)

  const generateCaptcha = () => {
    const chars = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    let code = ""
    for (let i = 0; i < 6; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length))
    }
    setCaptchaCode(code)
    setUserInput("")
    setIsVerified(false)
    onVerify(false)
  }

  useEffect(() => {
    generateCaptcha()
  }, [])

  useEffect(() => {
    if (userInput && userInput === captchaCode) {
      setIsVerified(true)
      onVerify(true)
    } else if (userInput) {
      setIsVerified(false)
      onVerify(false)
    }
  }, [userInput, captchaCode, onVerify])

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-3">
        <div className="flex h-12 flex-1 select-none items-center justify-center rounded-md bg-muted px-4 font-mono text-xl font-bold tracking-widest text-muted-foreground line-through decoration-2">
          {captchaCode}
        </div>
        <Button
          type="button"
          variant="outline"
          size="icon"
          onClick={generateCaptcha}
          aria-label="Refresh captcha"
        >
          <RefreshCw className="h-4 w-4" />
        </Button>
      </div>
      <div className="flex flex-col gap-1.5">
        <Input
          type="text"
          placeholder="Enter the code above"
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
          className={isVerified ? "border-green-500" : ""}
        />
        {isVerified && (
          <p className="text-xs text-green-600">✓ Verified</p>
        )}
        {userInput && !isVerified && userInput.length >= captchaCode.length && (
          <p className="text-xs text-destructive">Incorrect code. Please try again.</p>
        )}
      </div>
    </div>
  )
}
