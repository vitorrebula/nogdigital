"use client";

import { useRef, useState } from "react";
import {
  Paperclip,
  X,
  ArrowRight,
  Copy,
  Check,
  DownloadSimple,
  PencilSimple,
  WhatsappLogo,
} from "@phosphor-icons/react";
import {
  PROJECT_TYPES,
  projectTypeLabel,
  SITE,
  type ProjectTypeValue,
} from "@/lib/site";

/*
  Briefing completo (passo 2 do funil, rota /briefing). Junta as respostas e
  gera um MARKDOWN estruturado que o time da nog cola no Claude Code com a skill
  design-taste pra criar o site. Sem backend: o entregável é o texto gerado
  (copiar / baixar .md) + os arquivos que o cliente anexa ficam listados pra
  referência (os arquivos em si seguem com você na conversa do Claude).
*/

type Props = {
  initialName?: string;
  initialType?: string;
  initialPages?: string;
};

const inputCls =
  "h-12 w-full rounded-xl border border-line bg-bg/60 px-4 text-text placeholder:text-text-faint outline-none transition-colors focus:border-accent/60 focus:bg-bg";
const areaCls =
  "min-h-[96px] w-full rounded-xl border border-line bg-bg/60 px-4 py-3 text-text placeholder:text-text-faint outline-none transition-colors focus:border-accent/60 focus:bg-bg resize-y";

const OBJETIVOS = [
  "Gerar contato no WhatsApp",
  "Aparecer no Google",
  "Passar credibilidade",
  "Mostrar portfólio / trabalhos",
  "Vender online",
  "Agendar horários",
];

const PAGINAS = [
  "Início",
  "Sobre",
  "Serviços",
  "Portfólio",
  "Depoimentos",
  "Contato",
  "Preços",
  "Blog",
  "FAQ",
];

const ESTILOS = [
  "Moderno",
  "Minimalista",
  "Sofisticado",
  "Acolhedor",
  "Tecnológico",
  "Divertido",
  "Premium",
  "Clean",
];

const PRAZOS = ["O quanto antes", "Em 2 a 4 semanas", "Sem pressa"];
const INVESTIMENTOS = [
  "Ainda não sei",
  "Quero o mais enxuto possível",
  "Faixa intermediária",
  "Posso investir no que trouxer resultado",
];

function formatSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function BriefingForm({ initialName, initialType, initialPages }: Props) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Campos de texto simples
  const [f, setF] = useState({
    nome: initialName ?? "",
    whatsapp: "",
    email: "",
    negocio: "",
    segmento: "",
    regiao: "",
    sobre: "",
    tipo: (initialType as ProjectTypeValue) ?? "landing",
    paginasQtd: initialPages ?? "",
    logo: "",
    cores: "",
    referencias: "",
    concorrentes: "",
    textos: "",
    fotos: "",
    prazo: "",
    investimento: "",
    obs: "",
  });
  const set = <K extends keyof typeof f>(k: K, v: (typeof f)[K]) =>
    setF((prev) => ({ ...prev, [k]: v }));

  // Multi-seleções
  const [objetivos, setObjetivos] = useState<string[]>([]);
  const [paginas, setPaginas] = useState<string[]>([]);
  const [estilos, setEstilos] = useState<string[]>([]);

  const [files, setFiles] = useState<File[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [brief, setBrief] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  function toggle(list: string[], setList: (v: string[]) => void, item: string) {
    setList(list.includes(item) ? list.filter((i) => i !== item) : [...list, item]);
  }

  function addFiles(list: FileList | null) {
    if (!list) return;
    setFiles((prev) => [...prev, ...Array.from(list)]);
  }

  function buildBrief(): string {
    const line = (label: string, value?: string) =>
      value && value.trim() ? `- **${label}:** ${value.trim()}` : null;
    const block = (label: string, items: string[]) =>
      items.length ? `- **${label}:** ${items.join(", ")}` : null;

    const isMulti = f.tipo === "multipaginas";

    const sections: string[] = [
      `# Briefing de site — ${f.negocio || f.nome || "nog digital"}`,
      "",
      "## Contato",
      [line("Nome", f.nome), line("WhatsApp", f.whatsapp), line("E-mail", f.email)]
        .filter(Boolean)
        .join("\n"),
      "",
      "## Negócio",
      [
        line("Nome do negócio", f.negocio),
        line("Segmento", f.segmento),
        line("Região", f.regiao),
        line("O que faz", f.sobre),
      ]
        .filter(Boolean)
        .join("\n"),
      "",
      "## Projeto",
      [
        line("Tipo", projectTypeLabel(f.tipo)),
        isMulti ? line("Qtde. de páginas", f.paginasQtd) : null,
        block("Objetivos", objetivos),
        isMulti ? block("Páginas desejadas", paginas) : null,
      ]
        .filter(Boolean)
        .join("\n"),
      "",
      "## Identidade e estilo (para design-taste)",
      [
        line("Tem logo?", f.logo),
        line("Cores / marca", f.cores),
        block("Estilo desejado", estilos),
        line("Referências (sites que curte)", f.referencias),
        line("Concorrentes", f.concorrentes),
      ]
        .filter(Boolean)
        .join("\n"),
      "",
      "## Conteúdo",
      [line("Textos", f.textos), line("Fotos", f.fotos)].filter(Boolean).join("\n"),
      "",
      "## Prazo e investimento",
      [line("Prazo", f.prazo), line("Investimento", f.investimento)]
        .filter(Boolean)
        .join("\n"),
      "",
      "## Anexos",
      files.length
        ? files.map((file) => `- ${file.name} (${formatSize(file.size)})`).join("\n")
        : "- (nenhum anexo)",
      "",
      "## Observações",
      f.obs.trim() || "—",
      "",
    ];

    return sections.join("\n").replace(/\n{3,}/g, "\n\n");
  }

  function handleGenerate(e: React.FormEvent) {
    e.preventDefault();
    if (!f.nome.trim()) return fail("Preencha seu nome.");
    if (!f.whatsapp.trim()) return fail("Preencha um WhatsApp pra contato.");
    if (!f.negocio.trim()) return fail("Conta o nome do seu negócio.");
    setError(null);
    setBrief(buildBrief());
    requestAnimationFrame(() =>
      document.getElementById("brief-result")?.scrollIntoView({ behavior: "smooth" }),
    );
  }

  function fail(msg: string) {
    setError(msg);
    requestAnimationFrame(() =>
      document.getElementById("brief-error")?.scrollIntoView({ behavior: "smooth", block: "center" }),
    );
  }

  async function copyBrief() {
    if (!brief) return;
    try {
      await navigator.clipboard.writeText(brief);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setError("Não consegui copiar — selecione o texto e copie manual.");
    }
  }

  function downloadBrief() {
    if (!brief) return;
    const blob = new Blob([brief], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `briefing-${(f.negocio || f.nome || "nog").toLowerCase().replace(/\s+/g, "-")}.md`;
    a.click();
    URL.revokeObjectURL(url);
  }

  // ---- estado de resultado -------------------------------------------------
  if (brief) {
    return (
      <div id="brief-result" className="rounded-[1.75rem] border border-line bg-bg-elevated/60 p-6 sm:p-8">
        <div className="flex size-12 items-center justify-center rounded-full bg-accent/15 text-accent">
          <Check size={24} weight="bold" />
        </div>
        <h2 className="mt-5 text-2xl font-semibold tracking-tight text-text">
          Briefing pronto, {f.nome.split(" ")[0]}!
        </h2>
        <p className="mt-2 max-w-[60ch] text-text-muted">
          É só copiar ou baixar e enviar pra gente — junto com os arquivos que você
          anexou. A partir daqui a nog monta o protótipo do seu site.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={copyBrief}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-accent px-5 text-sm font-medium text-on-accent transition-all hover:bg-accent-hover active:translate-y-px"
          >
            {copied ? <Check size={18} weight="bold" /> : <Copy size={18} />}
            {copied ? "Copiado!" : "Copiar briefing"}
          </button>
          <button
            type="button"
            onClick={downloadBrief}
            className="inline-flex h-11 items-center gap-2 rounded-full border border-line-strong bg-white/[0.04] px-5 text-sm font-medium text-text transition-colors hover:bg-white/[0.07] active:translate-y-px"
          >
            <DownloadSimple size={18} />
            Baixar .md
          </button>
          <a
            href={SITE.whatsapp.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center gap-2 rounded-full border border-line-strong bg-white/[0.04] px-5 text-sm font-medium text-text transition-colors hover:bg-white/[0.07] active:translate-y-px"
          >
            <WhatsappLogo size={18} weight="fill" />
            Avisar no WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setBrief(null)}
            className="inline-flex h-11 items-center gap-2 rounded-full px-4 text-sm text-text-muted transition-colors hover:text-text"
          >
            <PencilSimple size={18} />
            Editar respostas
          </button>
        </div>

        <pre className="mt-6 max-h-[420px] overflow-auto rounded-xl border border-line bg-bg/70 p-4 font-mono text-xs leading-relaxed text-text-muted">
          {brief}
        </pre>

        {files.length > 0 && (
          <p className="mt-4 text-xs text-text-faint">
            Lembrete: os arquivos anexados ({files.length}) ficam no seu dispositivo
            — anexe-os junto ao enviar o briefing.
          </p>
        )}
      </div>
    );
  }

  // ---- formulário ----------------------------------------------------------
  return (
    <form onSubmit={handleGenerate} noValidate className="flex flex-col gap-10">
      {/* Contato */}
      <Section
        step="01"
        title="Sobre você"
        intro="Pra gente saber com quem está falando e como te responder."
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Seu nome" required>
            <input
              className={inputCls}
              value={f.nome}
              onChange={(e) => set("nome", e.target.value)}
              placeholder="Ex.: Marina Tavares"
              autoComplete="name"
            />
          </Field>
          <Field label="WhatsApp" required>
            <input
              className={inputCls}
              value={f.whatsapp}
              onChange={(e) => set("whatsapp", e.target.value)}
              placeholder="(11) 9 9999-9999"
              inputMode="tel"
            />
          </Field>
          <Field label="E-mail" hint="Opcional">
            <input
              className={inputCls}
              value={f.email}
              onChange={(e) => set("email", e.target.value)}
              placeholder="voce@email.com"
              inputMode="email"
            />
          </Field>
        </div>
      </Section>

      {/* Negócio */}
      <Section
        step="02"
        title="Seu negócio"
        intro="Quanto mais concreto, melhor o site fala com o seu cliente."
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Nome do negócio" required>
            <input
              className={inputCls}
              value={f.negocio}
              onChange={(e) => set("negocio", e.target.value)}
              placeholder="Ex.: Marcenaria Tavares"
            />
          </Field>
          <Field label="Segmento / área">
            <input
              className={inputCls}
              value={f.segmento}
              onChange={(e) => set("segmento", e.target.value)}
              placeholder="Ex.: Móveis planejados"
            />
          </Field>
          <Field label="Cidade / região de atuação">
            <input
              className={inputCls}
              value={f.regiao}
              onChange={(e) => set("regiao", e.target.value)}
              placeholder="Ex.: Campinas e região"
            />
          </Field>
        </div>
        <Field label="O que você faz, em poucas frases">
          <textarea
            className={areaCls}
            value={f.sobre}
            onChange={(e) => set("sobre", e.target.value)}
            placeholder="Conta o que você entrega e pra quem."
          />
        </Field>
      </Section>

      {/* Projeto */}
      <Section step="03" title="O projeto" intro="O que você precisa e qual o objetivo.">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Tipo de projeto">
            <select
              className={inputCls}
              value={f.tipo}
              onChange={(e) => set("tipo", e.target.value as ProjectTypeValue)}
            >
              {PROJECT_TYPES.map((t) => (
                <option key={t.value} value={t.value} className="bg-bg">
                  {t.label}
                </option>
              ))}
            </select>
          </Field>
          {f.tipo === "multipaginas" && (
            <Field label="Quantas páginas (estimativa)">
              <input
                className={inputCls}
                type="number"
                min={2}
                value={f.paginasQtd}
                onChange={(e) => set("paginasQtd", e.target.value)}
                placeholder="Ex.: 5"
              />
            </Field>
          )}
        </div>

        <Field label="Qual o objetivo do site?" hint="Pode marcar mais de um">
          <ChipGroup
            options={OBJETIVOS}
            selected={objetivos}
            onToggle={(o) => toggle(objetivos, setObjetivos, o)}
          />
        </Field>

        {f.tipo === "multipaginas" && (
          <Field label="Quais páginas você imagina?" hint="Pode marcar mais de um">
            <ChipGroup
              options={PAGINAS}
              selected={paginas}
              onToggle={(o) => toggle(paginas, setPaginas, o)}
            />
          </Field>
        )}
      </Section>

      {/* Identidade & estilo */}
      <Section
        step="04"
        title="Identidade e estilo"
        intro="É isso que orienta o visual do site (a parte que vai pra skill design-taste)."
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Você já tem logo?">
            <select
              className={inputCls}
              value={f.logo}
              onChange={(e) => set("logo", e.target.value)}
            >
              <option value="" className="bg-bg">
                Selecione
              </option>
              <option value="Tenho logo pronta" className="bg-bg">
                Tenho logo pronta
              </option>
              <option value="Tenho, mas quero melhorar" className="bg-bg">
                Tenho, mas quero melhorar
              </option>
              <option value="Não tenho — preciso criar" className="bg-bg">
                Não tenho — preciso criar
              </option>
            </select>
          </Field>
          <Field label="Cores ou marca" hint="Se já tiver uma paleta">
            <input
              className={inputCls}
              value={f.cores}
              onChange={(e) => set("cores", e.target.value)}
              placeholder="Ex.: verde e madeira"
            />
          </Field>
        </div>

        <Field label="Que clima você quer passar?" hint="Pode marcar mais de um">
          <ChipGroup
            options={ESTILOS}
            selected={estilos}
            onToggle={(o) => toggle(estilos, setEstilos, o)}
          />
        </Field>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Sites que você curte" hint="Cole links de referência">
            <textarea
              className={areaCls}
              value={f.referencias}
              onChange={(e) => set("referencias", e.target.value)}
              placeholder="Um por linha"
            />
          </Field>
          <Field label="Concorrentes" hint="Quem você admira ou quer superar">
            <textarea
              className={areaCls}
              value={f.concorrentes}
              onChange={(e) => set("concorrentes", e.target.value)}
              placeholder="Nomes ou links"
            />
          </Field>
        </div>
      </Section>

      {/* Conteúdo */}
      <Section step="05" title="Conteúdo" intro="O que você já tem em mãos.">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Textos do site">
            <select
              className={inputCls}
              value={f.textos}
              onChange={(e) => set("textos", e.target.value)}
            >
              <option value="" className="bg-bg">
                Selecione
              </option>
              <option value="Tenho os textos prontos" className="bg-bg">
                Tenho os textos prontos
              </option>
              <option value="Tenho parte" className="bg-bg">
                Tenho parte
              </option>
              <option value="Preciso que vocês escrevam" className="bg-bg">
                Preciso que vocês escrevam
              </option>
            </select>
          </Field>
          <Field label="Fotos / imagens">
            <select
              className={inputCls}
              value={f.fotos}
              onChange={(e) => set("fotos", e.target.value)}
            >
              <option value="" className="bg-bg">
                Selecione
              </option>
              <option value="Tenho fotos próprias" className="bg-bg">
                Tenho fotos próprias
              </option>
              <option value="Algumas, falta completar" className="bg-bg">
                Algumas, falta completar
              </option>
              <option value="Usar banco de imagens" className="bg-bg">
                Usar banco de imagens
              </option>
            </select>
          </Field>
        </div>
      </Section>

      {/* Anexos */}
      <Section
        step="06"
        title="Anexos"
        intro="Logo, fotos, catálogos, referências — o que ajudar a montar o site."
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple
          className="sr-only"
          accept="image/*,application/pdf,.doc,.docx,.svg"
          onChange={(e) => {
            addFiles(e.target.files);
            e.target.value = "";
          }}
        />
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="flex w-full items-center justify-center gap-3 rounded-xl border border-dashed border-line-strong bg-white/[0.02] px-4 py-7 text-text-muted transition-colors hover:border-accent/50 hover:bg-accent-soft hover:text-text active:translate-y-px"
        >
          <Paperclip size={20} />
          Anexar arquivos
        </button>

        {files.length === 0 ? (
          <p className="mt-3 text-xs text-text-faint">
            Nenhum arquivo ainda. Os anexos ficam no seu dispositivo e seguem com
            você no envio final.
          </p>
        ) : (
          <ul className="mt-3 flex flex-col gap-2">
            {files.map((file, i) => (
              <li
                key={`${file.name}-${i}`}
                className="flex items-center gap-3 rounded-xl border border-line bg-white/[0.02] px-4 py-3"
              >
                <Paperclip size={16} className="shrink-0 text-text-faint" />
                <span className="min-w-0 flex-1 truncate text-sm text-text">
                  {file.name}
                </span>
                <span className="shrink-0 text-xs text-text-faint">
                  {formatSize(file.size)}
                </span>
                <button
                  type="button"
                  onClick={() => setFiles((prev) => prev.filter((_, idx) => idx !== i))}
                  aria-label={`Remover ${file.name}`}
                  className="flex size-7 shrink-0 items-center justify-center rounded-full text-text-faint transition-colors hover:bg-white/[0.06] hover:text-text"
                >
                  <X size={15} />
                </button>
              </li>
            ))}
          </ul>
        )}
      </Section>

      {/* Prazo & observações */}
      <Section step="07" title="Prazo e observações" intro="Pra fechar o quadro.">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Quando você quer no ar?">
            <select
              className={inputCls}
              value={f.prazo}
              onChange={(e) => set("prazo", e.target.value)}
            >
              <option value="" className="bg-bg">
                Selecione
              </option>
              {PRAZOS.map((p) => (
                <option key={p} value={p} className="bg-bg">
                  {p}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Investimento">
            <select
              className={inputCls}
              value={f.investimento}
              onChange={(e) => set("investimento", e.target.value)}
            >
              <option value="" className="bg-bg">
                Selecione
              </option>
              {INVESTIMENTOS.map((p) => (
                <option key={p} value={p} className="bg-bg">
                  {p}
                </option>
              ))}
            </select>
          </Field>
        </div>
        <Field label="Mais alguma coisa?" hint="Opcional">
          <textarea
            className={areaCls}
            value={f.obs}
            onChange={(e) => set("obs", e.target.value)}
            placeholder="Qualquer detalhe que ajude."
          />
        </Field>
      </Section>

      {error && (
        <p id="brief-error" role="alert" className="text-sm text-red-400">
          {error}
        </p>
      )}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          type="submit"
          className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-accent px-7 font-medium text-on-accent shadow-[0_10px_30px_-12px_rgba(59,110,246,0.55)] transition-all hover:bg-accent-hover active:translate-y-px active:scale-[0.99]"
        >
          Gerar meu briefing
          <ArrowRight size={18} weight="bold" />
        </button>
        <span className="text-sm text-text-faint">
          Gera um resumo pra você enviar — não publica nada.
        </span>
      </div>
    </form>
  );
}

/* ---------- helpers de UI ---------- */

function Section({
  step,
  title,
  intro,
  children,
}: {
  step: string;
  title: string;
  intro: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border-t border-line pt-8">
      <div className="flex items-baseline gap-3">
        <span className="font-mono text-xs text-accent">{step}</span>
        <h2 className="text-xl font-semibold tracking-tight text-text">{title}</h2>
      </div>
      <p className="mt-1.5 max-w-[60ch] text-sm text-text-muted">{intro}</p>
      <div className="mt-6 flex flex-col gap-5">{children}</div>
    </section>
  );
}

function Field({
  label,
  hint,
  required,
  children,
}: {
  label: string;
  hint?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="flex flex-col gap-2">
      <span className="flex items-center gap-2 text-sm font-medium text-text">
        {label}
        {required && <span className="text-accent">*</span>}
        {hint && <span className="font-normal text-text-faint">· {hint}</span>}
      </span>
      {children}
    </label>
  );
}

function ChipGroup({
  options,
  selected,
  onToggle,
}: {
  options: string[];
  selected: string[];
  onToggle: (o: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((o) => {
        const active = selected.includes(o);
        return (
          <button
            key={o}
            type="button"
            onClick={() => onToggle(o)}
            aria-pressed={active}
            className={`rounded-full border px-4 py-2 text-sm transition-all active:translate-y-px ${
              active
                ? "border-accent/50 bg-accent-soft text-text"
                : "border-line bg-white/[0.02] text-text-muted hover:border-line-strong hover:text-text"
            }`}
          >
            {o}
          </button>
        );
      })}
    </div>
  );
}
