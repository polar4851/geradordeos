# Gerador de OS — versão Windows (cópia isolada)

Cópia independente do frontend original, preparada para iniciar a migração para aplicativo Windows com Electron.

- O site original permanece na raiz e não é alterado por esta pasta.
- Esta cópia não recebe alterações futuras do site automaticamente.
- Esta etapa empacota a interface em uma janela desktop; ainda não há servidor central, PostgreSQL ou sincronização em rede.
- Os dados ainda ficam no armazenamento local (IndexedDB) até a implementação da API central.

## No Windows
1. Instale Node.js LTS.
2. Abra o terminal nesta pasta e execute `npm install`.
3. Desenvolvimento: `npm run desktop:dev`.
4. Instalador: `npm run dist:win` (saída em `release/`).

A próxima etapa será implementar API, banco PostgreSQL e armazenamento central de anexos. Os clientes acessarão os dados pela API, não por edição direta de arquivos em pasta compartilhada.
