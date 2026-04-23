import { useState, useEffect } from 'react'
import { db } from '@/lib/db'
import { useAuth } from '@/lib/AuthContext'
import { toast } from 'sonner'
import { Search, Filter, ChevronRight, X, Phone, Mail, Calendar, Heart, AlertCircle, FileText, MessageSquare, TrendingUp, CheckCircle } from 'lucide-react'
import type { Diagnostic } from '@/types'

export function PatientsCRM() {
  const { userId } = useAuth()
  const [diagnostics, setDiagnostics] = useState<Diagnostic[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [filterStatus, setFilterStatus] = useState<string>('all')
  const [selectedDiagnostic, setSelectedDiagnostic] = useState<Diagnostic | null>(null)
  const [showModal, setShowModal] = useState(false)
  const [notes, setNotes] = useState('')
  const [status, setStatus] = useState<string>('new')

  useEffect(() => {
    loadDiagnostics()
  }, [])

  const loadDiagnostics = async () => {
    try {
      setLoading(true)
      const { data } = await db.diagnostics.select()
      setDiagnostics(data || [])
    } catch (err) {
      console.error('Erro ao carregar diagnostics:', err)
      toast.error('Erro ao carregar dados')
    } finally {
      setLoading(false)
    }
  }

  const filteredDiagnostics = diagnostics.filter((d) => {
    const matchSearch =
      d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.email?.toLowerCase().includes(search.toLowerCase()) ||
      d.phone.includes(search)
    const matchStatus = filterStatus === 'all' || d.status === filterStatus
    return matchSearch && matchStatus
  })

  const handleSelectDiagnostic = (diagnostic: Diagnostic) => {
    setSelectedDiagnostic(diagnostic)
    setNotes(diagnostic.psychologist_notes || '')
    setStatus(diagnostic.status)
    setShowModal(true)
  }

  const handleSaveNotes = async () => {
    if (!selectedDiagnostic) return
    try {
      await db.diagnostics.update(selectedDiagnostic.id, {
        psychologist_notes: notes,
        status,
        updated_at: new Date().toISOString(),
      })
      toast.success('Alterações salvas!')
      setShowModal(false)
      loadDiagnostics()
    } catch (err) {
      toast.error('Erro ao salvar')
    }
  }

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      new: 'bg-blue-100 text-blue-700',
      contacted: 'bg-purple-100 text-purple-700',
      scheduled: 'bg-orange-100 text-orange-700',
      completed: 'bg-green-100 text-green-700',
      converted: 'bg-rose-100 text-rose-700',
    }
    const labels: Record<string, string> = {
      new: 'Novo',
      contacted: 'Contatado',
      scheduled: 'Agendado',
      completed: 'Concluído',
      converted: 'Convertido',
    }
    return { color: colors[status], label: labels[status] }
  }

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-rose-500" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Instructions Card */}
      <div className="bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200 rounded-2xl p-8">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-green-500 rounded-lg flex-shrink-0">
            <AlertCircle className="w-6 h-6 text-white" />
          </div>
          <div className="space-y-4 flex-1">
            <div>
              <h3 className="text-lg font-bold text-green-900">Seu CRM de Pacientes</h3>
              <p className="text-green-800 font-medium mt-2">
                Gerenciamento completo do primeiro contato até a conversão em paciente ativo
              </p>
            </div>

            {/* How it works */}
            <div className="space-y-3">
              <p className="text-sm text-green-800 font-semibold">Como Funciona:</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="flex gap-3 bg-white/60 rounded-lg p-3">
                  <FileText className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-green-900 text-sm">Avaliações Automáticas</p>
                    <p className="text-xs text-green-700">Pacientes chegam com acolhimento da IA e dados já preenchidos</p>
                  </div>
                </div>
                <div className="flex gap-3 bg-white/60 rounded-lg p-3">
                  <MessageSquare className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-green-900 text-sm">Notas Salvas</p>
                    <p className="text-xs text-green-700">Deixe notas no próximo atendimento para lembrar contextos</p>
                  </div>
                </div>
                <div className="flex gap-3 bg-white/60 rounded-lg p-3">
                  <TrendingUp className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-green-900 text-sm">Rastreie Evolução</p>
                    <p className="text-xs text-green-700">Acompanhe cada paciente através dos status do pipeline</p>
                  </div>
                </div>
                <div className="flex gap-3 bg-white/60 rounded-lg p-3">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-green-900 text-sm">Gerenciamento Completo</p>
                    <p className="text-xs text-green-700">De "Novo" até "Convertido" em paciente ativo</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Status Explanation */}
            <div className="bg-white/60 rounded-lg p-4 border border-green-200">
              <p className="text-sm text-green-800 font-semibold mb-3">Status do Pipeline (Fases do Atendimento):</p>
              <div className="grid grid-cols-1 md:grid-cols-5 gap-2 text-xs">
                <div className="space-y-1">
                  <span className="inline-block px-2 py-1 bg-blue-100 text-blue-700 rounded font-semibold">Novo</span>
                  <p className="text-green-700">Formulário preenchido, aguarda seu contato</p>
                </div>
                <div className="space-y-1">
                  <span className="inline-block px-2 py-1 bg-purple-100 text-purple-700 rounded font-semibold">Contatado</span>
                  <p className="text-green-700">Você entrou em contato via WhatsApp/Telefone</p>
                </div>
                <div className="space-y-1">
                  <span className="inline-block px-2 py-1 bg-orange-100 text-orange-700 rounded font-semibold">Agendado</span>
                  <p className="text-green-700">Primeira sessão marcada com data confirmada</p>
                </div>
                <div className="space-y-1">
                  <span className="inline-block px-2 py-1 bg-indigo-100 text-indigo-700 rounded font-semibold">Concluído</span>
                  <p className="text-green-700">Primeira sessão realizada com sucesso</p>
                </div>
                <div className="space-y-1">
                  <span className="inline-block px-2 py-1 bg-rose-100 text-rose-700 rounded font-semibold">Convertido</span>
                  <p className="text-green-700">Paciente ativo em acompanhamento contínuo</p>
                </div>
              </div>
            </div>

            <div className="bg-white/60 rounded-lg p-3 border-l-4 border-green-500">
              <p className="text-xs text-green-800">
                <strong>💡 Dica:</strong> Clique em qualquer paciente para editar seu status, adicionar notas e registrar progresso no atendimento.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="relative overflow-hidden rounded-2xl bg-white border border-gray-200 p-6 hover:shadow-lg transition-all duration-300">
          <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-blue-400 to-blue-500 rounded-full blur-2xl opacity-10" />
          <p className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-2">Total</p>
          <p className="text-4xl font-serif font-bold text-gray-900">{diagnostics.length}</p>
          <p className="text-xs text-gray-500 mt-2 font-light">Avaliações cadastradas</p>
        </div>

        <div className="relative overflow-hidden rounded-2xl bg-white border border-gray-200 p-6 hover:shadow-lg transition-all duration-300">
          <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-amber-400 to-amber-500 rounded-full blur-2xl opacity-10" />
          <p className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-2">Novos</p>
          <p className="text-4xl font-serif font-bold text-amber-600">{diagnostics.filter((d) => d.status === 'new').length}</p>
          <p className="text-xs text-gray-500 mt-2 font-light">Aguardando contato</p>
        </div>

        <div className="relative overflow-hidden rounded-2xl bg-white border border-gray-200 p-6 hover:shadow-lg transition-all duration-300">
          <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-green-400 to-green-500 rounded-full blur-2xl opacity-10" />
          <p className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-2">Convertidos</p>
          <p className="text-4xl font-serif font-bold text-green-600">{diagnostics.filter((d) => d.status === 'converted').length}</p>
          <p className="text-xs text-gray-500 mt-2 font-light">Pacientes ativos</p>
        </div>

        <div className="relative overflow-hidden rounded-2xl bg-white border border-gray-200 p-6 hover:shadow-lg transition-all duration-300">
          <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-rose-400 to-rose-500 rounded-full blur-2xl opacity-10" />
          <p className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-2">Taxa</p>
          <p className="text-4xl font-serif font-bold text-rose-600">
            {diagnostics.length > 0
              ? Math.round((diagnostics.filter((d) => d.status === 'converted').length / diagnostics.length) * 100)
              : 0}%
          </p>
          <p className="text-xs text-gray-500 mt-2 font-light">De conversão</p>
        </div>
      </div>

      {/* Search & Filter */}
      <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-soft">
       <div className="flex flex-col md:flex-row gap-4">
         <div className="flex-1 relative">
           <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
           <input
             type="text"
             placeholder="Buscar por nome, email ou telefone..."
             value={search}
             onChange={(e) => setSearch(e.target.value)}
             className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent font-light"
           />
         </div>
         <div className="relative">
           <Filter className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
           <select
             value={filterStatus}
             onChange={(e) => setFilterStatus(e.target.value)}
             className="pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent font-light"
           >
             <option value="all">Todos</option>
             <option value="new">Novo</option>
             <option value="contacted">Contatado</option>
             <option value="scheduled">Agendado</option>
             <option value="completed">Concluído</option>
             <option value="converted">Convertido</option>
           </select>
         </div>
       </div>
      </div>

      {/* List */}
      {filteredDiagnostics.length === 0 ? (
        <div className="bg-white p-16 rounded-2xl border border-gray-200 text-center">
          <p className="text-gray-500 font-light text-lg">Nenhuma avaliação encontrada</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredDiagnostics.map((diagnostic) => (
            <div
              key={diagnostic.id}
              onClick={() => handleSelectDiagnostic(diagnostic)}
              className="bg-white p-6 rounded-2xl border border-gray-200 hover:border-rose-300 hover:shadow-medium transition-all duration-300 cursor-pointer transform hover:scale-102"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-4 mb-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-rose-500 to-pink-500 flex items-center justify-center flex-shrink-0 shadow-soft">
                      <span className="text-sm font-bold text-white">
                        {diagnostic.name.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-semibold text-gray-900 truncate text-lg">{diagnostic.name}</h3>
                      <p className="text-sm text-gray-500 capitalize font-light">{diagnostic.area}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-6 text-sm text-gray-600 mt-4">
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-rose-500" />
                      <span className="truncate font-light">{diagnostic.email || 'N/A'}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-rose-500" />
                      <span className="font-light">{diagnostic.phone}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-rose-500" />
                      <span className="font-light">{new Date(diagnostic.created_at).toLocaleDateString('pt-BR')}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4 flex-shrink-0">
                  <span className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap ${getStatusColor(diagnostic.status).color}`}>
                    {getStatusColor(diagnostic.status).label}
                  </span>
                  <ChevronRight className="w-5 h-5 text-gray-300 group-hover:text-rose-500 transition-colors" />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {showModal && selectedDiagnostic && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="sticky top-0 bg-gradient-to-r from-rose-600 to-pink-600 px-8 py-6 flex items-center justify-between rounded-t-3xl">
              <h2 className="text-2xl font-serif font-bold text-white">{selectedDiagnostic.name}</h2>
              <button onClick={() => setShowModal(false)} className="text-white/80 hover:text-white transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-8 space-y-8">
              {/* Info Grid */}
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-4 rounded-xl">
                  <p className="text-xs text-gray-600 font-semibold mb-2 uppercase tracking-wider">EMAIL</p>
                  <p className="text-gray-900 font-light break-all">{selectedDiagnostic.email || 'N/A'}</p>
                </div>
                <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-4 rounded-xl">
                  <p className="text-xs text-gray-600 font-semibold mb-2 uppercase tracking-wider">TELEFONE</p>
                  <p className="text-gray-900 font-light">{selectedDiagnostic.phone}</p>
                </div>
                <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-4 rounded-xl">
                  <p className="text-xs text-gray-600 font-semibold mb-2 uppercase tracking-wider">ÁREA</p>
                  <p className="text-gray-900 font-light capitalize">{selectedDiagnostic.area}</p>
                </div>
                <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-4 rounded-xl">
                  <p className="text-xs text-gray-600 font-semibold mb-2 uppercase tracking-wider">DATA</p>
                  <p className="text-gray-900 font-light">{new Date(selectedDiagnostic.created_at).toLocaleDateString('pt-BR')}</p>
                </div>
              </div>

              {/* Description */}
              <div>
                <p className="text-xs text-gray-600 font-semibold mb-3 uppercase tracking-wider">Desafios Relatados</p>
                <div className="bg-gradient-to-br from-rose-50 to-pink-50 p-6 rounded-xl border border-rose-200">
                  <p className="text-gray-700 font-light whitespace-pre-wrap leading-relaxed">{selectedDiagnostic.description}</p>
                </div>
              </div>

              {/* Acolhimento */}
              {selectedDiagnostic.acolhimento && (
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Heart className="w-4 h-4 text-rose-500" fill="currentColor" />
                    <p className="text-xs text-gray-600 font-semibold uppercase tracking-wider">Acolhimento (IA)</p>
                  </div>
                  <div className="bg-gradient-to-br from-purple-50 via-pink-50 to-purple-50 p-6 rounded-xl border border-purple-200">
                    <p className="text-gray-700 font-light whitespace-pre-wrap leading-relaxed">{selectedDiagnostic.acolhimento}</p>
                  </div>
                </div>
              )}

              {/* Status */}
              <div>
                <label className="text-xs text-gray-600 font-semibold mb-3 block uppercase tracking-wider">STATUS</label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent font-light"
                >
                  <option value="new">Novo</option>
                  <option value="contacted">Contatado</option>
                  <option value="scheduled">Agendado</option>
                  <option value="completed">Concluído</option>
                  <option value="converted">Convertido</option>
                </select>
              </div>

              {/* Notes */}
              <div>
                <label className="text-xs text-gray-600 font-semibold mb-3 block uppercase tracking-wider">Notas Clínicas</label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Adicione suas observações e plano de tratamento..."
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent resize-none font-light"
                  rows={6}
                />
              </div>

              {/* Actions */}
              <div className="flex gap-4 pt-6 border-t border-gray-200">
                <button
                  onClick={() => setShowModal(false)}
                  className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl hover:border-gray-400 hover:bg-gray-50 font-semibold transition-all duration-300"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleSaveNotes}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-rose-600 to-pink-600 text-white rounded-xl hover:shadow-lg font-semibold transition-all duration-300 transform hover:scale-105"
                >
                  Salvar Alterações
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
