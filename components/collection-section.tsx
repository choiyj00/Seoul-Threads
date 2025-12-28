export function CollectionSection() {
  const collections = [
    {
      title: "Spring/Summer 2025",
      description: "자연에서 영감을 받은 밝고 경쾌한 컬렉션",
      image: "/ss-2025.png",
    },
    {
      title: "Fall/Winter 2024",
      description: "도시적 감각과 따뜻함이 어우러진 컬렉션",
      image: "/fw-2024.png",
    },
    {
      title: "Essential Collection",
      description: "언제나 필요한 베이직 아이템",
      image: "/essential.png",
    },
  ]

  return (
    <section id="collection" className="py-20 lg:py-32">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-3xl mb-16 lg:mb-24">
          <div className="inline-block text-xs tracking-[0.2em] text-muted-foreground uppercase mb-4">Collections</div>
          <h2 className="font-serif font-light text-4xl md:text-5xl lg:text-6xl leading-tight text-balance">
            시즌 컬렉션
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {collections.map((collection, index) => (
            <div key={index} className="group cursor-pointer">
              <div className="aspect-[3/4] bg-muted overflow-hidden mb-6">
                <img
                  src={collection.image || "/placeholder.svg"}
                  alt={collection.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <h3 className="font-serif text-xl lg:text-2xl mb-2">{collection.title}</h3>
              <p className="text-muted-foreground text-sm">{collection.description}</p>
              <div className="mt-4 inline-flex items-center gap-2 text-sm group-hover:gap-4 transition-all">
                <span>자세히 보기</span>
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
