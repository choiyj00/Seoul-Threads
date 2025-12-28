import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function CareersPage() {
    return (
        <div className="min-h-screen">
            <Header />
            <main className="pt-32 pb-20">
                <div className="container mx-auto px-4 lg:px-8">
                    <div className="max-w-4xl mx-auto">
                        <h1 className="font-serif font-light text-4xl md:text-5xl lg:text-6xl mb-8">Careers</h1>
                        <p className="text-lg text-muted-foreground mb-16 leading-relaxed">
                            Seoul Threads와 함께 새로운 패션의 가치를 만들어갈 인재를 찾습니다.
                        </p>

                        <div className="space-y-12">
                            <section className="border border-border p-8 md:p-12 hover:border-foreground transition-colors">
                                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
                                    <div>
                                        <h2 className="text-2xl font-serif mb-2">Fashion MD (Merchandiser)</h2>
                                        <p className="text-sm text-muted-foreground">경력 3년 이상 | 서울 본사</p>
                                    </div>
                                    <span className="px-4 py-1 bg-primary text-primary-foreground text-xs uppercase tracking-wider font-medium">
                                        New
                                    </span>
                                </div>

                                <div className="space-y-8 text-sm md:text-base">
                                    <div>
                                        <h3 className="font-medium mb-3">주요 업무</h3>
                                        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                                            <li>시즌 상품 기획 및 라인업 구성</li>
                                            <li>시장 트렌드 분석 및 경쟁사 모니터링</li>
                                            <li>판매 데이터 분석을 통한 재고 관리 및 발주 계획 수립</li>
                                            <li>온/오프라인 프로모션 기획 및 성과 분석</li>
                                        </ul>
                                    </div>

                                    <div>
                                        <h3 className="font-medium mb-3">자격 요건</h3>
                                        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                                            <li>패션 산업에 대한 깊은 이해와 열정을 가진 분</li>
                                            <li>데이터에 기반한 의사결정 능력을 갖춘 분</li>
                                            <li>패션 브랜드 MD 경력 3년 이상이신 분</li>
                                            <li>유관 부서 및 외부 협력사와의 원활한 커뮤니케이션 능력을 갖춘 분</li>
                                        </ul>
                                    </div>

                                    <div>
                                        <h3 className="font-medium mb-3">우대 사항</h3>
                                        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                                            <li>프리미엄 패션 브랜드 경험이 있으신 분</li>
                                            <li>글로벌 패션 트렌드에 민감하고 영어 활용 능력이 우수하신 분</li>
                                            <li>자체 브랜드 런칭 및 운영 경험이 있으신 분</li>
                                        </ul>
                                    </div>
                                </div>

                                <button className="mt-10 px-8 py-4 bg-primary text-primary-foreground hover:bg-accent transition-colors text-sm font-medium w-full md:w-auto">
                                    지원하기
                                </button>
                            </section>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    )
}
