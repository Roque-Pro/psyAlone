import { Link } from 'react-router-dom'
import { Navbar } from '@/components'
import { Sparkles, ArrowRight, Check, Heart, Brain, Lightbulb } from 'lucide-react'
import draGlendaImg from '@/img/Dra Glenda Marquez.jpg'

export function HomePage() {
  return (
    <div className="min-h-screen bg-rose-50">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-32 pb-24 px-4">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-brand-500 rounded-full blur-3xl opacity-10" />
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent-500 rounded-full blur-3xl opacity-10" />
          <div className="absolute top-1/3 left-1/4 w-60 h-60 bg-brand-400 rounded-full blur-3xl opacity-5" />
        </div>

        <div className="relative max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            {/* Left Side */}
            <div className="space-y-8 animate-fade-in">
              <div className="badge">
                <Sparkles className="w-4 h-4" />
                <span>Transformação Emocional Começa Aqui</span>
              </div>

              <div>
                <h1 className="section-title text-gray-900">
                  Seu Espaço de <span className="bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent">Cura e Transformação</span>
                </h1>
              </div>

              <p className="text-lg text-gray-600 leading-relaxed font-light max-w-lg">
                Um espaço seguro e acolhedor para explorar suas emoções, encontrar equilíbrio e alcançar seu melhor potencial através de psicoterapia compassiva e personalizada.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 pt-6">
                <Link 
                  to="/avaliacao" 
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-rose-600 to-pink-600 text-white font-semibold rounded-xl hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                >
                  Avaliação Gratuita
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <a 
                  href="#sobre" 
                  className="inline-flex items-center justify-center px-8 py-4 border-2 border-rose-600 text-rose-600 font-semibold rounded-xl hover:border-rose-700 hover:text-rose-700 transition-all duration-300"
                >
                  Saiba Mais
                </a>
              </div>

              <div className="grid grid-cols-3 gap-8 pt-12 border-t border-brand-100">
                <div className="space-y-2">
                  <div className="text-4xl font-display font-bold gradient-text">500+</div>
                  <p className="text-sm text-gray-600">Vidas Transformadas</p>
                </div>
                <div className="space-y-2">
                  <div className="text-4xl font-display font-bold gradient-text">10+</div>
                  <p className="text-sm text-gray-600">Anos de Expertise</p>
                </div>
                <div className="space-y-2">
                  <div className="text-4xl font-display font-bold gradient-text">98%</div>
                  <p className="text-sm text-gray-600">Taxa de Satisfação</p>
                </div>
              </div>
            </div>

            {/* Right Side - Photo */}
            <div className="hidden md:flex justify-center animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <div className="relative w-full max-w-sm">
                <div className="absolute inset-0 bg-gradient-brand rounded-3xl blur-2xl opacity-20" />
                <div className="relative rounded-3xl h-[40rem] shadow-xl overflow-hidden">
                  <img 
                    src={draGlendaImg} 
                    alt="Dra Glenda Marquez" 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="sobre" className="relative py-32 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="badge">
                <Sparkles className="w-4 h-4" />
                <span>Sobre Mim</span>
              </div>

              <h2 className="text-4xl md:text-5xl font-display font-bold bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent">
                Psicóloga Dedicada ao Seu Bem-Estar
              </h2>

              <p className="text-lg text-gray-600 leading-relaxed font-light">
                Com mais de 10 anos de experiência em psicoterapia clínica, meu objetivo é criar um espaço seguro e acolhedor onde você possa explorar seus sentimentos, superar desafios e alcançar seu melhor potencial emocional.
              </p>

              <div className="space-y-4">
                {[
                  'Especialista em ansiedade, depressão e relacionamentos',
                  'Abordagem integrativa e personalizada',
                  'Atendimento online e presencial',
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="w-6 h-6 rounded-full bg-rose-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-4 h-4 text-rose-600" />
                    </div>
                    <span className="text-gray-700 font-light">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative hidden md:block">
             <div className="absolute inset-0 bg-gradient-to-br from-rose-600 to-pink-600 rounded-2xl blur-2xl opacity-20" />
             <div className="relative bg-gradient-to-br from-rose-500 to-pink-500 rounded-2xl h-96 flex items-center justify-center shadow-xl">
               <div className="text-center">
                 <Heart className="w-24 h-24 text-white mx-auto mb-4" fill="white" />
                 <p className="text-white font-serif text-2xl font-bold">Transformação Começa com um Passo</p>
               </div>
             </div>
           </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="relative py-32 px-4 bg-rose-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent mb-4">Como Posso Ajudar</h2>
            <p className="text-lg text-gray-600 font-light max-w-2xl mx-auto">Serviços especializados para sua jornada emocional</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                Icon: Brain,
                title: 'Ansiedade',
                desc: 'Técnicas comprovadas para lidar com ansiedade e ataques de pânico'
              },
              {
                Icon: Heart,
                title: 'Depressão',
                desc: 'Suporte compassivo para superar depressão e recuperar a esperança'
              },
              {
                Icon: Lightbulb,
                title: 'Relacionamentos',
                desc: 'Melhore sua comunicação e construa relacionamentos mais saudáveis'
              },
            ].map((service, i) => (
              <div key={i} className="group relative h-full">
                <div className="absolute inset-0 bg-gradient-to-br from-rose-600 to-pink-600 rounded-3xl blur-xl opacity-0 group-hover:opacity-15 transition-opacity duration-300" />
                <div className="relative bg-white border border-rose-200 rounded-3xl p-8 hover:shadow-xl transition-all duration-300 h-full flex flex-col">
                  <div className="w-16 h-16 mb-6 bg-gradient-to-br from-rose-600 to-pink-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 text-white">
                    <service.Icon className="w-8 h-8" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-2xl font-display font-bold bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent mb-3">{service.title}</h3>
                  <p className="text-gray-600 font-light flex-1">{service.desc}</p>
                  <div className="mt-6 pt-6 border-t border-rose-100">
                    <a href="#" className="text-rose-600 font-semibold text-sm hover:text-rose-700">Saiba mais →</a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-32 px-4 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-40 right-0 w-80 h-80 bg-brand-500 rounded-full blur-3xl opacity-10" />
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent-500 rounded-full blur-3xl opacity-10" />
        </div>
        <div className="relative max-w-4xl mx-auto text-center">
          <div className="bg-white/50 backdrop-blur-md rounded-3xl p-12 md:p-16 border border-white/30 shadow-xl">
            <h2 className="text-4xl md:text-5xl font-display font-bold bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent mb-6">
              Pronto para Começar Sua Jornada?
            </h2>
            <p className="text-lg text-gray-600 font-light mb-10 max-w-2xl mx-auto">
              Agende sua avaliação inicial gratuita e descubra como posso ajudá-lo a transformar sua vida.
            </p>
            <Link 
              to="/avaliacao"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 text-lg bg-gradient-to-r from-rose-600 to-pink-600 text-white font-semibold rounded-xl hover:shadow-2xl transition-all duration-300"
            >
              Agendar Avaliação Gratuita
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12 px-4 border-t border-gray-800">
        <div className="max-w-7xl mx-auto text-center">
          <p className="font-light">© 2024 Dra Glenda Marquez. Todos os direitos reservados.</p>
          <p className="text-sm text-gray-500 mt-2 font-light">Psicóloga Clínica | Atendimento Presencial e Online</p>
        </div>
      </footer>
    </div>
  )
}
