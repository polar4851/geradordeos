# Gerador de OS — aplicativo Windows

Versão desktop isolada em `Windows/`. O site original, na raiz do repositório, não é alterado por esta versão.

## Como funciona

- Na primeira abertura, o aplicativo pede para escolher ou criar um arquivo `ordens-producao.json`.
- Esse arquivo pode ficar em uma pasta compartilhada da rede Windows (por exemplo, uma pasta acessível por caminho UNC ou unidade de rede).
- O aplicativo lê as ordens desse JSON e grava nele automaticamente após as alterações.
- O caminho escolhido fica salvo no próprio computador. Nas próximas aberturas, o arquivo é carregado automaticamente.
- A troca do arquivo é feita pelo botão **Escolher arquivo da rede**, na tela de produção.
- Importar backup substitui o conteúdo atual do arquivo selecionado. Exportar backup gera uma cópia JSON.

## Gerar o instalador

Requisitos: Windows 10/11 e Node.js LTS instalado.

1. Extraia/clone o repositório.
2. Abra a pasta `Windows`.
3. Execute `gerar-instalador.bat` ou rode manualmente:
   ```bat
   npm install
   npm run dist:win
   ```
4. O instalador será gerado em `Windows/release/`.

Para testar sem instalar:
```bat
npm install
npm run desktop:dev
```

## Uso na rede — atenção

Este modo usa um único arquivo JSON compartilhado, não um banco de dados. É uma solução simples para uma operação interna com **uma pessoa/aplicativo editando por vez**.

Não abra o mesmo arquivo em dois computadores ao mesmo tempo para editar. O formato JSON não faz mesclagem de alterações: duas gravações concorrentes podem sobrescrever uma à outra. Mantenha o computador e a pasta de rede disponíveis durante o uso. Faça cópias periódicas do arquivo, inclusive fora do computador principal.

Se a pasta de rede cair durante uma gravação, o aplicativo exibirá um aviso. Reconecte a pasta e confira o arquivo antes de continuar. Não use o arquivo aberto diretamente por sincronizadores em nuvem como substituto de um compartilhamento de rede estável.

## Dados

O arquivo contém os registros completos das ordens, inclusive imagens anexadas em formato base64. Por isso pode crescer bastante. Não apague nem edite manualmente enquanto o aplicativo estiver aberto.
