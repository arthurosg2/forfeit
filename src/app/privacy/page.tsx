import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Card from '@/components/ui/Card'
import Badge from '@/components/ui/Badge'

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
      <Header />

      <main className="flex-1 container mx-auto px-6 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <Badge variant="info" className="mb-4">Legal</Badge>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Política de Privacidade</h1>
            <p className="text-gray-400">Última atualização: Janeiro de 2026</p>
          </div>

          <Card className="p-8 md:p-12 prose prose-invert max-w-none">
            <div className="space-y-8 text-gray-300">
              <section>
                <h2 className="text-2xl font-bold text-white mb-4">1. Introdução</h2>
                <p>
                  A ForFeit está comprometida em proteger sua privacidade. Esta política descreve como coletamos, 
                  usamos e protegemos suas informações pessoais quando você usa nossa plataforma.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">2. Informações Coletadas</h2>
                <p>Coletamos os seguintes tipos de informações:</p>
                
                <h3 className="text-xl font-semibold text-white mt-4 mb-2">2.1 Informações fornecidas por você:</h3>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Nome completo e nome de usuário</li>
                  <li>Endereço de email</li>
                  <li>CPF e data de nascimento</li>
                  <li>Número de telefone</li>
                  <li>Dados bancários para saques</li>
                </ul>

                <h3 className="text-xl font-semibold text-white mt-4 mb-2">2.2 Informações coletadas automaticamente:</h3>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Endereço IP e localização aproximada</li>
                  <li>Tipo de dispositivo e navegador</li>
                  <li>Dados de uso da plataforma</li>
                  <li>Cookies e tecnologias similares</li>
                </ul>

                <h3 className="text-xl font-semibold text-white mt-4 mb-2">2.3 Informações de terceiros:</h3>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Dados de perfil das APIs dos jogos (Riot Games, Steam)</li>
                  <li>Estatísticas de partidas e rankings</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">3. Uso das Informações</h2>
                <p>Utilizamos suas informações para:</p>
                <ul className="list-disc pl-6 space-y-2 mt-2">
                  <li>Criar e gerenciar sua conta</li>
                  <li>Processar apostas e transações financeiras</li>
                  <li>Verificar sua identidade e prevenir fraudes</li>
                  <li>Enviar comunicações importantes sobre a plataforma</li>
                  <li>Melhorar nossos serviços e experiência do usuário</li>
                  <li>Cumprir obrigações legais e regulatórias</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">4. Compartilhamento de Dados</h2>
                <p>Podemos compartilhar suas informações com:</p>
                <ul className="list-disc pl-6 space-y-2 mt-2">
                  <li>Processadores de pagamento para transações financeiras</li>
                  <li>Autoridades governamentais quando exigido por lei</li>
                  <li>Prestadores de serviços que nos auxiliam nas operações</li>
                </ul>
                <p className="mt-4">
                  <strong className="text-white">Nunca vendemos seus dados pessoais a terceiros.</strong>
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">5. Segurança dos Dados</h2>
                <p>
                  Implementamos medidas de segurança técnicas e organizacionais para proteger suas informações, incluindo:
                </p>
                <ul className="list-disc pl-6 space-y-2 mt-2">
                  <li>Criptografia SSL/TLS em todas as transmissões</li>
                  <li>Armazenamento criptografado de dados sensíveis</li>
                  <li>Autenticação de dois fatores disponível</li>
                  <li>Monitoramento contínuo de segurança</li>
                  <li>Auditorias regulares de segurança</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">6. Seus Direitos (LGPD)</h2>
                <p>Conforme a Lei Geral de Proteção de Dados (LGPD), você tem direito a:</p>
                <ul className="list-disc pl-6 space-y-2 mt-2">
                  <li>Acessar seus dados pessoais</li>
                  <li>Corrigir dados incompletos ou incorretos</li>
                  <li>Solicitar a exclusão de seus dados</li>
                  <li>Revogar consentimento a qualquer momento</li>
                  <li>Solicitar portabilidade dos dados</li>
                  <li>Ser informado sobre compartilhamento de dados</li>
                </ul>
                <p className="mt-4">
                  Para exercer esses direitos, entre em contato com nosso DPO (Encarregado de Dados) pelo email: 
                  <a href="mailto:dpo@forfeit.gg" className="text-sky-400 hover:text-sky-300 ml-1">dpo@forfeit.gg</a>
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">7. Cookies</h2>
                <p>
                  Utilizamos cookies para melhorar sua experiência na plataforma. Você pode gerenciar suas 
                  preferências de cookies através das configurações do seu navegador.
                </p>
                <p className="mt-4">Tipos de cookies utilizados:</p>
                <ul className="list-disc pl-6 space-y-2 mt-2">
                  <li><strong className="text-white">Essenciais:</strong> Necessários para funcionamento da plataforma</li>
                  <li><strong className="text-white">Funcionais:</strong> Lembram suas preferências</li>
                  <li><strong className="text-white">Analíticos:</strong> Nos ajudam a entender como você usa o site</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">8. Retenção de Dados</h2>
                <p>
                  Mantemos seus dados enquanto sua conta estiver ativa ou conforme necessário para cumprir 
                  obrigações legais. Após o encerramento da conta, mantemos dados por até 5 anos para 
                  fins regulatórios e fiscais.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">9. Menores de Idade</h2>
                <p>
                  Nossos serviços são destinados exclusivamente a maiores de 18 anos. Não coletamos 
                  intencionalmente dados de menores de idade. Se tomarmos conhecimento de que coletamos 
                  dados de um menor, excluiremos imediatamente essas informações.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">10. Alterações nesta Política</h2>
                <p>
                  Podemos atualizar esta política periodicamente. Notificaremos sobre mudanças significativas 
                  por email ou através de aviso na plataforma. O uso continuado após as alterações constitui 
                  aceitação da nova política.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">11. Contato</h2>
                <p>
                  Para questões sobre privacidade, entre em contato:
                </p>
                <ul className="list-none space-y-2 mt-4">
                  <li>📧 Email: <a href="mailto:privacidade@forfeit.gg" className="text-sky-400 hover:text-sky-300">privacidade@forfeit.gg</a></li>
                  <li>👤 DPO: <a href="mailto:dpo@forfeit.gg" className="text-sky-400 hover:text-sky-300">dpo@forfeit.gg</a></li>
                </ul>
              </section>
            </div>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  )
}
