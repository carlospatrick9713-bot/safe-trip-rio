# Safe trip Rio de Janeiro — Lovable-ready React site

Projeto Vite + React com Google Maps (via @react-google-maps/api). Este repositório é um protótipo funcional pronto para ser enviado ao Lovable ou hospedado em qualquer serviço estático.

## O que está incluído
- Mapa integrado ao Google Maps (necessita chave API)
- Zonas de risco como polígonos
- Pontos turísticos como markers
- Sidebar com alertas e lista de POIs
- i18n (português / inglês)

## Como rodar localmente
1. Instale dependências:

```bash
npm install
```

2. Crie um arquivo `.env` na raiz contendo sua chave do Google Maps:

```
VITE_GOOGLE_MAPS_KEY= SUA_CHAVE_AQUI
```

3. Rode em desenvolvimento:

```bash
npm run dev
```

4. Abra no navegador (normalmente http://localhost:5173)

## Deploy no Lovable
1. Conecte seu repositório GitHub no Lovable.
2. Adicione a variável de ambiente `VITE_GOOGLE_MAPS_KEY` nas configurações do projeto no Lovable.
3. O Lovable fará o build automaticamente e publicará seu site.

## O que você precisa além do código
- Conta Google Cloud com **Maps JavaScript API** habilitada e uma API Key.
- Conta no Lovable (ou outro host) para deploy e configuração da variável de ambiente.
- (Opcional) Backend ou banco de dados quando quiser dados dinâmicos: Firebase, Supabase ou Node/Postgres.

---

Se quiser, eu já crio o repositório no GitHub com esse código e conecto ao Lovable (se você me fornecer as permissões), ou posso gerar um arquivo ZIP para download.
