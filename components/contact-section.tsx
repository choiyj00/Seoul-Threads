"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export function ContactSection() {
  return (
    <section id="contact" className="py-20 lg:py-32 bg-secondary">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          <div>
            <div className="inline-block text-xs tracking-[0.2em] text-muted-foreground uppercase mb-4">Contact</div>
            <h2 className="font-serif font-light text-4xl md:text-5xl lg:text-6xl leading-tight mb-8 text-balance">
              함께 만들어가는
              <br />
              특별한 경험
            </h2>
            <div className="space-y-6 text-muted-foreground">
              <p className="leading-relaxed">
                제품 문의, 매장 방문 예약, 비즈니스 제안 등
                <br />
                궁금한 사항이 있으시다면 언제든 연락주세요.
              </p>
              <div className="space-y-3 pt-4">
                <div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Email</div>
                  <a href="mailto:hello@seoulthreads.com" className="hover:text-foreground transition-colors">
                    hello@seoulthreads.com
                  </a>
                </div>
                <div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Phone</div>
                  <a href="tel:+82234567890" className="hover:text-foreground transition-colors">
                    +82 2 3456 7890
                  </a>
                </div>
                <div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Address</div>
                  <p>서울특별시 강남구 도산대로 123</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-card p-8 lg:p-12">
            <form className="space-y-6">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium">
                  이름 *
                </label>
                <Input id="name" placeholder="홍길동" required className="bg-background" />
              </div>
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium">
                  이메일 *
                </label>
                <Input id="email" type="email" placeholder="hello@example.com" required className="bg-background" />
              </div>
              <div className="space-y-2">
                <label htmlFor="phone" className="text-sm font-medium">
                  연락처
                </label>
                <Input id="phone" type="tel" placeholder="010-1234-5678" className="bg-background" />
              </div>
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium">
                  문의 내용 *
                </label>
                <Textarea
                  id="message"
                  placeholder="문의하실 내용을 입력해주세요"
                  rows={5}
                  required
                  className="bg-background resize-none"
                />
              </div>
              <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-accent" size="lg">
                문의하기
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
