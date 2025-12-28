export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-16 lg:pt-20">
      <div className="absolute inset-0 -z-10 bg-secondary" />

      <div className="container mx-auto px-4 lg:px-8 py-20 lg:py-32">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-serif font-light text-5xl md:text-6xl lg:text-7xl xl:text-8xl leading-[1.1] mb-6 text-balance">
            세련된 디자인과
            <br />
            최상의 품질
          </h1>
          <p className="text-base md:text-lg lg:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-12">
            Seoul Threads는 현대적인 감각과 전통적인 장인정신을 결합하여
            <br className="hidden md:block" />
            당신만의 스타일을 완성합니다
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-primary text-primary-foreground hover:bg-accent transition-colors text-sm font-medium">
              컬렉션 둘러보기
            </button>
            <a
              href="#about"
              className="px-8 py-4 border border-border hover:border-foreground transition-colors text-sm font-medium text-center inline-block"
            >
              브랜드 스토리
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
