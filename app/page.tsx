"use client";

import { useMemo, useState } from "react";

type Option = {
  text: string;
  isCorrect: boolean;
};

type Question = {
  title: string;
  story: string;
  question: string;
  options: Option[];
  explanation: string;
  successMessage: string;
};

const questions: Question[] = [
  {
    title: "Etapa 1 — Código estável",
    story:
      "O time tem um projeto em produção. Existe uma branch que representa a versão mais estável do sistema.",
    question: "Qual branch normalmente representa a versão estável, pronta para produção?",
    options: [
      { text: "feature/login", isCorrect: false },
      { text: "main", isCorrect: true },
      { text: "minha-branch", isCorrect: false },
      { text: "develop", isCorrect: false }
    ],
    explanation:
      "A main representa o código mais estável. Normalmente é o que está em produção ou pronto para ir para produção.",
    successMessage: "Boa! A main deve ser tratada com cuidado porque representa a versão estável."
  },
  {
    title: "Etapa 2 — Integração do time",
    story:
      "Antes de uma nova versão ir para produção, várias funcionalidades precisam ser juntadas e testadas.",
    question: "Onde as funcionalidades costumam ser integradas antes de irem para a main?",
    options: [
      { text: "develop", isCorrect: true },
      { text: "main", isCorrect: false },
      { text: "backup", isCorrect: false },
      { text: "feature/teste-qualquer", isCorrect: false }
    ],
    explanation:
      "A develop é usada como uma área de integração. É nela que as funcionalidades se juntam antes da versão final.",
    successMessage: "Exato! A develop ajuda o time a testar tudo antes de mandar para produção."
  },
  {
    title: "Etapa 3 — Nova funcionalidade",
    story:
      "Chegou uma nova tarefa: criar a Tela de Login. Essa funcionalidade ainda não está pronta.",
    question: "Qual é o melhor próximo passo?",
    options: [
      { text: "Alterar direto na main", isCorrect: false },
      { text: "Criar uma branch feature/login a partir da develop", isCorrect: true },
      { text: "Apagar a develop", isCorrect: false },
      { text: "Criar uma branch chamada final-agora-vai", isCorrect: false }
    ],
    explanation:
      "Para uma nova funcionalidade, o ideal é criar uma branch feature. Assim o trabalho fica separado e organizado.",
    successMessage: "Perfeito! Uma feature branch evita bagunça e protege o fluxo principal."
  },
  {
    title: "Etapa 4 — Funcionalidade pronta",
    story:
      "A Tela de Login foi finalizada. Agora alguém precisa revisar antes de juntar com o restante do projeto.",
    question: "O que deve acontecer agora?",
    options: [
      { text: "Abrir um Pull Request para revisão", isCorrect: true },
      { text: "Jogar direto na main sem ninguém olhar", isCorrect: false },
      { text: "Criar outra main", isCorrect: false },
      { text: "Deixar a feature parada para sempre", isCorrect: false }
    ],
    explanation:
      "O Pull Request serve para revisão, conversa, aprovação e controle antes do merge.",
    successMessage: "Isso aí! O Pull Request melhora a qualidade e evita mudanças sem revisão."
  },
  {
    title: "Etapa 5 — Pull Request aprovado",
    story:
      "O Pull Request da feature/login foi revisado e aprovado pelo time.",
    question: "Para onde essa feature deve ser juntada primeiro?",
    options: [
      { text: "main", isCorrect: false },
      { text: "develop", isCorrect: true },
      { text: "feature/cadastro", isCorrect: false },
      { text: "Qualquer branch", isCorrect: false }
    ],
    explanation:
      "Normalmente a feature entra primeiro na develop, onde será integrada e testada junto com outras mudanças.",
    successMessage: "Boa decisão! Primeiro a feature entra na develop para validação."
  },
  {
    title: "Etapa 6 — Tudo testado",
    story:
      "As funcionalidades que estavam na develop foram testadas e aprovadas. Agora o time quer publicar uma nova versão.",
    question: "Qual é o próximo passo?",
    options: [
      { text: "Fazer merge da develop para main", isCorrect: true },
      { text: "Apagar a main", isCorrect: false },
      { text: "Voltar tudo para feature/login", isCorrect: false },
      { text: "Criar uma branch aleatória", isCorrect: false }
    ],
    explanation:
      "Quando tudo está validado, a develop pode ser juntada na main para formar uma versão estável.",
    successMessage: "Mandou bem! Agora a versão validada pode ir para a main."
  },
  {
    title: "Etapa 7 — Bug urgente em produção",
    story:
      "Depois da publicação, apareceu um problema crítico em produção. O time precisa corrigir rapidamente.",
    question: "Qual tipo de branch faz mais sentido nesse caso?",
    options: [
      { text: "feature/novo-layout", isCorrect: false },
      { text: "hotfix/corrigir-login", isCorrect: true },
      { text: "branch/teste-do-joao", isCorrect: false },
      { text: "develop-nova-final", isCorrect: false }
    ],
    explanation:
      "Hotfix é usado para correções urgentes, principalmente quando o problema está em produção.",
    successMessage: "Correto! Hotfix é o caminho para correções urgentes."
  }
];

export default function Home() {
  const [started, setStarted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [finished, setFinished] = useState(false);

  const question = questions[currentQuestion];

  const progress = useMemo(() => {
    return Math.round(((currentQuestion + 1) / questions.length) * 100);
  }, [currentQuestion]);

  function handleSelectOption(index: number) {
    if (answered) return;

    setSelectedOption(index);
    setAnswered(true);

    if (question.options[index].isCorrect) {
      setScore((previous) => previous + 1);
    }
  }

  function handleNext() {
    if (currentQuestion === questions.length - 1) {
      setFinished(true);
      return;
    }

    setCurrentQuestion((previous) => previous + 1);
    setSelectedOption(null);
    setAnswered(false);
  }

  function handleRestart() {
    setStarted(false);
    setCurrentQuestion(0);
    setSelectedOption(null);
    setScore(0);
    setAnswered(false);
    setFinished(false);
  }

  if (!started) {
    return (
      <main className="min-h-screen bg-slate-950 px-6 py-10 text-white">
        <section className="mx-auto flex min-h-[80vh] max-w-5xl flex-col items-center justify-center text-center">
          <div className="mb-6 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-200">
            Atividade interativa
          </div>

          <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-6xl">
            Git Flow Playground
          </h1>

          <p className="mb-8 max-w-2xl text-lg leading-relaxed text-slate-300">
            Uma atividade rápida para entender, sem programar, como funcionam as branches
            <strong className="text-white"> main</strong>,
            <strong className="text-white"> develop</strong>,
            <strong className="text-white"> feature</strong>,
            Pull Request, merge e hotfix.
          </p>

          <div className="mb-10 grid w-full max-w-4xl gap-4 md:grid-cols-3">
            <ConceptCard
              title="main"
              description="Versão estável, normalmente ligada à produção."
            />
            <ConceptCard
              title="develop"
              description="Área onde o time integra e testa as funcionalidades."
            />
            <ConceptCard
              title="feature"
              description="Branch criada para desenvolver uma funcionalidade específica."
            />
          </div>

          <button
            onClick={() => setStarted(true)}
            className="rounded-2xl bg-cyan-400 px-8 py-4 text-lg font-bold text-slate-950 transition hover:bg-cyan-300"
          >
            Começar atividade
          </button>
        </section>
      </main>
    );
  }

  if (finished) {
    const percentage = Math.round((score / questions.length) * 100);

    return (
      <main className="min-h-screen bg-slate-950 px-6 py-10 text-white">
        <section className="mx-auto flex min-h-[80vh] max-w-4xl flex-col items-center justify-center text-center">
          <div className="mb-6 rounded-full border border-green-400/30 bg-green-400/10 px-4 py-2 text-sm text-green-200">
            Fluxo concluído
          </div>

          <h1 className="mb-4 text-4xl font-bold md:text-5xl">
            Resultado final
          </h1>

          <p className="mb-8 text-xl text-slate-300">
            Você acertou <strong className="text-white">{score}</strong> de{" "}
            <strong className="text-white">{questions.length}</strong> perguntas.
          </p>

          <div className="mb-8 w-full max-w-xl rounded-3xl border border-white/10 bg-white/5 p-6">
            <div className="mb-3 flex items-center justify-between text-sm text-slate-300">
              <span>Aproveitamento</span>
              <span>{percentage}%</span>
            </div>

            <div className="h-4 overflow-hidden rounded-full bg-slate-800">
              <div
                className="h-full rounded-full bg-green-400 transition-all"
                style={{ width: `${percentage}%` }}
              />
            </div>
          </div>

          <div className="mb-8 w-full max-w-3xl rounded-3xl border border-white/10 bg-slate-900 p-6 text-left">
            <h2 className="mb-4 text-xl font-bold">Fluxo aprendido</h2>

            <div className="space-y-3 text-slate-300">
              <FlowItem label="1" text="A main guarda a versão estável." />
              <FlowItem label="2" text="A develop recebe funcionalidades para integração." />
              <FlowItem label="3" text="Cada nova tarefa pode virar uma feature branch." />
              <FlowItem label="4" text="A feature abre um Pull Request para revisão." />
              <FlowItem label="5" text="Depois de aprovada, a feature entra na develop." />
              <FlowItem label="6" text="Quando tudo está testado, a develop vai para a main." />
              <FlowItem label="7" text="Problemas urgentes em produção podem usar hotfix." />
            </div>
          </div>

          <div className="mb-8 w-full max-w-3xl rounded-3xl border border-cyan-400/20 bg-cyan-400/10 p-6 text-left">
            <h2 className="mb-4 text-xl font-bold text-cyan-100">
              Visual do fluxo
            </h2>

            <pre className="overflow-x-auto text-sm leading-7 text-cyan-100">
{`main:             ●────────────────────────────● produção
                   \\                          /
develop:            ●────────────●────────────●
                                  \\
feature/login:                    ●──●──● Pull Request

hotfix/correção:    ●──● correção urgente`}
            </pre>
          </div>

          <button
            onClick={handleRestart}
            className="rounded-2xl bg-cyan-400 px-8 py-4 text-lg font-bold text-slate-950 transition hover:bg-cyan-300"
          >
            Refazer atividade
          </button>
        </section>
      </main>
    );
  }

  const selected = selectedOption !== null ? question.options[selectedOption] : null;

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-10 text-white">
      <section className="mx-auto max-w-4xl">
        <header className="mb-8">
          <div className="mb-4 flex items-center justify-between text-sm text-slate-300">
            <span>
              Pergunta {currentQuestion + 1} de {questions.length}
            </span>
            <span>{progress}%</span>
          </div>

          <div className="h-3 overflow-hidden rounded-full bg-slate-800">
            <div
              className="h-full rounded-full bg-cyan-400 transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        </header>

        <article className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl md:p-10">
          <div className="mb-6 rounded-2xl border border-white/10 bg-slate-900 p-5">
            <p className="mb-2 text-sm uppercase tracking-widest text-cyan-300">
              {question.title}
            </p>
            <p className="text-slate-300">{question.story}</p>
          </div>

          <h1 className="mb-8 text-2xl font-bold leading-snug md:text-3xl">
            {question.question}
          </h1>

          <div className="grid gap-4">
            {question.options.map((option, index) => {
              const isSelected = selectedOption === index;
              const showCorrect = answered && option.isCorrect;
              const showWrong = answered && isSelected && !option.isCorrect;

              return (
                <button
                  key={option.text}
                  onClick={() => handleSelectOption(index)}
                  className={[
                    "rounded-2xl border p-5 text-left text-base font-medium transition",
                    "hover:scale-[1.01]",
                    !answered && "border-white/10 bg-slate-900 hover:border-cyan-400/70",
                    showCorrect && "border-green-400 bg-green-400/15 text-green-100",
                    showWrong && "border-red-400 bg-red-400/15 text-red-100",
                    answered && !showCorrect && !showWrong && "border-white/10 bg-slate-900/60 text-slate-500"
                  ]
                    .filter(Boolean)
                    .join(" ")}
                >
                  <span className="mr-3 font-bold">
                    {String.fromCharCode(65 + index)})
                  </span>
                  {option.text}
                </button>
              );
            })}
          </div>

          {answered && selected && (
            <div
              className={[
                "mt-8 rounded-2xl border p-5",
                selected.isCorrect
                  ? "border-green-400/40 bg-green-400/10"
                  : "border-red-400/40 bg-red-400/10"
              ].join(" ")}
            >
              <h2 className="mb-2 text-lg font-bold">
                {selected.isCorrect ? "Resposta correta!" : "Quase!"}
              </h2>

              <p className="mb-3 text-slate-200">
                {selected.isCorrect ? question.successMessage : question.explanation}
              </p>

              {!selected.isCorrect && (
                <p className="text-sm text-slate-300">
                  Resposta correta:{" "}
                  <strong className="text-white">
                    {question.options.find((option) => option.isCorrect)?.text}
                  </strong>
                </p>
              )}
            </div>
          )}

          <footer className="mt-8 flex items-center justify-between gap-4">
            <button
              onClick={handleRestart}
              className="rounded-2xl border border-white/10 px-5 py-3 text-slate-300 transition hover:border-white/30 hover:text-white"
            >
              Reiniciar
            </button>

            <button
              onClick={handleNext}
              disabled={!answered}
              className="rounded-2xl bg-cyan-400 px-6 py-3 font-bold text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-400"
            >
              {currentQuestion === questions.length - 1
                ? "Ver resultado"
                : "Próxima etapa"}
            </button>
          </footer>
        </article>
      </section>
    </main>
  );
}

function ConceptCard({
  title,
  description
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-6 text-left">
      <h2 className="mb-2 text-2xl font-bold text-cyan-200">{title}</h2>
      <p className="text-sm leading-relaxed text-slate-300">{description}</p>
    </div>
  );
}

function FlowItem({
  label,
  text
}: {
  label: string;
  text: string;
}) {
  return (
    <div className="flex gap-3">
      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-cyan-400 text-sm font-bold text-slate-950">
        {label}
      </div>
      <p>{text}</p>
    </div>
  );
}