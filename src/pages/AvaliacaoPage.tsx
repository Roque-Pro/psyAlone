import { useState } from 'react'
import { Navbar } from '@/components'
import { Heart, CheckCircle, AlertCircle, Lock, Zap, Gift } from 'lucide-react'
import { db } from '@/lib/db'
import { useAuth } from '@/lib/AuthContext'
import { toast } from 'sonner'
import { generateAcolhimento } from '@/lib/gemini'
import type { Diagnostic } from '@/types'

export function AvaliacaoPage() {
  const { userId, loading: authLoading } = useAuth()
  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [acolhimento, setAcolhimento] = useState('')
  const [acolhimentoLoading, setAcolhimentoLoading] = useState(false)
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    area: '',
    description: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setAcolhimentoLoading(true)

    try {
      // Gera acolhimento com IA
      console.log('🤖 Gerando acolhimento com IA...')
      const acolhimentoGerado = await generateAcolhimento({
        name: formData.name,
        area: formData.area,
        description: formData.description,
      })
      setAcolhimento(acolhimentoGerado)
      console.log('✅ Acolhimento gerado:', acolhimentoGerado)

      const diagnosticData = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        area: formData.area,
        description: formData.description,
        status: 'new',
        assigned_to: userId,
        acolhimento: acolhimentoGerado,
      }

      console.log('📝 Salvando avaliação com assigned_to:', userId, diagnosticData)
      const result = await db.diagnostics.insert([diagnosticData])
      console.log('✅ Resultado:', result)

      toast.success('Avaliação enviada com sucesso!')
      setSubmitted(true)
      // Não reseta, deixa a mensagem disponível
    } catch (err: any) {
      console.error('❌ Erro ao enviar:', err)
      toast.error(`Erro ao enviar avaliação: ${err?.message || 'Erro desconhecido'}`)
    } finally {
      setLoading(false)
      setAcolhimentoLoading(false)
    }
  }

  if (authLoading) {
    return (
      <div className="min-h-screen bg-gradient-subtle">
        <Navbar />
        <div className="flex items-center justify-center min-h-[calc(100vh-80px)]">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-500" />
        </div>
      </div>
    )
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-subtle">
        <Navbar />
        <div className="max-w-3xl mx-auto px-4 py-12">
          <div className="card-solid p-12 mb-8">
            <div className="w-20 h-20 mx-auto mb-6 flex items-center justify-center bg-gradient-brand rounded-2xl">
              <CheckCircle className="w-12 h-12 text-white" />
            </div>
            <h2 className="text-3xl font-display font-bold text-gray-900 mb-4 text-center">Obrigado, {formData.name}!</h2>
            <p className="text-gray-600 mb-8 text-center text-lg">
              Seu formulário foi recebido com sucesso.
            </p>
          </div>

          {acolhimentoLoading ? (
            <div className="card-solid p-8 mb-8">
              <div className="flex items-center justify-center gap-3 mb-4">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-brand-500" />
                <p className="text-gray-600">Gerando acolhimento personalizado...</p>
              </div>
            </div>
          ) : acolhimento && (
            <div className="card-solid p-8 mb-8 bg-gradient-to-br from-brand-50 to-accent-50 border-l-4 border-brand-500">
              <div className="flex items-start gap-3 mb-4">
                <Heart className="w-6 h-6 text-brand-500 flex-shrink-0 mt-1" />
                <h3 className="text-xl font-display font-bold text-brand-900">Mensagem da Dra. Glenda</h3>
              </div>
              <div className="text-gray-700 leading-relaxed whitespace-pre-wrap font-light">
                {acolhimento}
              </div>
            </div>
          )}

          <div className="card-solid p-6 bg-gradient-to-br from-brand-50 to-brand-100/50 border-l-4 border-brand-500 mb-8">
            <h3 className="font-semibold text-gray-900 mb-3">Próximos Passos</h3>
            <ul className="space-y-2 text-gray-700 text-sm">
              <li>✓ Entraremos em contato em breve para agendar sua avaliação inicial</li>
              <li>✓ Você receberá mensagem em <strong>{formData.phone}</strong> ou <strong>{formData.email}</strong></li>
              <li>✓ Nossa equipe está pronta para acolhê-lo(a)</li>
            </ul>
          </div>

          <div className="text-center">
            <button
              onClick={() => {
                setSubmitted(false)
                setFormData({ name: '', email: '', phone: '', area: '', description: '' })
                setStep(1)
                setAcolhimento('')
              }}
              className="btn-primary"
            >
              Voltar ao Início
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-subtle flex flex-col">
      <Navbar />

      <div className="flex-1 max-w-4xl mx-auto px-4 py-3 w-full">
         {/* Header */}
         <div className="text-center mb-4">
           <div className="badge mb-1 inline-flex text-xs">
             <Heart className="w-3 h-3" />
             <span>Primeiros Passos</span>
           </div>
           <h1 className="text-2xl font-display font-bold text-gray-900 mb-1">Avaliação Inicial Gratuita</h1>
           <p className="text-xs text-gray-600 max-w-2xl mx-auto">
             Preencha o formulário para iniciar seu processo.
           </p>
         </div>

         {/* Progress */}
         <div className="mb-4">
          <div className="flex justify-between items-center relative">
            <div className="absolute top-6 left-0 right-0 h-1 bg-brand-100" />
            <div className={`absolute top-6 left-0 h-1 bg-gradient-brand transition-all duration-500`} style={{width: `${((step - 1) / 2) * 100}%`}} />
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex flex-col items-center flex-1 relative z-10">
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                    step >= s
                      ? 'bg-gradient-brand text-white shadow-glow'
                      : 'bg-brand-100 text-brand-600'
                  }`}
                >
                  {s}
                </div>
                <p className="text-xs mt-1 text-gray-600 text-center font-medium">
                  {s === 1 ? 'Dados' : s === 2 ? 'Desafios' : 'Confirmar'}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="card-solid p-4 space-y-4">
          {step === 1 && (
            <div className="space-y-4 animate-fade-in">
              <h2 className="font-display text-lg font-bold text-gray-900">Dados Pessoais</h2>
              
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Nome Completo *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="input-field py-2"
                    placeholder="Nome"
                    required
                  />
                </div>

                <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="input-field py-2"
                      placeholder="email@email.com"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Telefone / WhatsApp *</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="input-field py-2"
                      placeholder="(11) 99999-9999"
                      required
                    />
                  </div>

              <button
                type="button"
                onClick={() => setStep(2)}
                className="btn-primary w-full mt-3 py-2 text-sm"
              >
                Próximo
              </button>
              </div>
              )}

              {step === 2 && (
              <div className="space-y-4 animate-fade-in">
              <h2 className="font-display text-lg font-bold text-gray-900">Desafios</h2>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Principal Área de Interesse *</label>
                <select
                  name="area"
                  value={formData.area}
                  onChange={handleChange}
                  className="input-field py-2 text-sm"
                  required
                >
                  <option value="">Selecione...</option>
                  <option value="ansiedade">Ansiedade</option>
                  <option value="depressao">Depressão</option>
                  <option value="relacionamentos">Relacionamentos</option>
                  <option value="autoestima">Autoestima</option>
                  <option value="estresse">Estresse</option>
                  <option value="luto">Luto</option>
                  <option value="trauma">Trauma</option>
                </select>
                </div>

                <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Seus Desafios *</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  className="input-field min-h-24 resize-none text-sm"
                  placeholder="Como se sente? Há quanto tempo?"
                  required
                />
                </div>

              <div className="flex gap-3 mt-3">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="btn-secondary flex-1 py-2 text-sm"
                >
                  Voltar
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="btn-primary flex-1 py-2 text-sm"
                >
                  Próximo
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4 animate-fade-in">
              <h2 className="font-display text-lg font-bold text-gray-900">Confirmação</h2>

              <div className="bg-gradient-to-br from-brand-50 to-accent-50 p-3 rounded-lg border border-brand-200 space-y-2 text-sm">
                <div>
                  <p className="text-xs font-semibold text-gray-600">Nome</p>
                  <p className="font-semibold text-gray-900">{formData.name}</p>
                </div>
                <div className="border-t border-brand-100 pt-2">
                  <p className="text-xs font-semibold text-gray-600">Contato</p>
                  <p className="font-semibold text-gray-900">{formData.phone}</p>
                </div>
                <div className="border-t border-brand-100 pt-2">
                  <p className="text-xs font-semibold text-gray-600">Área</p>
                  <p className="font-semibold text-gray-900 capitalize">{formData.area}</p>
                </div>
              </div>

              <label className="flex items-start gap-2 cursor-pointer group">
                <input type="checkbox" required className="mt-0.5 w-4 h-4 rounded border border-brand-200 cursor-pointer" />
                <span className="text-xs text-gray-700">Confirmo os dados e autorizo contato</span>
              </label>

              <div className="flex gap-3 mt-3">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="btn-secondary flex-1 py-2 text-sm"
                >
                  Voltar
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary flex-1 py-2 text-sm disabled:opacity-50"
                >
                  {loading ? 'Enviando...' : 'Enviar'}
                </button>
              </div>
            </div>
          )}
        </form>

        </div>
        </div>
        )
}
