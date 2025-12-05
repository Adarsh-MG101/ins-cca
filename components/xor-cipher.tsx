"use client"
import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"

export default function XorCipher() {
  const [plaintext, setPlaintext] = useState("")
  const [key, setKey] = useState("")
  const [encrypted, setEncrypted] = useState("")
  const [decryptInput, setDecryptInput] = useState("")
  const [decrypted, setDecrypted] = useState("")

  // XOR encryption/decryption
  const xorProcess = (text: string, xorKey: string) => {
    if (!text || !xorKey) return ""
    const keyRepeated = xorKey.repeat(Math.ceil(text.length / xorKey.length))
    return text
      .split("")
      .map((char, i) => String.fromCharCode(char.charCodeAt(0) ^ keyRepeated.charCodeAt(i)))
      .join("")
  }

  const bytesToHex = (str: string) => {
    return str
      .split("")
      .map((c) => c.charCodeAt(0).toString(16).padStart(2, "0"))
      .join("")
  }

  const hexToBytes = (hex: string) => {
    const bytes = []
    for (let i = 0; i < hex.length; i += 2) {
      bytes.push(String.fromCharCode(Number.parseInt(hex.substr(i, 2), 16)))
    }
    return bytes.join("")
  }

  // Encryption
  const handleEncrypt = () => {
    if (!plaintext || !key) return
    const result = xorProcess(plaintext, key)
    setEncrypted(bytesToHex(result))
  }

  const handleDecrypt = () => {
    if (!decryptInput || !key) return
    try {
      const binaryData = hexToBytes(decryptInput)
      const result = xorProcess(binaryData, key)
      setDecrypted(result)
    } catch {
      setDecrypted("Invalid hex format")
    }
  }

  // Copy to clipboard
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-foreground mb-2">XOR Cipher</h1>
        <p className="text-muted-foreground">Simple bitwise encryption & decryption</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Encryption Section */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-foreground mb-4">Encrypt</h2>

          <div className="space-y-4">
            <div>
              <Label htmlFor="plaintext" className="text-sm font-medium text-foreground mb-2 block">
                Plaintext
              </Label>
              <textarea
                id="plaintext"
                value={plaintext}
                onChange={(e) => setPlaintext(e.target.value)}
                placeholder="Enter text to encrypt"
                className="w-full h-20 p-3 border border-input rounded-lg bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary resize-none"
              />
            </div>

            <div>
              <Label htmlFor="key" className="text-sm font-medium text-foreground mb-2 block">
                Secret Key
              </Label>
              <Input
                id="key"
                type="text"
                value={key}
                onChange={(e) => setKey(e.target.value)}
                placeholder="Enter encryption key"
                className="w-full"
              />
            </div>

            <Button onClick={handleEncrypt} className="w-full bg-primary hover:bg-primary/90">
              Encrypt
            </Button>

            {encrypted && (
              <div>
                <Label className="text-sm font-medium text-foreground mb-2 block">Encrypted (Hex)</Label>
                <div className="p-3 bg-secondary rounded-lg break-all text-sm font-mono text-foreground">
                  {encrypted}
                </div>
                <Button
                  onClick={() => {
                    copyToClipboard(encrypted)
                    setDecryptInput(encrypted)
                  }}
                  variant="outline"
                  size="sm"
                  className="w-full mt-2"
                >
                  Copy & Fill Decrypt
                </Button>
              </div>
            )}
          </div>
        </Card>

        {/* Decryption Section */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-foreground mb-4">Decrypt</h2>

          <div className="space-y-4">
            <div>
              <Label htmlFor="encrypted-input" className="text-sm font-medium text-foreground mb-2 block">
                Encrypted Text (Hex)
              </Label>
              <textarea
                id="encrypted-input"
                value={decryptInput}
                onChange={(e) => setDecryptInput(e.target.value)}
                placeholder="Paste encrypted hex text"
                className="w-full h-20 p-3 border border-input rounded-lg bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary resize-none"
              />
            </div>

            <div>
              <Label htmlFor="key-decrypt" className="text-sm font-medium text-foreground mb-2 block">
                Secret Key
              </Label>
              <Input
                id="key-decrypt"
                type="text"
                value={key}
                onChange={(e) => setKey(e.target.value)}
                placeholder="Enter decryption key"
                className="w-full"
              />
            </div>

            <Button onClick={handleDecrypt} className="w-full bg-primary hover:bg-primary/90">
              Decrypt
            </Button>

            {decrypted && (
              <div>
                <Label className="text-sm font-medium text-foreground mb-2 block">Decrypted Text</Label>
                <div className="p-3 bg-secondary rounded-lg break-all text-sm font-mono text-foreground">
                  {decrypted}
                </div>
                <Button onClick={() => copyToClipboard(decrypted)} variant="outline" size="sm" className="w-full mt-2">
                  Copy
                </Button>
              </div>
            )}
          </div>
        </Card>
      </div>

      {/* How it Works */}
      <Card className="mt-6 p-6 bg-muted">
        <h3 className="text-sm font-semibold text-foreground mb-3">How XOR Works</h3>
        <ul className="text-xs text-muted-foreground space-y-2">
          <li>• Each character is converted to binary and XORed with the key</li>
          <li>• XOR is symmetric: applying it twice returns the original text</li>
          <li>• The key repeats if shorter than the plaintext</li>
          <li>• Output is encoded in Hex for consistent display</li>
        </ul>
      </Card>
    </div>
  )
}
