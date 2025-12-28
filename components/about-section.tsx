export function AboutSection() {
  return (
    <section id="about" className="py-20 lg:py-32">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <div className="aspect-[3/4] bg-muted relative overflow-hidden">
              <img src="/brand-story.png" alt="브랜드 스토리" className="w-full h-full object-cover" />
            </div>
          </div>
          <div className="space-y-6">
            <div className="inline-block text-xs tracking-[0.2em] text-muted-foreground uppercase mb-4">About Us</div>
            <h2 className="font-serif font-light text-4xl md:text-5xl lg:text-6xl leading-tight text-balance">
              우리의 철학
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Seoul Threads는 2020년, 패션에 대한 새로운 접근을 추구하며 시작되었습니다. 우리는 단순히 옷을 만드는 것이
                아닌, 착용하는 이의 이야기를 담아내는 것을 목표로 합니다.
              </p>
              <p>
                지속 가능한 소재 선택부터 윤리적인 생산 과정까지, 모든 단계에서 책임감 있는 선택을 실천합니다. 트렌드를
                넘어 시간이 지나도 변하지 않는 가치를 추구합니다.
              </p>
              <p>
                장인의 손길이 닿은 모든 제품은 세심한 디테일과 완벽한 핏을 자랑하며, 당신의 일상에 특별함을 더합니다.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
