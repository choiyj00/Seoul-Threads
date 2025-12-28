"use client"

import { Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <a href="/" className="font-serif font-semibold text-xl lg:text-2xl tracking-tight hover:opacity-80 transition-opacity">
            SEOUL THREADS
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#about" className="text-sm hover:text-accent transition-colors">
              브랜드 소개
            </a>
            <a href="#values" className="text-sm hover:text-accent transition-colors">
              핵심 가치
            </a>
            <a href="#collection" className="text-sm hover:text-accent transition-colors">
              컬렉션
            </a>
            <a href="#contact" className="text-sm hover:text-accent transition-colors">
              문의하기
            </a>
          </nav>

          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" className="hidden md:inline-flex">
              로그인
            </Button>
            <Button size="sm" className="hidden md:inline-flex bg-primary text-primary-foreground hover:bg-accent">
              쇼핑하기
            </Button>
            <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <nav className="md:hidden py-4 border-t border-border">
            <div className="flex flex-col gap-4">
              <a href="#about" className="text-sm hover:text-accent transition-colors">
                브랜드 소개
              </a>
              <a href="#values" className="text-sm hover:text-accent transition-colors">
                핵심 가치
              </a>
              <a href="#collection" className="text-sm hover:text-accent transition-colors">
                컬렉션
              </a>
              <a href="#contact" className="text-sm hover:text-accent transition-colors">
                문의하기
              </a>
              <div className="flex gap-2 pt-2">
                <Button variant="ghost" size="sm" className="flex-1">
                  로그인
                </Button>
                <Button size="sm" className="flex-1 bg-primary text-primary-foreground">
                  쇼핑하기
                </Button>
              </div>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
