# Portal CAPEX Sergipe v1.2 - Protótipo visual

Mantém o dashboard v1.0, com tela de entrada demonstrativa e **página administrativa independente** (`admin.html`). O botão Administração no portal abre essa página.

## Testar
Abra `index.html` e clique em Visualizar portal demonstrativo. Clique em Administração para abrir `admin.html`.

## Atenção
**Não existe autenticação real nesta versão.** Qualquer pessoa com acesso aos arquivos pode abrir `admin.html` diretamente. Nenhuma senha é validada, alterada ou armazenada. Os campos são apenas ilustrativos e devem ser testados sem credenciais reais. Não publique informações internas ou confidenciais.

## Produção
Para que somente Lucas possa alterar a senha, é necessário autenticação administrativa individual no servidor, autorização para a operação, sessão segura e proteção dos dados e arquivos. A senha compartilhada dos visitantes deve ser validada no servidor e armazenada como hash seguro. Implantar somente em infraestrutura autorizada pela TI da Iguá.
