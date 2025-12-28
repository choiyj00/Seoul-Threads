export function Footer() {
  return (
    <footer className="border-t border-border py-12 lg:py-16">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 lg:gap-12 mb-12">
          <div className="md:col-span-1">
            <div className="font-serif font-semibold text-xl mb-4">SEOUL THREADS</div>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-md">
              세련된 디자인과 최상의 품질로 당신의 스타일을 완성합니다
            </p>
          </div>

          <div>
            <h3 className="font-medium mb-4 text-sm">쇼핑</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  신상품
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  베스트
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  세일
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  컬렉션
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-medium mb-4 text-sm">고객 지원</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  배송 안내
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  교환/반품
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  매장 안내
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-medium mb-4 text-sm">채용</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="/careers" className="hover:text-foreground transition-colors">
                  채용 정보
                </a>
              </li>
              <li>
                <a href="/careers" className="hover:text-foreground transition-colors">
                  인재상
                </a>
              </li>
              <li>
                <a href="/careers" className="hover:text-foreground transition-colors">
                  복지 혜택
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>© 2025 Seoul Threads. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-foreground transition-colors">
              Instagram
            </a>
            <a href="#" className="hover:text-foreground transition-colors">
              Facebook
            </a>
            <a href="#" className="hover:text-foreground transition-colors">
              카카오톡
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
