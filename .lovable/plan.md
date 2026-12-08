# Contactos, termos e rodapé da Horta Boa

## O que será feito
- Acrescentar “Contactos” à navegação e colocar “Encomendas” dentro das opções de “Conta”, incluindo no telemóvel.
- Criar a página de Contactos com o formulário dirigido apenas a `geral@hortaboa.com`, telefone +258 845 630 988, as três localizações fornecidas e a página oficial do Facebook com o botão Like.
- Reproduzir nas páginas legais o conteúdo dos dois documentos anexados. Atualizar a política de privacidade para descrever as ferramentas realmente usadas no site, incluindo as métricas da Lovable e o plugin do Facebook.
- Mostrar em todas as páginas um rodapé comum com os links legais e “Horta Boa, Lda Copyright © 2026”.
- Exigir a aceitação explícita dos Termos e Condições antes de permitir finalizar uma encomenda, com link direto para os termos.

## Detalhes técnicos
- Reutilizar o envio SMTP Turbohost que já atende às notificações da loja; o destinatário do formulário fica fixo no servidor e as mensagens não serão guardadas na aplicação.
- Validar os campos do formulário no servidor, evitar que o visitante escolha o destinatário e adicionar um controlo anti-spam simples.
- Manter o fluxo de navegação TanStack existente, adicionar metadados próprios à nova página e usar os componentes de interface já adotados.
- Acrescentar um teste para a regra de aceitação dos termos e atualizar `AGENTS.md` para documentar o rodapé partilhado.

## Verificação
- Executar os testes de checkout relevantes e o novo teste de aceitação.
- Confirmar no navegador que o menu, as páginas legais, o formulário, o rodapé e o bloqueio do checkout aparecem corretamente em ecrãs grandes e pequenos.
- Verificar a compilação e os avisos atuais do projeto. O envio real para a caixa de correio depende das credenciais SMTP disponíveis no ambiente de execução.
