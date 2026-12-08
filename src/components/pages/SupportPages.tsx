import { Mail, MessageCircle, Phone } from "lucide-react";
import { Page, PageTitle } from "@/components/ui-bits";

const faq: Array<[string, string]> = [
  ["Como faço uma encomenda?", "Escolha os produtos no catálogo, abra o carrinho, escolha o endereço e o método de pagamento e toque em “Finalizar encomenda”."],
  ["Quais são as formas de pagamento?", "M-Pesa, e-Mola, POS na entrega ou dinheiro. O operador confirma o pagamento quando o recebe."],
  ["Quanto custa a entrega?", "A entrega é gratuita, sem taxa adicional."],
  ["Como acompanho a minha encomenda?", "Em “Encomendas” vê cada etapa: recebida, em preparação, a caminho, quase a chegar e entregue. Também recebe notificações."],
  ["E se um produto chegar em mau estado?", "Contacte-nos no próprio dia e fazemos a substituição."],
];

export function HelpPage() {
  return <Page>
    <PageTitle back="/conta" title="Ajuda" subtitle="Respostas rápidas e contactos da Horta Boa." />
    <div className="grid gap-3 sm:grid-cols-3">
      <a href="https://wa.me/258867568468" className="flex items-center gap-3 rounded-lg border border-border bg-card p-4 hover:border-primary"><MessageCircle className="text-primary" /><span><strong className="block text-sm">WhatsApp</strong><small className="text-muted-foreground">+258 86 756 8468</small></span></a>
      <a href="tel:+258867568468" className="flex items-center gap-3 rounded-lg border border-border bg-card p-4 hover:border-primary"><Phone className="text-primary" /><span><strong className="block text-sm">Telefone</strong><small className="text-muted-foreground">+258 86 756 8468</small></span></a>
      <a href="mailto:info@hortaboa.co.mz" className="flex items-center gap-3 rounded-lg border border-border bg-card p-4 hover:border-primary"><Mail className="text-primary" /><span><strong className="block text-sm">Email</strong><small className="text-muted-foreground">info@hortaboa.co.mz</small></span></a>
    </div>
    <h2 className="mt-8 font-display text-2xl">Perguntas frequentes</h2>
    <div className="mt-3 space-y-2">{faq.map(([q, a]) => <details key={q} className="rounded-lg border border-border bg-card p-4"><summary className="cursor-pointer font-semibold">{q}</summary><p className="mt-2 text-sm leading-6 text-muted-foreground">{a}</p></details>)}</div>
  </Page>;
}

type LegalSectionData = {
  title: string;
  paragraphs?: string[];
  items?: string[];
  ordered?: boolean;
  subsections?: LegalSectionData[];
};

function LegalSectionView({ section, level = 2 }: { section: LegalSectionData; level?: 2 | 3 }) {
  const Heading = level === 2 ? "h2" : "h3";
  return <section className="border-t border-border pt-5">
    <Heading className={level === 2 ? "font-display text-xl" : "font-semibold"}>{section.title}</Heading>
    {section.paragraphs?.map((paragraph, index) => <p key={`${section.title}-${index}`} className="mt-3 text-sm leading-7 text-muted-foreground">{paragraph}</p>)}
    {section.items && (section.ordered
      ? <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-7 text-muted-foreground">{section.items.map((item, index) => <li key={`${section.title}-${index}`}>{item}</li>)}</ol>
      : <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 text-muted-foreground">{section.items.map((item, index) => <li key={`${section.title}-${index}`}>{item}</li>)}</ul>)}
    {section.subsections?.map((subsection) => <div key={subsection.title} className="mt-5"><LegalSectionView section={subsection} level={3} /></div>)}
  </section>;
}

function Legal({ title, subtitle, sections }: { title: string; subtitle: string; sections: LegalSectionData[] }) {
  return <Page>
    <PageTitle back="/conta" title={title} subtitle={subtitle} />
    <article className="space-y-5">{sections.map((section) => <LegalSectionView key={section.title} section={section} />)}</article>
  </Page>;
}

export function TermsPage() {
  return <Legal title="Termos e Condições" subtitle="Termos da loja online Horta Boa, www.hortaboa.com." sections={[
    { title: "Identificação e âmbito", paragraphs: [
      "O website www.hortaboa.com pertence à Horta Boa, Lda, matriculada em 22-10-2007 na Conservatória do Registo das Entidades Legais sob o NUEL 100 035 200, com sede no Bairro de Goane 1, Boane, Distrito de Moamba, Moçambique, e escritórios na Av. 3 de Fevereiro, Parcela 5.611, Q.43, Bedene, Matola, Moçambique, doravante designada HB (Artigo 44 da Lei n.º 3/2017, de 9 de Janeiro, das Transacções Electrónicas).",
      "O website destina-se a todos os Utilizadores que desejam adquirir produtos e serviços HB através de transacção lícita de natureza comercial, com os métodos de pagamento disponíveis anunciados.",
      "Para interagir com o website e efectuar transacções comerciais, o Utilizador deverá aceitar estes Termos e Condições. Aplicam-se apenas às transacções comerciais efectuadas online na loja www.hortaboa.com, não sendo aplicáveis às restantes transacções comerciais realizadas noutras plataformas.",
    ] },
    { title: "Política de envio e entrega", subsections: [
      { title: "Filtragem", paragraphs: ["Todos os pedidos de encomenda serão filtrados numa primeira fase, especialmente os de novos Utilizadores. Actualmente, a HB poderá não conseguir efectuar entregas nas regiões mais remotas do Grande Maputo ou em locais de difícil acesso, como os acessíveis apenas a veículos 4×4."] },
      { title: "Envio", paragraphs: [
        "O serviço de entrega é gratuito. A HB reserva-se ao direito de avaliar a viabilidade da entrega de acordo com o valor do pedido e as condições de entrega.",
        "Se a entrega não for possível, o Utilizador será contactado e informado no prazo de 24 horas.",
        "Depois da filtragem, os pedidos serão processados, enviados e entregues no prazo máximo de 48 horas nos dias úteis. Não são efectuadas entregas aos fins-de-semana e feriados.",
        "Se a entrega não puder ocorrer no prazo previsto por razões alheias ao serviço, como trânsito, chuvas ou tempestades, a HB tentará contactar o Utilizador por email ou telefone para informar ou agendar a entrega.",
      ] },
    ] },
    { title: "Endereços", paragraphs: [
      "Cabe exclusivamente ao Utilizador a responsabilidade de informar correctamente a morada. No formulário de pedido existe o campo “Informação adicional” para acrescentar coordenadas ou pontos de referência que ajudem a localizar o endereço.",
      "Erros de introdução de dados como nomes, moradas, NUIT ou qualquer outro campo devem ser corrigidos no prazo de 24 horas, conforme previsto no Artigo 37 da Lei n.º 3/2017, de 9 de Janeiro, das Transacções Electrónicas.",
    ] },
    { title: "Confirmação e acompanhamento de encomendas", paragraphs: [
      "Aquando do pedido de encomenda, o Utilizador recebe um email de confirmação de que a encomenda está em processamento. Conforme referido acima, a encomenda poderá ser cancelada se não cumprir os critérios de filtragem. Quando for entregue, o Utilizador receberá igualmente um email a informar.",
    ] },
    { title: "Política de devolução, troca ou reembolso", subsections: [
      { title: "Danos", paragraphs: ["A HB é responsável por produtos danificados ou perdidos durante o transporte pela sua frota até à morada indicada pelo Utilizador. Se receber um produto em mau estado ou danificado, deverá guardar os materiais de embalagem e mercadorias e apresentar uma reclamação através dos contactos da HB."] },
      { title: "Prazos de reclamação", paragraphs: ["O prazo para apresentar uma reclamação sobre qualquer produto é de 14 dias, conforme previsto no Artigo 45 da Lei n.º 3/2017, de 9 de Janeiro, das Transacções Electrónicas."] },
      { title: "Reembolso", paragraphs: ["Depois de recebido, o produto será analisado pelo departamento de apoio ao cliente. Após a análise, o Utilizador será informado sobre o estado e a forma de reembolso, que poderá ser crédito em loja, substituição ou transferência. No caso de produtos perecíveis, o produto será imediatamente trocado; o produto recolhido será encaminhado para o departamento de qualidade para análise. O prazo de reembolso é de 30 dias, conforme previsto no Artigo 46 da Lei n.º 3/2017, de 9 de Janeiro, das Transacções Electrónicas."] },
    ] },
    { title: "Direitos e deveres dos Utilizadores", items: [
      "O Utilizador aceita não utilizar o website para fins distintos daqueles a que se destina, nomeadamente fins ilícitos.",
      "O Utilizador obriga-se a não criar, copiar, reproduzir, modificar ou utilizar, por qualquer forma, qualquer conteúdo do website.",
      "O Utilizador não deverá enviar a terceiros nem divulgar, distribuir ou exibir publicamente qualquer conteúdo do website sem autorização prévia e expressa da HB.",
      "O Utilizador não deverá restringir ou impedir qualquer outra pessoa de utilizar o website, nem fazer-se representar como outra pessoa.",
      "O Utilizador não deverá interromper nem interferir com o website, o seu conteúdo, funcionamento ou disponibilidade, incluindo publicar ou transmitir vírus, malware ou componentes nocivos, ou participar num ataque de negação de serviço.",
      "O Utilizador não deverá publicar ou transmitir conteúdo ilegal, fraudulento, calunioso, difamatório, obsceno, pornográfico, sexualmente explícito, profano, ameaçador, insultuoso, violento, discriminatório, odioso, ofensivo, persecutório ou de outra natureza objectável, nem conteúdo que incentive uma infracção criminal, responsabilidade civil ou violação da lei.",
      "O Utilizador não deverá publicar ou transmitir informação, incluindo imagens, que invada a privacidade ou viole os direitos de terceiros, incluindo direitos de propriedade intelectual e direitos de autor.",
      "O Utilizador não deverá publicar ou transmitir informação sensível sobre si ou outra pessoa, incluindo saúde, informação financeira, orientação sexual, opiniões políticas ou crenças religiosas.",
      "O Utilizador não deverá publicar anúncios, solicitações comerciais, comunicações em cadeia, esquemas em pirâmide, oportunidades de investimento, spam ou flooding, nem dados ou software que não possam ser exportados sem autorização prévia por escrito, incluindo software com capacidade de encriptação.",
      "O Utilizador garante a veracidade, completude e actualidade das informações submetidas. Se forem falsas, incompletas ou desactualizadas, a HB poderá impossibilitar o acesso ao website ou a funcionalidades concretas e poderá exigir a comprovação dos dados disponibilizados.",
      "O Utilizador é responsável por obter acesso à rede de dados e pelo pagamento de eventuais tarifas de rede e mensagens. É também responsável pela aquisição e actualização dos equipamentos necessários. Os serviços podem estar sujeitos a falhas e atrasos inerentes à internet e às comunicações electrónicas; a HB não garante o funcionamento ininterrupto do website.",
      "O Utilizador é o único responsável pelas operações realizadas por si no website e deverá notificar imediatamente a HB se tiver conhecimento de uso não autorizado ou de uma violação de segurança.",
      "O Utilizador tem direito à gestão, alteração ou eliminação dos seus dados, nos termos da Política de Privacidade.",
    ], ordered: true },
    { title: "Responsabilidade e limitação da HB", items: [
      "A HB garante que se encontra em posição legítima e legal para fornecer o website.",
      "A relação entre a HB e o Utilizador é comercial, para além da disponibilização do website nos termos aqui apresentados.",
      "A HB não é responsável por falhas ou interrupções do website, incapacidade de acesso ou danos decorrentes de funcionamento incorrecto, falha informática, vírus, cavalos de troia, worms, logic bombs ou interferência na plataforma ou comunicação.",
      "A HB não se responsabiliza por falhas, defeitos ou atrasos no envio e recepção de comunicações quando o equipamento do Utilizador estiver desligado, sem rede ou indisponível, quando a ligação à internet não tiver velocidade suficiente ou por qualquer outra razão fora do controlo do website.",
      "O website permite acesso a serviços e conteúdos de terceiros fora do controlo da HB, como Google Maps e Meta/Facebook. A utilização desses serviços pode estar sujeita aos respectivos termos de utilização e políticas de privacidade. A HB não oferece garantias nem é responsável por esses serviços e conteúdos.",
      "A HB e os seus responsáveis não poderão ser responsabilizados, em quaisquer circunstâncias, por actos, vicissitudes ou danos relacionados com o website.",
    ], ordered: true },
    { title: "Como contactar", paragraphs: [
      "O exercício dos seus direitos pode ser realizado junto dos escritórios da HB, Lda, na Av. 3 de Fevereiro, Parcela 5.611, Q.43, Bedene, Matola, Moçambique, ou através do email geral@hortaboa.com.",
      "A HB garante que a resposta aos pedidos será prestada no prazo máximo de 30 dias, salvo se forem especialmente complexos. Sempre que se justificar, também poderá apresentar reclamações através do mesmo endereço electrónico.",
    ] },
  ]} />;
}

export function PrivacyPage() {
  return <Legal title="Política de Privacidade" subtitle="Como a Horta Boa trata e protege os dados pessoais." sections={[
    { title: "Protecção da privacidade e dos dados pessoais", paragraphs: [
      "A Horta Boa, Lda (HB), enquanto empresa com actividade de comércio por grosso e a retalho, exploração agrícola e pecuária, respeita a privacidade e a protecção dos dados pessoais dos seus candidatos, colaboradores, utilizadores dos websites e redes sociais, representantes de empresas fornecedoras e clientes, doravante designados “Utilizadores”. Os dados cedidos são tratados confidencialmente, de acordo com a legislação moçambicana, incluindo a Lei n.º 3/2017, de 9 de Janeiro, Capítulo IX, Artigos 63 a 65.",
    ] },
    { title: "Conceitos", subsections: [
      { title: "Dados pessoais", paragraphs: ["É toda e qualquer informação relativa a uma pessoa singular identificada ou identificável, directa ou indirectamente, em especial por referência a um identificador, como nome, número de identificação, dados de localização ou identificadores electrónicos."] },
      { title: "Cookies", paragraphs: ["Cookies são ficheiros com pequenas porções de informação descarregados no navegador durante a visita a um website. Podem permitir reconhecer parâmetros de configuração, estabelecer sessões e apoiar a prevenção de acessos não autorizados."] },
      { title: "Titulares dos dados", paragraphs: ["São as pessoas singulares a quem os dados dizem respeito e que têm ou tiveram uma relação com a HB, incluindo clientes, colaboradores, prestadores de serviço, fornecedores, candidatos e outros Utilizadores."] },
      { title: "Tratamento de dados pessoais", paragraphs: ["É qualquer operação realizada sobre Dados Pessoais, por meios automáticos ou não, como recolha, gravação, organização, armazenamento, alteração, consulta, utilização, divulgação, disponibilização, associação, restrição, eliminação ou destruição."] },
    ] },
    { title: "Âmbito da política", paragraphs: [
      "Esta Política de Privacidade e Protecção de Dados aplica-se aos dados pessoais recolhidos pela HB no âmbito da sua actividade, comercialização, manutenção e pós-venda de produtos e serviços, recrutamento, selecção, oportunidades de emprego, formação profissional, comunicação institucional, websites, plataformas digitais e redes sociais.",
      "Os dados podem ser utilizados por empresas do grupo HB no contexto de serviços partilhados e relatórios internos, respeitando o princípio da licitude do tratamento. Em determinadas circunstâncias, poderão ser comunicados a autoridades públicas, como ministérios, tribunais e forças de segurança, quando necessário.",
    ] },
    { title: "Dados tratados pela loja online", paragraphs: [
      "Para criar e gerir uma conta, processar encomendas e prestar apoio, a loja pode tratar nome, email, telefone, NUIT, morada, endereços guardados, produtos e histórico de encomendas, método de pagamento e dados de localização que o Utilizador escolha partilhar. A localização GPS é partilhada com a loja apenas quando o Utilizador escolhe essa opção no checkout e pode ser utilizada por operadores e administradores autorizados para preparar e efectuar a entrega.",
      "O formulário de Contactos recebe nome, email, telefone opcional, assunto e mensagem. Esses dados são encaminhados para geral@hortaboa.com por email e não são guardados numa lista de mensagens da aplicação. O conteúdo enviado passa a estar sujeito à gestão e retenção da caixa de correio que o recebe.",
    ] },
    { title: "Utilização de cookies e armazenamento no navegador", paragraphs: [
      "A sessão de acesso à conta é mantida no navegador para que o Utilizador permaneça autenticado. A hospedagem da Lovable define um cookie estritamente necessário quando o site é servido pela hospedagem Lovable. Ele garante que cada página carregada vem da mesma versão do site, não contém informação sobre o Utilizador e expira no prazo de 7 dias.",
      "A loja não apresenta actualmente um banner de consentimento. O site também carrega fontes do Google Fonts; o pedido técnico de carregamento é enviado à Google. Links para Google Maps e WhatsApp só abrem os respectivos serviços externos quando o Utilizador os selecciona.",
    ] },
    { title: "Análise de visitantes na versão hospedada pela Lovable", paragraphs: [
      "Quando o site é servido pela hospedagem da Lovable, o script de análise da Lovable regista as páginas visitadas, a origem das visitas, o país, navegador, sistema operativo, tipo de dispositivo, duração da visita, velocidade de carregamento, erros e cliques em botões e links. O script não usa cookies, não guarda dados no dispositivo do visitante, não retém endereços IP e não identifica visitantes. A Lovable recolhe esses dados por nós. A <a href=\"https://lovable.dev/privacy\" target=\"_blank\" rel=\"noreferrer\" class=\"font-semibold text-primary underline\">política de privacidade da Lovable</a> explica como os trata.",
      "Registamos cliques e outras acções para todos os visitantes, salvo quando o navegador envia um sinal Global Privacy Control (GPC). Contamos estatísticas básicas para cada visitante: páginas visitadas, tempo na página, velocidade da página e erros. Isto não usa cookies nem identifica ninguém.",
      "Os dados detalhados são conservados durante 90 dias e os resumos diários durante um ano. A análise de visitantes da hospedagem Lovable não é enviada pelo pacote instalado no servidor próprio da Horta Boa.",
    ] },
    { title: "Serviços externos e destinatários", paragraphs: [
      "A página Contactos incorpora o plugin oficial do Facebook, fornecido pela Meta. Ao carregar essa página, o navegador liga-se aos servidores da Meta, que poderá receber dados técnicos da ligação e informação sobre a interacção com o plugin, conforme a sua <a href=\"https://www.facebook.com/privacy/policy/\" target=\"_blank\" rel=\"noreferrer\" class=\"font-semibold text-primary underline\">política de privacidade</a>. A página da loja também contém um link para o perfil da Horta Boa no Facebook.",
      "Os links das lojas e os mapas de encomendas abrem o Google Maps quando seleccionados. Se o Utilizador optar por contactar a Horta Boa pelo WhatsApp, o número e a mensagem serão tratados pela Meta/WhatsApp. Cada serviço externo tem as suas próprias condições e política de privacidade.",
      "A loja utiliza o serviço de email Turbohost para encaminhar mensagens de Contactos e comunicações sobre encomendas; as notificações por SMS e códigos de confirmação são enviados através do serviço SMS Turbohost. Os prestadores recebem os dados necessários para efectuar esses envios. As mensagens de encomenda podem incluir dados do pedido e são enviadas para a equipa e, quando aplicável, para o operador atribuído.",
      "Os dados da conta, perfil, endereços, encomendas e localização partilhada ficam na base de dados usada pela loja. A equipa autorizada utiliza-os para gerir contas, preparar encomendas, efectuar entregas e prestar apoio. Não vendemos dados pessoais.",
    ] },
    { title: "Responsável e segurança da informação", paragraphs: [
      "A Horta Boa, Lda é responsável pela recolha e tratamento dos dados pessoais dos seus Utilizadores e decide quais os dados recolhidos, os meios de tratamento e as finalidades.",
      "A HB garante a confidencialidade e segurança dos dados pessoais de acordo com a legislação em vigor. Os dados são tratados de forma lícita e de boa-fé, na medida e pelo prazo necessários à relação comercial ou às finalidades para que foram recolhidos. Alguns dados poderão ser conservados por mais tempo quando houver consentimento, direitos ou deveres contratuais ou interesse legítimo, sempre pelo período estritamente necessário.",
      "Os tipos de dados podem incluir números de identificação civil ou fiscal, dados de contacto, data de nascimento, dados da carta de condução, habilitações académicas e formação profissional, dados de serviços e identificador e palavra-passe ou PIN quando a pessoa se regista num website da HB.",
    ] },
    { title: "Fundamentos do tratamento", items: [
      "Consentimento expresso, livre, informado, específico e inequívoco, incluindo para analisar e melhorar a qualidade dos serviços ou enviar comunicações institucionais relacionadas com a actividade da empresa.",
      "Execução de contrato e diligências pré-contratuais necessárias à celebração, execução e gestão de contrato com a HB.",
      "Cumprimento de obrigação legal perante autoridades judiciais, fiscais, policiais, administrativas ou outras legalmente admissíveis.",
      "Interesse legítimo da HB, quando os motivos para a utilização prevaleçam legalmente sobre os direitos e liberdades do Utilizador.",
    ], ordered: true },
    { title: "Direitos dos Utilizadores", paragraphs: ["Os Utilizadores poderão exercer junto da HB os seus direitos legais relativos aos dados pessoais:"] , subsections: [
      { title: "Acesso", paragraphs: ["Obter confirmação sobre quais dados pessoais são tratados e receber informação sobre esse tratamento."] },
      { title: "Rectificação", paragraphs: ["Solicitar a correcção de dados inexatos ou completar dados pessoais incompletos."] },
      { title: "Oposição", paragraphs: ["Opor-se ou retirar o consentimento para um tratamento a qualquer momento, salvo quando existam interesses legítimos da HB que prevaleçam ou fundamentos legais, como a defesa de um direito num processo judicial."] },
      { title: "Apagamento", paragraphs: ["Solicitar o apagamento dos dados pessoais quando não existam fundamentos válidos para a sua conservação."] },
      { title: "Limitação", paragraphs: ["Solicitar a suspensão do tratamento ou a limitação do seu âmbito a determinadas categorias de dados ou finalidades."] },
      { title: "Portabilidade", paragraphs: ["Receber os dados fornecidos num formato digital de uso corrente e leitura automática, ou solicitar a sua transmissão directa para outra entidade que passe a ser responsável pelos dados."] },
    ] },
    { title: "Como contactar", paragraphs: [
      "O exercício dos direitos pode ser realizado junto da sede da Horta Boa, Lda, no Bairro de Goane 1, Boane, Distrito de Moamba, Moçambique, nos escritórios da Av. 3 de Fevereiro, Parcela 5.611, Q.43, Bedene, Matola, Moçambique, ou através do email geral@hortaboa.com.",
      "A HB garante que a resposta aos pedidos será prestada no prazo máximo de 30 dias, salvo se forem especialmente complexos. Sempre que se justificar, poderá também apresentar reclamações junto da HB através do mesmo endereço electrónico.",
    ] },
  ]} />;
}
