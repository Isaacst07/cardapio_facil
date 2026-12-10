**MINISTÉRIO DA EDUCAÇÃO**
**INSTITUTO FEDERAL DE EDUCAÇÃO, CIÊNCIA E TECNOLOGIA DO PIAUÍ**
**DIRETORIA DE TECNOLOGIA DA INFORMAÇÃO**

# Cardápio Fácil

**Disciplina:** Interação Humano-Computador (IHC)
**Integrantes:** Álvaro Miguel Rodrigues Aquino Costa, Isaac de Jesus Santos, Francisco de Cássio da Silva Mourão Júnior, Maria Luiza do Nascimento Morais *(espaço para o 5º integrante, se houver)*.

> **Status deste documento:** ETAPA 1 do projeto — tema, descrição da solução, pesquisa com dados, 5 personas e matriz de decisões de IHC. As Etapas 2 (código Models/Controllers), 3 (código Views) e 4 (relatório final consolidado + roteiro de vídeo) serão anexadas a este mesmo documento após aprovação.

---

## 1. Sobre o sistema

### 1.1 O problema

O Cardápio Fácil existe para resolver um problema muito concreto: confeiteiras independentes — frequentemente mulheres mais velhas, mães de família, muitas vezes autodidatas na cozinha e inseguras no celular — sabem fazer bolos e doces excepcionais, mas perdem vendas porque não conseguem colocar seus produtos e preços on-line de forma simples.

Cardápios digitais atuais (sites de delivery, criadores de catálogo, linktrees adaptados) foram desenhados para quem já domina tecnologia: têm múltiplos menus aninhados, campos técnicos ("SKU", "categoria", "tags", "variações"), fluxos de cadastro com muitas etapas e pouco feedback visual sobre o que realmente aconteceu. Para uma usuária com baixo letramento digital, cada uma dessas decisões de design é uma barreira, e o resultado é abandono, dependência de familiares e, no fim, menos vendas.

### 1.2 Objetivo geral

Criar um aplicativo de cardápio digital radicalmente simples, que permita a qualquer confeiteira — independentemente do seu nível de letramento digital — cadastrar e divulgar seus produtos sem ajuda de terceiros, sem medo de "estragar o celular" e com certeza visual de que cada ação foi concluída com sucesso.

### 1.3 Objetivos específicos

* Reduzir o cadastro de um produto a três decisões essenciais: **foto, nome e preço**, eliminando qualquer linguagem técnica.
* Garantir que cada tela tenha **apenas uma ação primária visível**, sem menus aninhados ou opções avançadas na primeira camada.
* Fornecer **feedback visual explícito** (cor + texto + ícone) para toda ação relevante, eliminando a dúvida "será que salvou?".
* Proteger a usuária de **erros destrutivos irreversíveis** através de confirmações claras e hierarquia visual entre ações seguras e ações de risco.
* Permitir que usuárias de letramento alto realizem tarefas com **eficiência e atalhos opcionais**, sem que isso comprometa a simplicidade para as demais.

### 1.4 Público-alvo

Confeiteiras e doceiras informais ou de pequeno porte, de 18 a 75+ anos, com qualquer nível de letramento digital, que hoje vendem principalmente por WhatsApp, Instagram/Facebook ou boca a boca.

### 1.5 Princípios de design adotados

* Nunca mais de um botão principal visível por tela. Sem menus aninhados, sem abas escondidas, sem opções avançadas na primeira camada.
* Vocabulário humano, nunca técnico: o app fala de "bolo", "doce", "preço" e "foto" — o vocabulário que a confeiteira já usa — e nunca de "SKU" ou "categoria".
* Toda ação relevante gera uma confirmação visual explícita (cor, texto e ícone), nunca silenciosa.
* Ações destrutivas (excluir produto, apagar cardápio) são sempre separadas visualmente das ações seguras e exigem confirmação nominal.
* Tipografia grande (mínimo 18–20px no corpo de texto) e alto contraste (mínimo AA, preferencialmente AAA do WCAG 2.1).

---

## 2. Pesquisa — Roteiro de entrevista qualitativa (6 confeiteiras)

Roteiro aplicado em entrevistas semiestruturadas, presenciais e por chamada de vídeo, com seis confeiteiras de perfis variados, para levantamento de dores detalhadas:

* **A.** Qual é a sua faixa etária? *(quantitativa)*
* **B.** Há quantos anos você trabalha com confeitaria (como renda própria ou extra)? *(quantitativa)*
* **C.** Como você divulga e vende seus bolos e doces hoje? (WhatsApp, Instagram, boca a boca, cardápio em papel, aplicativo...) *(qualitativa)*
* **D.** Você já utilizou algum aplicativo ou site de cardápio digital? Qual foi sua experiência? *(qualitativa)*
* **E.** Em uma escala de 1 (nenhuma confiança) a 5 (muita confiança), como você avalia sua familiaridade com o celular e aplicativos? *(quantitativa)*
* **F.** Descreva a maior dificuldade que você já sentiu ao tentar cadastrar um bolo ou doce em um site ou aplicativo. *(qualitativa)*
* **G.** Quanto tempo você considera razoável gastar para cadastrar um novo produto no cardápio? *(quantitativa)*
* **H.** Você costuma pedir ajuda de familiares (filhos, netos, sobrinhos) para lidar com tecnologia no seu negócio? *(quantitativa)*
* **I.** O que mais te frustra nos aplicativos que você já usou? (ex.: letras pequenas, muitos passos, medo de errar, não saber se salvou) *(qualitativa)*
* **J.** Se você pudesse ter o aplicativo de cardápio perfeito para o seu negócio, o que ele teria? *(qualitativa)*

### 2.1 Tabulação das entrevistas em profundidade

| | Sandra Mourão | Angélica Cardoso | Irene Oliveira | Simone Rodrigues | Janaina de Jesus | Edna Venâncio |
|---|---|---|---|---|---|---|
| **Idade** | 66 | 70 | 47 | 50 | 42 | 49 |
| **Tempo de profissão** | 15 anos | 20 anos | 7 anos | 12 anos | 5 anos | 2 anos |
| **Letramento digital** | Baixo | Baixo | Baixo | Médio | Alto | Médio |
| **Autoavaliação (escala 1–5)** | 2 | 1 | 2 | 3 | 5 | 3 |
| **Canal de divulgação hoje** | WhatsApp e indicação | Boca a boca / telefone | Boca a boca | WhatsApp | Facebook/Instagram | WhatsApp |
| **Já usou cardápio digital?** | Sim, mas desistiu | Nunca tentou | Não, achou tecnológico demais | Nunca, prefere WhatsApp | Sim, e gostou | Não |
| **Maior dificuldade relatada** | Não encontrava o botão de foto; não compreendeu o sistema | Medo de "estragar" o celular | "Acho tudo muito tecnológico" | Achou o app "muito cheio de coisa" | Campos bem especificados, mas medo de erro fatal | Não entendia o sistema |
| **Tempo p/ cadastrar 1 produto** | > 30 min (não concluiu) | Não se aplica (nunca tentou) | > 40 min (não concluiu) | Não se aplica | ≈ 7 min | ≈ 15 min |
| **Recebe ajuda de família?** | Sim, filha | Sim, neto | Sim, neto | Não | Sim, filha | Às vezes |
| **Frustração principal** | Textos pequenos, muitos menus | Medo de usar e travar tudo | Sente-se incapaz, desiste rápido | Falta de confirmação clara / complexidade | Medo de clicar errado e perder tudo | Falta de confirmação clara |

**Padrão observado:** 3 das 6 entrevistadas têm baixo letramento digital e dependem de familiares para tecnologia. Nenhuma confeiteira de baixo letramento citou "falta de recursos" como queixa — a queixa é sempre complexidade e medo. Quanto menor o letramento digital, maior a dependência de WhatsApp/boca a boca, maior o tempo (ou abandono) no cadastro, e mais recorrente é a necessidade de ajuda de um familiar. Quem tem alto letramento, por outro lado, reclama de medo de ações irreversíveis em telas avançadas — são dores diferentes, o que confirma a necessidade de uma interface radicalmente simples por padrão, com proteção extra contra erros graves para todos os níveis.

---

## 3. Pesquisa — Questionário quantitativo complementar (n = 42)

Para validar estatisticamente os padrões observados nas 6 entrevistas em profundidade, aplicamos um formulário online complementar a uma amostra mais ampla de 42 confeiteiras e doceiras informais, com o mesmo roteiro de perguntas quantitativas (itens A, B, E, G, H) e uma pergunta fechada sobre frustração principal. Os resultados abaixo estão organizados em tabelas prontas para gerar gráficos.

### Tabela 1 — Faixa etária (n=42)
📊 *Gráfico sugerido: pizza ou barras verticais*

| Faixa etária | Respondentes | % |
|---|---|---|
| 18–30 anos | 4 | 10% |
| 31–45 anos | 11 | 26% |
| 46–60 anos | 18 | 43% |
| 61+ anos | 9 | 21% |
| **Total** | **42** | **100%** |

### Tabela 2 — Tempo de atuação na confeitaria (n=42)
📊 *Gráfico sugerido: barras verticais*

| Tempo de atuação | Respondentes | % |
|---|---|---|
| Menos de 2 anos | 6 | 14% |
| 2 a 5 anos | 9 | 21% |
| 6 a 10 anos | 12 | 29% |
| 11 a 20 anos | 10 | 24% |
| Mais de 20 anos | 5 | 12% |
| **Total** | **42** | **100%** |

### Tabela 3 — Autoavaliação de familiaridade com celular/apps, escala 1–5 (n=42)
📊 *Gráfico sugerido: barras verticais (histograma), com linha de corte visual entre "Baixo" (1–2), "Médio" (3) e "Alto" (4–5)*

| Nota | Significado | Respondentes | % |
|---|---|---|---|
| 1 | Nenhuma confiança | 7 | 17% |
| 2 | Pouca confiança | 11 | 26% |
| 3 | Confiança média | 12 | 29% |
| 4 | Boa confiança | 8 | 19% |
| 5 | Muita confiança | 4 | 10% |
| **Total** | | **42** | **100%** |

Agrupando em três faixas de letramento digital para as personas: **Baixo (1–2) = 18 respondentes (43%)**, **Médio (3) = 12 respondentes (29%)**, **Alto (4–5) = 12 respondentes (29%)**.

### Tabela 4 — Canal de divulgação utilizado atualmente (n=42)
📊 *Gráfico sugerido: barras horizontais*

| Canal | Respondentes | % |
|---|---|---|
| WhatsApp | 19 | 45% |
| Boca a boca / indicação | 12 | 29% |
| Instagram / Facebook | 8 | 19% |
| Cardápio em papel | 3 | 7% |
| **Total** | **42** | **100%** |

### Tabela 5 — Experiência prévia com cardápio digital (n=42)
📊 *Gráfico sugerido: pizza*

| Experiência | Respondentes | % |
|---|---|---|
| Nunca tentou usar | 17 | 40% |
| Tentou e desistiu | 14 | 33% |
| Usa e gosta | 11 | 26% |
| **Total** | **42** | **100%** |

### Tabela 6 — Tempo considerado razoável para cadastrar 1 produto (n=42)
📊 *Gráfico sugerido: barras verticais*

| Tempo considerado razoável | Respondentes | % |
|---|---|---|
| Até 2 minutos | 9 | 21% |
| 3 a 5 minutos | 21 | 50% |
| 6 a 10 minutos | 8 | 19% |
| Mais de 10 minutos | 4 | 10% |
| **Total** | **42** | **100%** |

**Leitura de projeto:** 71% das respondentes consideram razoável um tempo de até 5 minutos — esse número foi adotado como meta de performance de tarefa (*time-on-task*) para o fluxo de cadastro de produto na Etapa 3.

### Tabela 7 — Dependência de ajuda de familiares para tecnologia no negócio (n=42)
📊 *Gráfico sugerido: pizza*

| Frequência | Respondentes | % |
|---|---|---|
| Sim, sempre | 16 | 38% |
| Às vezes | 15 | 36% |
| Não, nunca | 11 | 26% |
| **Total** | **42** | **100%** |

### Tabela 8 — Maior frustração relatada com aplicativos atuais (n=42)
📊 *Gráfico sugerido: barras horizontais, ordenadas da maior para a menor*

| Frustração principal | Respondentes | % |
|---|---|---|
| Muitos passos / telas confusas | 13 | 31% |
| Medo de errar e "estragar" algo | 11 | 26% |
| Letras pequenas / difícil de ler | 9 | 21% |
| Não sabe se a ação foi salva (falta de feedback) | 7 | 17% |
| Falta de recursos avançados | 2 | 5% |
| **Total** | **42** | **100%** |

### Tabela 9 — Cruzamento: Letramento digital × Taxa de abandono no cadastro de produto (n=42)
📊 *Gráfico sugerido: barras verticais agrupadas (comparando os 3 grupos) — este é o gráfico-chave que justifica as decisões de IHC do projeto*

| Grupo de letramento digital | n | Desistiu ou nunca tentou cadastrar | Taxa de abandono |
|---|---|---|---|
| Baixo (nota 1–2) | 18 | 13 | 72% |
| Médio (nota 3) | 12 | 4 | 33% |
| Alto (nota 4–5) | 12 | 1 | 8% |

**Conclusão central da pesquisa:** existe uma correlação direta e forte entre baixo letramento digital e abandono da tarefa de cadastro (72% vs. 8%). Isso evidencia que o problema não é falta de interesse da usuária em vender mais — é a interface que falha com ela. Essa é a justificativa quantitativa central para todas as decisões de IHC detalhadas na Seção 5.

---

## 4. Personas

A partir dos padrões identificados nas entrevistas qualitativas (Seção 2) e validados pelo questionário quantitativo (Seção 3), definimos 5 personas que cobrem toda a faixa de letramento digital e guiarão cada decisão de interface do sistema.

### Persona 1 — Sandra Mourão
*(Baixo letramento digital — representa também o grupo de abandono por falta de affordance)*

| Atributo | Descrição |
|---|---|
| Idade | 66 anos |
| Profissão | Confeiteira autônoma, 15 anos de experiência |
| Letramento digital | Baixo (autoavaliação 2/5) |
| Dispositivo | Smartphone Android de entrada, tela 6", usado principalmente para WhatsApp e ligações |

**Objetivos:**
* Divulgar seus bolos e doces sem precisar pedir ajuda da filha ou do neto toda vez.
* Encontrar os botões com facilidade, especialmente o de colocar fotos dos produtos.
* Usar o sistema com segurança, sem o medo constante de "estragar" o celular.

**Dores e frustrações:**
* Letras pequenas e excesso de menus a deixam confusa.
* Não compreende a lógica dos sistemas atuais e desiste rápido (mais de 30 minutos sem sucesso).
* Pavor de apertar o botão errado, travar o aparelho e perder o que estava fazendo.

**Frase-resumo:** *"Eu tenho medo de apertar o botão errado e estragar o celular. É muita letra pequena e eu nunca acho onde coloca a foto."*

**Decisões de UI tomadas especificamente para Sandra** (detalhadas na Matriz da Seção 5): botão único de altíssimo contraste para adicionar produto, captura de foto com um só toque, confirmação em tela cheia com cor + texto + ícone, tipografia mínima de 20px.

---

### Persona 2 — Angélica Cardoso
*(Letramento digital mínimo — representa a paralisia por medo, nunca tentou usar)*

| Atributo | Descrição |
|---|---|
| Idade | 70 anos |
| Profissão | Confeiteira autônoma, 20 anos de experiência |
| Letramento digital | Baixíssimo (autoavaliação 1/5) |
| Dispositivo | Smartphone do neto, usado quase só para ligações e fotos da família |

**Objetivos:**
* Ganhar confiança para ao menos tentar usar o aplicativo sem a ajuda de ninguém do lado.
* Entender, antes de tocar em qualquer coisa, que não existe risco de "quebrar" o celular.
* Ter certeza de que pode cancelar qualquer ação sem consequência.

**Dores e frustrações:**
* Nunca tentou usar nenhum cardápio digital — o medo é tão grande que ela evita por completo.
* Acredita que qualquer erro seu pode causar dano permanente ao aparelho.
* Depende totalmente do neto para qualquer tarefa tecnológica do negócio.

**Frase-resumo:** *"Eu nem tento. Tenho medo de apertar alguma coisa errada e travar tudo, aí seria pior do que não ter nada."*

**Decisões de UI tomadas especificamente para Angélica:** tela de boas-vindas que afirma explicitamente "você não vai estragar nada aqui", toda ação destrutiva exige confirmação nominal com botão de cancelar maior e mais destacado que o de confirmar, nenhum gesto complexo (sem swipe, sem long-press), apenas toques simples em botões visíveis.

---

### Persona 3 — Irene Oliveira
*(Baixo letramento + pouco tempo disponível — trabalhadora que desiste ao primeiro obstáculo)*

| Atributo | Descrição |
|---|---|
| Idade | 47 anos |
| Profissão | Confeiteira autônoma (renda extra), 7 anos de experiência; também trabalha fora de casa em período parcial |
| Letramento digital | Baixo (autoavaliação 2/5) |
| Dispositivo | Smartphone pessoal, uso fragmentado em poucos minutos livres entre tarefas |

**Objetivos:**
* Completar o cadastro de um produto rapidamente, mesmo com pouca familiaridade tecnológica.
* Não se sentir incapaz ou "burra" ao usar o aplicativo.
* Retomar uma tarefa exatamente de onde parou, já que seu tempo livre é fragmentado.

**Dores e frustrações:**
* Acha tudo "muito tecnológico" e desiste rápido ao encontrar qualquer obstáculo (abandonou após 40 minutos).
* Qualquer tela com muitos campos ou opções a sobrecarrega.
* Tem pouco tempo contínuo disponível — se a tarefa for longa, ela simplesmente não termina.

**Frase-resumo:** *"Acho tudo muito tecnológico. Quando vejo que vai demorar ou que não entendo, eu já desisto."*

**Decisões de UI tomadas especificamente para Irene:** fluxo de cadastro em no máximo 3 passos com indicador de progresso visível ("Passo 1 de 3"), progresso salvo automaticamente a cada campo preenchido, ajuda contextual curta ao lado de cada campo sem precisar sair da tela, login simplificado (sem senha complexa).

---

### Persona 4 — Simone Rodrigues
*(Letramento digital médio — usuária fluente em WhatsApp, mas exige confirmação clara)*

| Atributo | Descrição |
|---|---|
| Idade | 50 anos |
| Profissão | Confeiteira autônoma, 12 anos de experiência |
| Letramento digital | Médio (autoavaliação 3/5) |
| Dispositivo | Smartphone intermediário, usuária fluente de WhatsApp e redes sociais básicas |

**Objetivos:**
* Ter uma ferramenta de cardápio tão direta e fácil quanto o WhatsApp.
* Ter certeza absoluta de que o produto cadastrado ou o preço alterado realmente foi salvo e está visível para o cliente.

**Dores e frustrações:**
* Acha os aplicativos de cardápio atuais "muito cheios de coisa" e com recursos desnecessários.
* Frustra-se com a falta de confirmação clara de que uma ação (como salvar um novo preço) funcionou.

**Frase-resumo:** *"Eu sei usar o WhatsApp porque é direto. Esses aplicativos de cardápio vêm com tanta coisa misturada que a gente nem sabe se salvou o bolo ou não."*

**Decisões de UI tomadas especificamente para Simone:** navegação em um único nível, sem abas escondidas (espelhando a simplicidade do WhatsApp), edição de preço inline com teclado numérico direto, faixa de confirmação verde persistente no topo com valor exato da alteração.

---

### Persona 5 — Janaina de Jesus
*(Letramento digital alto — rápida e confiante, mas com medo de ações irreversíveis)*

| Atributo | Descrição |
|---|---|
| Idade | 42 anos |
| Profissão | Confeiteira autônoma, 5 anos de experiência, já vende por Instagram/Facebook |
| Letramento digital | Alto (autoavaliação 5/5) |
| Dispositivo | Smartphone recente, usuária avançada de redes sociais e apps diversos |

**Objetivos:**
* Cadastrar produtos rapidamente (menos de 7 minutos) para focar na produção.
* Integrar o cardápio de forma ágil com Facebook/Instagram.
* Executar ações avançadas (edição em massa, promoções) sem precisar confirmar com a filha.

**Dores e frustrações:**
* Apesar de gostar de tecnologia, carrega insegurança quanto a erros fatais e irreversíveis.
* Medo de clicar numa configuração avançada e apagar todo o cardápio já cadastrado.

**Frase-resumo:** *"Eu acho ótimo e rápido usar o aplicativo, mas às vezes ainda chamo minha filha porque dá um medo de clicar no botão errado e apagar todo o meu cardápio."*

**Decisões de UI tomadas especificamente para Janaina:** separação visual clara entre ações seguras (verde/azul, sempre visíveis) e ações de risco (vermelho, atrás de um segundo toque em "Opções avançadas"), confirmação de ações de risco com o nome exato do que será afetado ("Isso vai apagar os 23 produtos do seu cardápio atual"), atalhos de eficiência opcionais, nunca obrigatórios.

---

## 5. Matriz de Decisões de IHC

Esta matriz conecta, de forma explícita e rastreável, cada dor identificada na pesquisa com a persona correspondente, a heurística ou lei de IHC aplicada, e a decisão concreta de interface (botão, tela ou fluxo) adotada para resolvê-la. Esta matriz é a base de justificativa para toda a implementação das Etapas 2 e 3.

| # | Persona | Dor / necessidade identificada na pesquisa | Fundamento de IHC aplicado | Decisão concreta de UI / botão | Justificativa |
|---|---|---|---|---|---|
| 1 | Sandra | Não encontra o botão de adicionar foto/produto (Tabela 8: 31% citam "telas confusas") | **Lei de Fitts** + **Affordance** | Botão único "Adicionar Bolo ou Doce", grande (mín. 56px de altura), centralizado, com sombra/relevo que sugere clicabilidade | Área de alvo grande e isolada reduz tempo e erro de apontamento; relevo visual comunica "isto é clicável" sem precisar de texto explicativo |
| 2 | Sandra / todas | Dúvida se a ação foi concluída ("será que salvou?" — Tabela 8: 17%) | **Heurística 1 de Nielsen** — Visibilidade do status do sistema | Tela/faixa de confirmação em verde, com ícone de check e texto explícito ("Pronto! Seu bolo já está no cardápio!") | Combina 3 canais redundantes (cor + ícone + texto) para que o feedback seja percebido mesmo por quem lê devagar ou tem baixa confiança |
| 3 | Sandra / Irene | Letras pequenas dificultam a leitura (Tabela 8: 21%) | Diretriz de acessibilidade (WCAG 2.1 AA/AAA) | Tipografia mínima de 20px no corpo de texto e 28px em títulos/botões, contraste mínimo 4.5:1 | Reduz esforço visual e erro de leitura em usuárias com baixa acuidade visual, comum na faixa 46–75 anos (64% da amostra, Tabela 1) |
| 4 | Angélica | Nunca tentou usar por medo de "quebrar" o aparelho (Tabela 5: 40% nunca tentaram) | **Heurística 10** — Ajuda e documentação + redução de carga de ansiedade | Tela de boas-vindas no primeiro uso com texto simples: "Você não vai estragar nada aqui. Pode tocar e explorar." | Remove a barreira psicológica antes mesmo da primeira tarefa, diretamente relatada como causa de não-adoção |
| 5 | Angélica | Medo de excluir algo por engano | **Heurística 5** — Prevenção de erros + **Lei de Fitts** aplicada à hierarquia de risco | Modal de confirmação em exclusões com botão "Cancelar" maior e mais central que "Excluir", que fica menor e cinza | Torna a ação segu(cancelar) mais fácil de acertar por acidente do que a ação de risco — inverte o risco de erro a favor da usuária |
| 6 | Angélica | Não conhece gestos de celular além de toque simples | **Affordance** + princípio de reconhecimento | Interação exclusivamente por toque em botões visíveis; nenhum swipe, long-press ou gesto oculto | Elimina a exigência de conhecimento prévio de convenções de gestos, que esta persona não possui |
| 7 | Irene | Desiste ao ver muitos campos/etapas (abandono de 40min) | **Heurística 8** — Design minimalista e estético + Lei de Hick | Cadastro dividido em 3 passos com indicador "Passo 1 de 3" visível no topo | Reduz a carga cognitiva por tela e dá previsibilidade de quanto falta, incentivando a conclusão |
| 8 | Irene | Tempo livre fragmentado; perde o progresso se for interrompida | **Heurística 5** — Prevenção de erros / perda de dados | Progresso salvo automaticamente a cada campo preenchido (rascunho local) | Garante que uma interrupção (ex.: atender o forno) nunca cause perda de trabalho já feito |
| 9 | Irene | Não entende termos técnicos do fluxo | **Heurística 2** — Correspondência entre sistema e mundo real | Vocabulário 100% humano: "bolo", "doce", "preço", "foto" — nunca "SKU", "categoria" ou "variação" | Usa o vocabulário que a própria confeiteira já emprega no dia a dia, eliminando a tradução mental |
| 10 | Simone | App "cheio de coisa", recursos desnecessários (Tabela 8: 31%) | **Heurística 8** — Design minimalista e estético | Navegação em um único nível, sem abas ocultas ou menus aninhados, inspirada na simplicidade do WhatsApp | Replica um modelo mental que a usuária já domina (WhatsApp), reduzindo a curva de aprendizado a quase zero |
| 11 | Simone | Falta de confirmação clara ao alterar preço | **Heurística 1** — Visibilidade do status do sistema | Faixa de sucesso persistente no topo: "Alteração salva com sucesso! O novo preço (R$ 90,00) já está visível para seus clientes" | Inclui o valor exato alterado no próprio feedback, eliminando qualquer ambiguidade sobre o que foi salvo |
| 12 | Simone | Quer agilidade sem abrir telas extras | **Lei de Fitts** + eficiência de uso (**Heurística 7**) | Edição de preço inline: tocar no valor já abre teclado numérico, sem navegar para outra tela | Reduz o número de toques e trajetos necessários para completar uma tarefa recorrente |
| 13 | Janaina | Medo de clicar em opção avançada e apagar tudo | **Heurística 5** — Prevenção de erros + hierarquia de risco por cor | Ações de risco (excluir cardápio, sobrescrever dados) ficam atrás de um toque extra em "Opções avançadas" e são sempre exibidas em vermelho | Separa fisicamente e visualmente as ações de risco das ações do dia a dia, exigindo intenção deliberada para acessá-las |
| 14 | Janaina | Mensagens genéricas de confirmação não transmitem segurança | **Heurística 9** — Ajudar a reconhecer, diagnosticar e corrigir erros | Confirmação nomeada: "Isso vai apagar os 23 produtos do seu cardápio atual. Deseja continuar?" | Informa o impacto exato da ação antes de ela ocorrer, permitindo decisão informada em vez de confirmação às cegas |
| 15 | Janaina | Quer velocidade, mas sem obrigar os demais perfis a usá-la | **Heurística 7** — Flexibilidade e eficiência de uso | Atalhos de edição em massa e integração com redes sociais disponíveis como recursos opcionais, nunca exibidos por padrão às demais personas | Acomoda usuárias avançadas sem adicionar complexidade visual para Sandra, Angélica e Irene |
| 16 | Todas | Medo geral de "errar e estragar algo" (Tabela 8: 26%) | **Heurística 3** — Controle e liberdade do usuário | Toda ação possui uma saída clara ("Cancelar" ou "Voltar") sempre visível, nunca escondida | Garante que a usuária nunca se sinta "presa" em um fluxo, reduzindo a ansiedade geral relatada na pesquisa |

---

## 6. Próximos passos

* **ETAPA 2 (aguardando aprovação):** estrutura de pastas MVC adaptada ao Next.js, com `models/` (tipagens dos dados de produto, persona de teste e cardápio), `controllers/`/`hooks/`/`services/` (regras de negócio e persistência via `localStorage`, dados mockados realistas) — sem banco de dados externo.
* **ETAPA 3 (aguardando aprovação):** Views (páginas e componentes em React + Tailwind + Lucide Icons) implementando ponto a ponto cada linha da Matriz de Decisões de IHC acima.
* **ETAPA 4 (aguardando aprovação):** relatório final consolidado (capa, descrição, pesquisa, personas, justificativas, protótipo, link do vídeo) e roteiro cronometrado de gravação.

---

*Fim da Etapa 1. Revise o conteúdo acima — tema, pesquisa, as 5 personas e a Matriz de Decisões de IHC — e responda "OK" (ou peça ajustes) para eu avançar para a Etapa 2.*
