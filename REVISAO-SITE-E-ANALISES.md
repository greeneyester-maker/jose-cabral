# REVISÃO DO SITE E DAS ANÁLISES — recrutabilidade e coerência com os livros

> **Data:** 14/12/2026 · **Revisor:** sessão OpenCode (Step 5 Preview), a pedido do autor.
> **Escopo:** site `greeneyester-maker/jose-cabral` (home, `/analises`, `/livros`), os 3 painéis
> publicados (Nutri Global Brasil, Volt Motors Brasil, Petro Via Brasil) e a coerência com a
> trilogia (L1 *Desvendando o Mundo da Análise de Dados*, L2 *A Revolução dos Dados na Era da IA*,
> L3 *O Mundo Real das Análises de Dados*).
> **Método:** leitura do código-fonte e do conteúdo publicado; conferência no ar; leitura das
> teses dos 3 livros (prefácio do L2, outline do L3, descrição canônica do L1).

---

## 1. Veredito em uma frase

O site já **vende bem o passado** (trajetória, números, painéis técnicos) mas ainda **não
vende o próximo passo** — não diz que você está no mercado, não ensina o recrutador a ler os
painéis e não conecta explicitamente os painéis à tese dos livros. São 3 ganhos de conversão
acessíveis, sem reinventar nada.

---

## 2. O que já está forte (não mexer)

| Ativo | Por que funciona |
|---|---|
| Hero "Profundidade nos dados. Clareza para decidir." | Posicionamento em 6 palavras; fala de resultado, não de ferramenta |
| Impacto em números (50h/semana, 1.500+ clientes/ano, R$ 1 bi+) | Prova concreta, não adjetivo |
| Trajetória corporativa real (SBD, Newell, Kimberly-Clark, BMS) + Portugal | Credibilidade empregadora-a-empregadora |
| 4 disciplinas explicadas (BI, Data Analytics, Int. Comercial, Int. de Vendas) | Mostra amplitude sem virar lista de ferramentas |
| Glossário com popovers (TermNote) | Didática — é a promessa do L1 aplicada ao site |
| Áudio do perfil ("Meu perfil em áudio") | Diferencial humano raro em portfólio de dados |
| 3 livros publicados com capas em alta | Autoridade — a maioria dos candidatos não tem |
| 3 painéis técnicos reais (star schema, DAX, SQL/M, simuladores, export) | Demonstração de método, não de slide |
| Aviso "dados fictícios / AI - Open Code" | Proteção reputacional (era achado A1 da auditoria dos cases) |
| 81 testes + CI verde | Sinal de engenharia séria para qualquer liderança técnica |

---

## 3. O que enfraquece a conversão com recrutadores (priorizado)

### P1 — A `/analises` não ensina a ler os painéis (ganho: conversa → entrevista)

**Situação:** a página tem 3 cards que abrem painéis densos em nova aba. O recrutador vê 6 abas,
dezenas de KPIs e não sabe o que aquilo prova sobre você. Ele fecha em 30 segundos.

**Ação:** criar a seção **"Como eu encaro um teste prático"** (5 passos — já estava no roadmap),
ancorada nos próprios painéis:

1. **Entender a pergunta de negócio antes do dado** — cada painel abre com "O que este painel
   responde" (verbatim do Nutri/Petro: "O plano comercial consensado está aderente à demanda
   real e à capacidade fabril?").
2. **Garantir a fonte** — reconciliar estoque/faturamento antes de calcular; monitor de Data
   Quality (Nutri, aba 6).
3. **Definir a métrica uma vez** — dicionário e glossário oficiais (Nutri: 8 tabelas; Petro:
   24 termos; WMAPE/Bias/OTIF com fórmula).
4. **Simular antes de recomendar** — cenários de trade-off (Volt) e simulador DRP (Nutri).
5. **Recomendar com validação e limite** — cada painel traz "O que esta análise não permite
   concluir" e ação recomendada com critério.

**Rascunho de copy (para aprovação do autor):**
> *"Quando recebo um teste prático, eu o trato como um projeto, não como um exercício.
> Estes três painéis mostram meu caminho: começar pela pergunta de negócio, reconciliar a
> fonte, definir a métrica uma vez, simular o cenário e só então recomendar — dizendo também
> o que a análise não permite concluir."*

### P1 — Nenhum sinal de disponibilidade (ganho: recrutador age)

**Situação:** em nenhum lugar o site diz se você está aberto a oportunidades, em qual formato
(remoto/híbrido/presencial) e para quê. Quem recruta precisa desse sinal para te procurar.

**Ação:** uma linha verdadeira, no hero ou no contato — **o autor deve confirmar a verdade**:
> *"Aberto a desafios em Inteligência Comercial, BI e Analytics — remoto, híbrido ou
> relocação."* (se aplicável)

### P2 — Os painéis não citam o método da sua trajetória

**Situação:** os cards descrevem o painel ("evolução da demanda…"), não **o que ele prova sobre
você**. A seção "Resultados na prática" (50h, previsão, 1.500 clientes) está solta dos painéis.

**Ação:** 1 linha de ponte em cada card (rascunhos):
- Nutri Global: *"A mesma disciplina de S&OP e reconciliamento de fontes que apliquei no
  planejamento por categoria na Stanley Black & Decker."*
- Volt Motors: *"Modelo estrela, ponte de receita e cenários de trade-off — o ofício de
  modelagem dimensional e KPI que descrevo no Livro 1."*
- Petro Via: *"Ciclo IBP completo — do consenso de demanda ao PDCAL —, a régua de governança
  que lidero desde os tempos de Newell."*

### P2 — Os livros não têm "gancho" para o recrutador

**Situação:** `/livros` é vitrine (capa + descrição + CTA). Falta o motivo para quem contraria
ler: *o livro é a prova de como eu penso*.

**Ação:** 1 frase acima dos cards:
> *"Se você quer saber como eu penso antes de olhar qualquer planilha, comece pelos livros:
> um sobre o fundamento da análise, outro sobre o que sobra do analista na era da IA e outro
> sobre o mundo real da profissão no Brasil."*
(Opcional: 1 frase-teaser de cada livro, aprovada pelo autor.)

### P3 — Performance do bundle

**Situação:** `index-*.js` = 434 kB (138 kB gzip), tudo em um chunk. **Verificado:** o código
morto (`analysis-portfolio`, `executive-analysis`, charts) já está tree-shaken — o peso é vendor
compartilhado (React, Router, Radix, Lucide, Tailwind). Lazy das rotas `/livros` e `/analises`
economizaria pouco (as páginas são leves); ganho real exigiria reduzir vendor (ex.: trocar
Lucide por imports pontuais já é o caso, ou substituir Radix). **Depriorizado** — relação
ganho/risco desfavorável.

### P3 — Open Graph por rota

**Situação:** `og:image` única (foto). `/livros` merecia a capa do L3 (a mais impactante);
`/analises` mereceria um print do painel.

**Ação:** og:image por rota em `usePageMeta` + `preparar-paginas.mjs`. Depende de imagem
aprovada pelo autor (print do painel).

---

## 4. Coerência: as análises PRECISAM refletir o que os livros transmitem

### A tese do L2 (literal do prefácio)

> *"O que não está indo embora é o trabalho de decidir: auditar um número antes de ele virar
> decisão, governar uma métrica para que signifique a mesma coisa em três países, traduzir um
> resultado em ação financeira, dizer 'não' para um gráfico bonito que mente."*

E as 4 atitudes do L2: **(1)** aprofundar o que a máquina não faz — modelagem dimensional,
SQL analítico, KPI rigoroso, qualidade de dados (a barra vertical do T); **(2)** ampliar o que
a máquina não entende — comercial, financeiro, supply chain (a barra horizontal); **(3)**
orquestrar a máquina — agentes, copilotos, automação de protótipos.

### O diagnóstico: os painéis JÁ SÃO a tese — mas o site não conta essa história

| Atitude do L2 | Onde os painéis demonstram | O que falta no site |
|---|---|---|
| Barra vertical do T (modelagem, SQL, KPI, qualidade) | Star schema de 8–14 tabelas (Nutri/Volt), SQL+M+DAX exportáveis, glossários com fórmula, monitor de Data Quality | Uma frase dizendo que isso É a barra vertical |
| Barra horizontal do T (comercial, financeiro, supply) | S&OP/IBP ponta a ponta, DRE e margem (Volt), OTIF/DRP/cobertura (Nutri/Petro) | Ligação com a trajetória (planejamento por categoria, previsão LATAM) |
| Orquestrar a máquina | Os painéis foram **construídos com AI (Open Code)** — o aviso do site já diz | Transformar o aviso em **prova da atitude 3**: "estes painéis são o 'orquestrar a máquina' na prática" |

### Ação P1 — frase-ponte na `/analises` (rascunho para aprovação)

> *"Estes painéis são a prática do que defendo em **A Revolução dos Dados na Era da IA**:
> produzir relatório a máquina faz; o que não sai da mesa é auditar o número, governar a
> métrica e traduzir o resultado em ação. Por isso cada painel traz fonte, fórmula, glossário
> e limite — e foi construído orquestrando IA, não terceirizando juízo."*

### Ação P2 — coerência com o L3 (sem inventar)

Os 4 casos dos bastidores do L3 são **relatos composites marcados** (ficção sobre experiências
reais). Os painéis são **dados fictícios**. Os dois compartilham a mesma dinâmica — a ponte
correta é "a mesma dinâmica que descrevo no capítulo X", nunca "é o caso do livro":

- Petro Via (S&OP, sell-out, consenso) ↔ *Caso 2 — O Sell-Out no Ciclo de S&OP* (L3, cap. 3)
- Volt (Sales Cockpit, DRE, carteira) ↔ *Caso 3 — A Construção do Sales Cockpit* (L3, cap. 4)
- Nutri (ruputura, DRP, exceções) ↔ *Caso 1 — O Telefone Sem Fio e o Bypass* (L3, cap. 2) e ao
  vocabulário de Data Mesh/DAMA (domínios, fonte única, contratos)

### Ação P2 — coerência com o L1

O L1 promete *"traduzir a complexidade da análise de dados em inteligência prática de negócio"*.
O site já entrega isso (glossário, didática, explicação das 4 disciplinas) — falta só **dizer**:
> *"O site segue o mesmo princípio do livro: nenhum termo sem explicação, nenhum número sem
> fonte."* (1 linha, opcional, na home ou no `/analises`)

---

## 5. Quick wins técnicos — estado em 14/12/2026

| # | Ação | Estado |
|---|---|---|
| 1 | ~~Lazy das rotas~~ | **Depriorizado** — ganho baixo (ver P3 acima) |
| 2 | og:image por rota (foto/capa/print) | Pendente — depende de arte do autor |
| 3 | `<lastmod>` no sitemap | ✅ **FEITO** (14/12/2026) |
| 4 | Livro 3 no JSON-LD (schema.org Book) | ✅ **FEITO** (14/12/2026) — `sameAs` também atualizado |
| 5 | Links externos dos 3 cards → URLs 200 | ✅ verificado 14/12 (nutri, volt, petro-via) |
| 6 | `prefers-reduced-motion` | ✅ já aplicado |

---

## 6. Plano de ação sugerido (para quando o autor acordar)

**Agora (revisor pode executar):**
1. ✅ Quick wins feitos: sitemap `<lastmod>` + Livro 3 no JSON-LD + `sameAs`.
2. Nada mais sem ordem — todo o resto é **conteúdo na voz do autor**.

**Com 15 minutos do autor (aprovar rascunhos):**
3. Frase de disponibilidade (P1) — precisa da **verdade** dele.
4. Seção "Como eu encaro um teste prático" (P1) — 5 passos com os rascunhos acima.
5. Frase-ponte L2 na `/analises` (P1) + linhas de método nos 3 cards (P2).
6. Gancho dos livros no `/livros` (P2).

**Depois (backlog):**
7. og:image por rota; seção "Anotações" com 3–5 posts (dos capítulos); painel unificado
   (Saúde + Pricing + Serviço + Trade); deletar o aparato legado dos 5 cases (decisão pendente).

---

## 7. O que o revisor NÃO mudou (e por quê)

- **Conteúdo na primeira pessoa** — é a voz e a verdade do autor; só rascunhos.
- **Cargos no passado / "mais de 10 anos"** — cânone da bio (`_CANON/BIO-CANONICA.md`).
- **Cópia dos painéis publicados** — publicados em repos próprios; alterar exige republicar
  cada repo (fluxo documentado em `SESSAO-2026-12-14.md`).
- **Os números de impacto** — informações do perfil; conferidos pelo autor em 11/12.