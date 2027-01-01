import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Card from '@/components/ui/Card'
import Badge from '@/components/ui/Badge'

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
      <Header />

      <main className="flex-1 container mx-auto px-6 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <Badge variant="info" className="mb-4">Legal</Badge>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Termos de Uso</h1>
            <p className="text-gray-400">Última atualização: Janeiro de 2026</p>
          </div>

          <Card className="p-8 md:p-12 prose prose-invert max-w-none">
            <div className="space-y-8 text-gray-300">
              <section>
                <h2 className="text-2xl font-bold text-white mb-4">1. Aceitação dos Termos</h2>
                <p>
                  Ao acessar e usar a plataforma ForFeit, você concorda em cumprir e estar vinculado a estes Termos de Uso. 
                  Se você não concordar com qualquer parte destes termos, não poderá acessar ou usar nossos serviços.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">2. Elegibilidade</h2>
                <p>Para usar a ForFeit, você deve:</p>
                <ul className="list-disc pl-6 space-y-2 mt-2">
                  <li>Ter pelo menos 18 anos de idade</li>
                  <li>Ser residente no Brasil</li>
                  <li>Possuir documento de identificação válido (RG ou CNH)</li>
                  <li>Possuir CPF válido e regular</li>
                  <li>Ter capacidade legal para aceitar estes termos</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">3. Conta do Usuário</h2>
                <p>
                  Você é responsável por manter a confidencialidade de sua conta e senha. 
                  Qualquer atividade que ocorra em sua conta é de sua responsabilidade. 
                  Notifique-nos imediatamente sobre qualquer uso não autorizado.
                </p>
                <p className="mt-4">
                  É proibido criar múltiplas contas. A descoberta de contas duplicadas resultará 
                  no banimento permanente e confisco de saldo.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">4. Apostas e Jogos</h2>
                <p>A ForFeit oferece apostas em jogos de habilidade. Ao participar, você reconhece que:</p>
                <ul className="list-disc pl-6 space-y-2 mt-2">
                  <li>Os resultados dependem de sua habilidade e performance no jogo</li>
                  <li>Os valores apostados podem ser perdidos</li>
                  <li>Não há garantia de ganhos</li>
                  <li>Apostas são finais e não podem ser canceladas após confirmação</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">5. Depósitos e Saques</h2>
                <p>
                  Depósitos são processados instantaneamente via PIX. Saques são processados em até 24 horas, 
                  porém geralmente ocorrem em minutos. O valor mínimo para saque é de R$ 20,00.
                </p>
                <p className="mt-4">
                  Reservamo-nos o direito de solicitar documentação adicional para verificação de identidade 
                  antes de processar saques.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">6. Conduta Proibida</h2>
                <p>É estritamente proibido:</p>
                <ul className="list-disc pl-6 space-y-2 mt-2">
                  <li>Usar cheats, hacks ou qualquer software de terceiros para obter vantagem</li>
                  <li>Manipular resultados de partidas (match fixing)</li>
                  <li>Compartilhar contas com terceiros</li>
                  <li>Usar a plataforma para lavagem de dinheiro</li>
                  <li>Assediar outros usuários ou funcionários</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">7. Propriedade Intelectual</h2>
                <p>
                  Todo o conteúdo da plataforma, incluindo mas não limitado a logos, textos, gráficos e software, 
                  é propriedade da ForFeit ou de seus licenciadores e está protegido por leis de direitos autorais.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">8. Limitação de Responsabilidade</h2>
                <p>
                  A ForFeit não será responsável por perdas ou danos indiretos, incidentais ou consequenciais 
                  decorrentes do uso ou incapacidade de usar nossos serviços.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">9. Modificações</h2>
                <p>
                  Reservamo-nos o direito de modificar estes termos a qualquer momento. 
                  Mudanças significativas serão comunicadas por email ou notificação na plataforma.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">10. Contato</h2>
                <p>
                  Para dúvidas sobre estes termos, entre em contato pelo email: 
                  <a href="mailto:legal@forfeit.gg" className="text-sky-400 hover:text-sky-300 ml-1">legal@forfeit.gg</a>
                </p>
              </section>
            </div>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  )
}
