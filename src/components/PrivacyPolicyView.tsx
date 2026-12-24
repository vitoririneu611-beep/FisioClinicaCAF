import { ArrowLeft, ShieldCheck } from 'lucide-react';
import { CLINIC_CONFIG } from '../config/clinic';

interface PrivacyPolicyViewProps {
  onBack: () => void;
}

export function PrivacyPolicyView({ onBack }: PrivacyPolicyViewProps) {
  return (
    <main className="pt-24 lg:pt-[108px] pb-20 sm:pb-24 bg-white min-h-[80vh]">
      <div className="max-w-3xl mx-auto px-4 sm:px-8">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#0E7490] hover:text-[#0B1F3A] transition-colors mb-8 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E7490] rounded-md py-1"
        >
          <ArrowLeft className="w-4 h-4" strokeWidth={1.9} />
          <span>Voltar para a página inicial</span>
        </button>

        <div className="flex items-center gap-3 text-[#0E7490] mb-4">
          <ShieldCheck className="w-5 h-5" strokeWidth={1.8} aria-hidden="true" />
          <span className="text-[13px] font-semibold">Transparência e LGPD</span>
        </div>

        <h1 className="font-display font-bold text-[#0B1F3A] text-[clamp(2rem,3.5vw,2.75rem)] leading-[1.14] tracking-[-0.02em]">
          Política de Privacidade
        </h1>

        <p className="mt-4 text-[14px] text-[#627D98]">
          Fisioclinica · Cafelândia – PR · Atualizada para boas práticas da Lei Geral de Proteção
          de Dados (Lei nº 13.709/2018).
        </p>

        <div className="mt-10 space-y-8 text-[15.5px] leading-[1.75] text-[#334E68] border-t border-[#EBF3F7] pt-8">
          <section>
            <h2 className="font-display text-[20px] font-semibold text-[#0B1F3A] mb-3">
              1. Objetivo desta página
            </h2>
            <p>
              Este site tem caráter exclusivamente institucional e informativo, destinado a
              apresentar a Fisioclinica, sua localização no Centro de Cafelândia (PR) e os canais
              de contato para informações sobre avaliações fisioterapêuticas.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[20px] font-semibold text-[#0B1F3A] mb-3">
              2. Coleta mínima e proteção de dados de saúde
            </h2>
            <p>
              Seguindo os princípios de finalidade, necessidade e segurança da LGPD, este site:
            </p>
            <ul className="mt-3 space-y-2 list-disc pl-5">
              <li>Não solicita diagnósticos, sintomas, prontuários ou exames médicos.</li>
              <li>Não possui formulários públicos para envio de dados clínicos sensíveis.</li>
              <li>Não armazena informações pessoais de pacientes em bancos de dados do site.</li>
              <li>
                Não solicita nem coleta dados cadastrais para que você navegue por todas as
                informações institucionais.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-[20px] font-semibold text-[#0B1F3A] mb-3">
              3. Contato por WhatsApp e telefone
            </h2>
            <p>
              Quando você opta por clicar em um botão de agendamento pelo WhatsApp ou ligação, o
              contato ocorre diretamente por meio do aplicativo ou operadora de sua escolha.
              Recomendamos compartilhar apenas informações básicas de identificação e preferência
              de horário no primeiro contato, deixando detalhes clínicos para o atendimento
              presencial com o profissional.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[20px] font-semibold text-[#0B1F3A] mb-3">
              4. Serviços de terceiros incorporados
            </h2>
            <p>
              A seção de localização utiliza o mapa incorporado do Google Maps e links externos
              para consulta de rotas e avaliações. Ao interagir com esses recursos, o uso de dados
              técnicos de navegação segue as políticas de privacidade do próprio Google.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[20px] font-semibold text-[#0B1F3A] mb-3">
              5. Imagens ilustrativas e direito de imagem
            </h2>
            <p>
              As fotografias presentes neste site têm caráter ilustrativo e não retratam
              pacientes reais da Fisioclinica sem autorização. Qualquer inclusão futura de fotos
              institucionais ou depoimentos depende de autorização expressa dos envolvidos.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[20px] font-semibold text-[#0B1F3A] mb-3">
              6. Direitos do titular e canal de dúvidas
            </h2>
            <p>
              Para solicitações ou dúvidas relacionadas ao tratamento de dados pessoais em
              atendimentos presenciais ou pelos canais oficiais, procure a{' '}
              <strong className="font-semibold text-[#0B1F3A]">
                {CLINIC_CONFIG.privacyContactLabel}
              </strong>{' '}
              no endereço {CLINIC_CONFIG.address.fullFormatted}.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
