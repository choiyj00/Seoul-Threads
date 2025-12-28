export function ValuesSection() {
  const values = [
    {
      number: "01",
      title: "지속 가능성",
      description: "환경을 생각하는 소재 선택과 생산 과정을 통해 지속 가능한 패션을 실현합니다.",
    },
    {
      number: "02",
      title: "장인 정신",
      description: "수십 년의 경험을 가진 장인들이 하나하나 정성을 담아 제작합니다.",
    },
    {
      number: "03",
      title: "시대를 초월한 디자인",
      description: "일시적인 트렌드가 아닌, 오래도록 사랑받을 수 있는 클래식한 디자인을 추구합니다.",
    },
    {
      number: "04",
      title: "고객 만족",
      description: "최상의 서비스와 품질로 고객의 기대를 뛰어넘는 경험을 제공합니다.",
    },
  ]

  return (
    <section id="values" className="py-20 lg:py-32 bg-secondary">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-3xl mb-16 lg:mb-24">
          <div className="inline-block text-xs tracking-[0.2em] text-muted-foreground uppercase mb-4">Our Values</div>
          <h2 className="font-serif font-light text-4xl md:text-5xl lg:text-6xl leading-tight text-balance">
            우리가 지키는 약속
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {values.map((value, index) => (
            <div key={index} className="border-t border-border pt-8 group hover:border-foreground transition-colors">
              <div className="text-sm text-muted-foreground mb-4 font-mono">{value.number}</div>
              <h3 className="font-serif text-2xl lg:text-3xl mb-4">{value.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
