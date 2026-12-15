"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { Activity, ArrowLeft, ArrowRight, BarChart3, BriefcaseBusiness, Building2, CheckCircle2, ChevronDown, CircleDollarSign, Eye, FileText, Globe, LayoutDashboard, LockKeyhole, LogOut, Mail, MessageCircle, MousePointerClick, Search, ShieldCheck, TrendingUp, Users, X } from "lucide-react";
import { developments, developmentMunicipalityCount } from "@/lib/developments";
import { demoMessages, demoPageShares, demoChannels, demoSales, getDemoMetrics, type DemoMessage, type MailStatus, type Period } from "@/lib/admin-demo";

type Tab = "overview" | "traffic" | "sales" | "inbox" | "catalog";
const navigation = [
    { id: "overview", label: "Visão geral", icon: LayoutDashboard },
    { id: "traffic", label: "Movimentações", icon: Activity },
    { id: "sales", label: "Vendas", icon: CircleDollarSign },
    { id: "inbox", label: "Caixa de entrada", icon: Mail },
    { id: "catalog", label: "Empreendimentos", icon: Building2 },
] as const;
const number = (value: number) => value.toLocaleString("pt-BR");
const currency = (value: number) => value.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
const statusClass = (status: string) => status === "Novo" || status === "Proposta" ? "bg-amber-50 text-amber-800" : status === "Concluído" || status === "Concluída" ? "bg-emerald-50 text-emerald-800" : "bg-blue-50 text-blue-800";
const card = "rounded-2xl border border-[#DFE8E0] bg-white p-5 shadow-sm sm:p-6";
const button = "inline-flex min-h-10 cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#D8E8DB] bg-white px-4 py-2 text-sm font-semibold text-[#1E3A2E] transition-colors hover:bg-[#EAF6ED]";

function Metric({ label, value, detail, icon }: { label: string; value: string; detail: string; icon: ReactNode }) {
    return <article className={card}><div className="flex items-start justify-between gap-3"><p className="text-sm font-medium text-[#647168]">{label}</p><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF6ED] text-[#348B4C]">{icon}</span></div><p className="mt-4 break-words text-2xl font-bold tracking-tight text-[#0F1F17] sm:text-3xl">{value}</p><p className="mt-2 text-xs leading-5 text-[#647168]">{detail}</p></article>;
}

function Chart({ title, subtitle, labels, values, format = number }: { title: string; subtitle: string; labels: string[]; values: number[]; format?: (value: number) => string }) {
    const max = Math.max(1, ...values);
    return (
        <section className={card}>
            <h2 className="text-lg font-bold text-[#0F1F17]">{title}</h2><p className="mt-1 text-sm text-[#647168]">{subtitle}</p>
            <div className="mt-6 flex h-48 items-end gap-2 border-b border-[#DFE8E0] sm:gap-4" aria-hidden="true">
                {values.map((value, index) => <div key={labels[index]} className="group flex h-full min-w-0 flex-1 flex-col justify-end"><div title={format(value)} className="relative mx-auto w-full max-w-14 rounded-t-lg bg-[#348B4C] transition-colors hover:bg-[#1E3A2E]" style={{ height: (value / max * 88) + "%", minHeight: value ? "5px" : "0px" }}><span className="absolute -top-6 left-1/2 hidden -translate-x-1/2 whitespace-nowrap text-[10px] font-semibold text-[#1E3A2E] group-hover:block">{format(value)}</span></div></div>)}
            </div>
            <div className="mt-3 flex gap-2 sm:gap-4">{labels.map((label) => <span key={label} className="min-w-0 flex-1 text-center text-[10px] leading-4 text-[#647168]">{label}</span>)}</div>
            <details className="mt-5 rounded-lg bg-[#F6F9F6] p-3 text-xs text-[#53675A]"><summary className="cursor-pointer font-semibold">Ver valores do gráfico</summary><dl className="mt-3 space-y-2">{labels.map((label, index) => <div key={label} className="flex justify-between gap-3"><dt>{label}</dt><dd className="font-bold">{format(values[index])}</dd></div>)}</dl></details>
        </section>
    );
}

function Distribution({ title, rows }: { title: string; rows: { label: string; value: number; detail: string }[] }) {
    const max = Math.max(1, ...rows.map((row) => row.value));
    return <section className={card}><h2 className="text-lg font-bold text-[#0F1F17]">{title}</h2><div className="mt-6 space-y-5">{rows.map((row) => <div key={row.label}><div className="mb-2 flex justify-between gap-2 text-sm"><span className="font-medium text-[#53675A]">{row.label}</span><span className="font-bold text-[#1E3A2E]">{row.detail}</span></div><div aria-hidden="true" className="h-2 overflow-hidden rounded-full bg-[#EAF6ED]"><div className="h-full rounded-full bg-[#348B4C]" style={{ width: row.value / max * 100 + "%" }} /></div></div>)}</div></section>;
}

export default function AdminDemo() {
    const [entered, setEntered] = useState(false);
    const [password, setPassword] = useState("");
    const [passwordError, setPasswordError] = useState(false);
    const [tab, setTab] = useState<Tab>("overview");
    const [period, setPeriod] = useState<Period>("30");
    const [messages, setMessages] = useState(demoMessages);
    const [category, setCategory] = useState<"all" | "comercial" | "rh">("all");
    const [status, setStatus] = useState<"all" | MailStatus>("all");
    const [query, setQuery] = useState("");
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const metrics = getDemoMetrics(period);
    const unread = messages.filter((item) => item.status === "Novo").length;
    const selected = messages.find((item) => item.id === selectedId);
    const filtered = messages.filter((item) => (category === "all" || item.category === category) && (status === "all" || item.status === status) && (item.name + " " + item.subject + " " + item.email).toLocaleLowerCase("pt-BR").includes(query.trim().toLocaleLowerCase("pt-BR")));
    const pageRows = demoPageShares.map((item) => ({ label: item.label, value: item.share, detail: number(Math.round(metrics.totalViews * item.share / 100)) + " visitas" }));
    const channelRows = demoChannels.map((item) => ({ label: item.label, value: item.share, detail: item.share + "%" }));

    function openMessage(item: DemoMessage) {
        setSelectedId(item.id);
        if (item.status === "Novo") setMessages((current) => current.map((message) => message.id === item.id ? { ...message, status: "Em análise" } : message));
    }

    function changeTab(value: Tab) {
        setTab(value);
        setSelectedId(null);
    }

    function enterDemo(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        if (password !== "moura.online") {
            setPasswordError(true);
            return;
        }
        setPassword("");
        setPasswordError(false);
        setEntered(true);
    }

    function exitDemo() {
        setEntered(false);
        setPassword("");
        setPasswordError(false);
        setTab("overview");
        setPeriod("30");
        setMessages(demoMessages);
        setCategory("all");
        setStatus("all");
        setQuery("");
        setSelectedId(null);
    }

    if (!entered) return (
        <div className="flex min-h-dvh items-center justify-center bg-[#0F1F17] px-4 py-12">
            <section className="w-full max-w-md rounded-3xl border border-white/10 bg-white p-7 shadow-2xl sm:p-10">
                <Link href="/" className="inline-flex items-center gap-2 text-sm font-medium text-[#647168] hover:text-[#1E3A2E]"><ArrowLeft size={17} aria-hidden="true" /> Voltar ao site</Link>
                <Image src="/images/LogotipoMoura.png" alt="Moura Urbanismo" width={190} height={70} className="mx-auto mt-9 h-auto w-44 object-contain" />
                <div className="mx-auto mt-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAF6ED] text-[#348B4C]"><LockKeyhole size={26} aria-hidden="true" /></div>
                <h1 className="mt-5 text-center text-2xl font-bold tracking-tight text-[#0F1F17]">Área administrativa</h1>
                <p className="mt-3 text-center text-sm leading-7 text-[#647168]">Conheça o protótipo da central de gestão digital da Moura.</p>
                <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#D8E8DB] bg-[#F6F9F6] p-4 text-xs leading-6 text-[#53675A]"><ShieldCheck size={20} className="mt-0.5 shrink-0 text-[#348B4C]" aria-hidden="true" /><p>Acesso demonstrativo com senha de teste, validada apenas no navegador. Não é autenticação real. Todos os indicadores, vendas e mensagens são fictícios.</p></div>
                <form onSubmit={enterDemo} className="mt-7 space-y-4">
                    <div>
                        <label htmlFor="admin-demo-password" className="mb-2 block text-sm font-semibold text-[#1E3A2E]">Senha de acesso</label>
                        <input id="admin-demo-password" type="password" value={password} onChange={(event) => { setPassword(event.target.value); setPasswordError(false); }} required maxLength={100} autoComplete="off" placeholder="Digite a senha de teste" aria-invalid={passwordError} aria-describedby={passwordError ? "admin-demo-error" : undefined} className="min-h-12 w-full rounded-xl border border-[#D8E8DB] bg-[#F8FAF8] px-4 py-3 text-sm text-[#0F1F17] outline-none focus:border-[#348B4C] focus:ring-2 focus:ring-[#348B4C]/20 select-text" />
                        {passwordError && <p id="admin-demo-error" role="alert" className="mt-2 text-sm text-red-700">Senha incorreta. Tente novamente.</p>}
                    </div>
                    <button type="submit" className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-3 rounded-xl bg-[#1E3A2E] px-5 py-3 text-sm font-bold text-white hover:bg-[#2E7D45]">Entrar no painel <ArrowRight size={18} aria-hidden="true" /></button>
                </form>
                <p className="mt-5 text-center text-xs text-[#647168]">Autenticação e permissões serão integradas posteriormente.</p>
            </section>
        </div>
    );

    return (
        <div className="min-h-dvh bg-[#F6F9F6] text-[#0F1F17] lg:grid lg:grid-cols-[250px_minmax(0,1fr)]">
            <aside className="bg-[#0F1F17] p-4 text-white lg:sticky lg:top-0 lg:flex lg:h-dvh lg:flex-col lg:p-5">
                <div className="flex items-center justify-between gap-4 lg:block"><Image src="/images/LogotipoMoura.png" alt="Moura Urbanismo" width={170} height={64} className="h-auto w-36 object-contain brightness-0 invert" /><button type="button" onClick={exitDemo} className="inline-flex items-center gap-2 rounded-lg p-2 text-xs text-white/80 hover:bg-white/10 lg:hidden"><LogOut size={17} aria-hidden="true" /> Sair</button></div>
                <p className="mt-5 text-[10px] font-bold tracking-[0.16em] text-[#7DE49A] uppercase">Gestão digital · Demo</p>
                <nav aria-label="Módulos administrativos" className="mt-4 flex gap-2 overflow-x-auto lg:flex-col">
                    {navigation.map(({ id, label, icon: Icon }) => <button key={id} type="button" aria-current={tab === id ? "page" : undefined} onClick={() => changeTab(id)} className={"flex min-h-11 shrink-0 cursor-pointer items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-semibold transition-colors " + (tab === id ? "bg-[#0BDA51] text-[#0F1F17]" : "text-white/75 hover:bg-white/10")}><Icon size={19} aria-hidden="true" />{label}{id === "inbox" && unread > 0 && <span className="ml-auto rounded-full bg-white/20 px-2 py-0.5 text-xs">{unread}</span>}</button>)}
                </nav>
                <div className="mt-auto hidden space-y-3 pt-8 lg:block"><p className="rounded-xl border border-white/10 bg-white/5 p-4 text-xs leading-6 text-white/65">Acesso demonstrativo<br />Sem conexão com banco de dados</p><Link href="/" className="flex items-center gap-3 rounded-xl p-3 text-sm text-white/80 hover:bg-white/10"><Globe size={18} aria-hidden="true" /> Ver site institucional</Link><button type="button" onClick={exitDemo} className="flex w-full cursor-pointer items-center gap-3 rounded-xl p-3 text-sm text-white/80 hover:bg-white/10"><LogOut size={18} aria-hidden="true" /> Sair da demonstração</button></div>
            </aside>

            <div className="min-w-0">
                <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DFE8E0] bg-white px-4 py-4 sm:px-8">
                    <div><p className="text-xs font-medium text-[#647168]">Moura Urbanismo / Administração</p><h1 className="mt-1 text-xl font-bold sm:text-2xl">{navigation.find((item) => item.id === tab)?.label}</h1></div>
                    <div className="flex items-center gap-3"><Link href="/" className="text-xs font-semibold text-[#348B4C] lg:hidden">Ver site</Link><span className="rounded-full bg-[#EAF6ED] px-3 py-1.5 text-xs font-semibold text-[#1E3A2E]">Administrador demo</span></div>
                </header>
                <div className="mx-auto w-full max-w-[1600px] space-y-6 p-4 sm:p-8">
                    <div className="flex items-start gap-3 rounded-xl border border-[#D8E8DB] bg-white p-4 text-sm leading-6 text-[#53675A]"><ShieldCheck size={21} className="mt-0.5 shrink-0 text-[#348B4C]" aria-hidden="true" /><p><strong className="text-[#1E3A2E]">Ambiente demonstrativo.</strong> Dados de navegação, mensagens e vendas são simulados; alterações na caixa de entrada ficam somente nesta sessão. O catálogo utiliza informações já presentes no site.</p></div>
                    {["overview", "traffic", "sales"].includes(tab) && <div className="flex flex-wrap items-center justify-between gap-4"><div><h2 className="text-xl font-bold">{tab === "overview" ? "Acompanhe os principais indicadores" : tab === "traffic" ? "Desempenho do site" : "Desempenho comercial"}</h2><p className="mt-1 text-sm text-[#647168]">Período ilustrativo encerrado em 15/12/2026</p></div><label className="relative flex items-center gap-2 text-sm font-medium text-[#53675A]">Período<select value={period} onChange={(event) => setPeriod(event.target.value as Period)} className="appearance-none rounded-xl border border-[#D8E8DB] bg-white py-3 pl-4 pr-9 text-sm font-semibold text-[#1E3A2E]"><option value="7">Últimos 7 dias</option><option value="30">Últimos 30 dias</option><option value="90">Últimos 90 dias</option></select><ChevronDown size={16} className="pointer-events-none absolute right-3" aria-hidden="true" /></label></div>}

                    {tab === "overview" && <>
                        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                            <Metric label="Visualizações" value={number(metrics.totalViews)} detail={number(metrics.visitors) + " visitantes simulados"} icon={<Eye size={21} />} />
                            <Metric label="Contatos comerciais" value={number(metrics.leads)} detail={number(metrics.whatsapp) + " cliques no WhatsApp"} icon={<MousePointerClick size={21} />} />
                            <Metric label="Vendas concluídas" value={number(metrics.totalSales)} detail="Contratos de exemplo no período" icon={<TrendingUp size={21} />} />
                            <Metric label="Valor das vendas" value={currency(metrics.totalRevenue)} detail="Valor contratado simulado" icon={<CircleDollarSign size={21} />} />
                        </div>
                        <div className="grid gap-5 xl:grid-cols-2"><Chart title="Movimentações do site" subtitle="Visualizações por intervalo" labels={metrics.labels} values={metrics.views} /><Chart title="Evolução das vendas" subtitle="Lotes vendidos por intervalo" labels={metrics.labels} values={metrics.sales} /></div>
                        <div className="grid gap-5 xl:grid-cols-2"><Distribution title="Páginas mais visitadas" rows={pageRows} /><section className={card}><div className="flex flex-wrap items-center justify-between gap-3"><h2 className="text-lg font-bold">Mensagens recentes</h2><button type="button" onClick={() => changeTab("inbox")} className="text-sm font-semibold text-[#348B4C] hover:underline">Ver caixa de entrada</button></div><div className="mt-3 divide-y divide-[#E8EEE9]">{messages.slice(0, 4).map((item) => <button key={item.id} type="button" onClick={() => { setCategory("all"); setStatus("all"); setQuery(""); setTab("inbox"); openMessage(item); }} className="flex w-full cursor-pointer items-center gap-3 py-4 text-left"><span className="rounded-lg bg-[#EAF6ED] p-2 text-[#348B4C]">{item.category === "rh" ? <BriefcaseBusiness size={18} /> : <Mail size={18} />}</span><span className="min-w-0 flex-1"><span className="block truncate text-sm font-semibold">{item.subject}</span><span className="block text-xs text-[#647168]">{item.date}</span></span><span className={"rounded-full px-2 py-1 text-xs " + statusClass(item.status)}>{item.status}</span></button>)}</div></section></div>
                    </>}

                    {tab === "traffic" && <>
                        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"><Metric label="Visitantes" value={number(metrics.visitors)} detail="Pessoas distintas simuladas" icon={<Users size={21} />} /><Metric label="Visualizações" value={number(metrics.totalViews)} detail="Total de páginas visualizadas" icon={<Eye size={21} />} /><Metric label="Cliques no WhatsApp" value={number(metrics.whatsapp)} detail="Interesse nos canais de atendimento" icon={<MousePointerClick size={21} />} /><Metric label="Interações com a MIA" value={number(metrics.mia)} detail="Mensagens simuladas" icon={<MessageCircle size={21} />} /></div>
                        <Chart title="Evolução de visualizações" subtitle="Acessos ao longo do período" labels={metrics.labels} values={metrics.views} />
                        <div className="grid gap-5 xl:grid-cols-2"><Distribution title="Páginas mais visitadas" rows={pageRows} /><Distribution title="Origem dos visitantes" rows={channelRows} /></div>
                    </>}

                    {tab === "sales" && <>
                        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"><Metric label="Lotes vendidos" value={number(metrics.totalSales)} detail="Vendas concluídas simuladas" icon={<Building2 size={21} />} /><Metric label="Valor contratado" value={currency(metrics.totalRevenue)} detail="Não representa receita recebida" icon={<CircleDollarSign size={21} />} /><Metric label="Ticket médio" value={currency(metrics.averageSale)} detail="Valor médio por venda" icon={<BarChart3 size={21} />} /><Metric label="Vendas / contatos" value={metrics.conversion.toFixed(1).replace(".", ",") + "%"} detail="Razão ilustrativa, sem atribuição real" icon={<TrendingUp size={21} />} /></div>
                        <div className="grid gap-5 xl:grid-cols-2"><Chart title="Volume de vendas" subtitle="Lotes vendidos" labels={metrics.labels} values={metrics.sales} /><Chart title="Valor contratado" subtitle="Valores em reais" labels={metrics.labels} values={metrics.revenue} format={currency} /></div>
                        <section className={card}><h2 className="text-lg font-bold">Negociações recentes</h2><p className="mt-2 text-sm text-[#647168]">Registros de exemplo, independentes do filtro de período.</p><div className="mt-5 overflow-x-auto"><table className="w-full min-w-[620px] text-left text-sm"><thead className="border-b border-[#DFE8E0] text-xs text-[#647168]"><tr>{["Empreendimento", "Lote", "Valor", "Status", "Data"].map((label) => <th key={label} scope="col" className="px-3 py-3 font-semibold">{label}</th>)}</tr></thead><tbody className="divide-y divide-[#E8EEE9]">{demoSales.map((item) => <tr key={item.id}><td className="px-3 py-4 font-semibold">{item.development}</td><td className="px-3 py-4 text-[#647168]">{item.lot}</td><td className="px-3 py-4">{currency(item.value)}</td><td className="px-3 py-4"><span className={"rounded-full px-3 py-1 text-xs " + statusClass(item.status)}>{item.status}</span></td><td className="px-3 py-4 text-[#647168]">{item.date}</td></tr>)}</tbody></table></div></section>
                    </>}

                    {tab === "inbox" && <>
                        <div className="grid gap-4 sm:grid-cols-3"><Metric label="Mensagens de exemplo" value={number(messages.length)} detail="Comercial e recrutamento" icon={<Mail size={21} />} /><Metric label="Novas mensagens" value={number(unread)} detail="Ainda não abertas" icon={<MessageCircle size={21} />} /><Metric label="Concluídas" value={number(messages.filter((item) => item.status === "Concluído").length)} detail="Status desta sessão" icon={<CheckCircle2 size={21} />} /></div>
                        <section className={card}><div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="text-lg font-bold">Central de e-mails</h2><p className="mt-1 text-sm text-[#647168]">Amostras de mensagens dos formulários de contato e candidatura. Não conectada ao Outlook.</p></div></div>
                            <div className="mt-5 flex flex-wrap gap-2">{([{ id: "all", label: "Todas" }, { id: "comercial", label: "Compra de lotes" }, { id: "rh", label: "Empregos" }] as const).map((item) => <button key={item.id} type="button" aria-pressed={category === item.id} onClick={() => { setCategory(item.id); setSelectedId(null); }} className={button + (category === item.id ? " border-[#348B4C] bg-[#EAF6ED]" : "")}>{item.label}</button>)}</div>
                            <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_auto]"><label className="relative"><span className="sr-only">Buscar mensagens</span><Search size={18} className="pointer-events-none absolute left-3 top-3 text-[#647168]" aria-hidden="true" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Buscar assunto ou remetente" className="min-h-11 w-full rounded-xl border border-[#D8E8DB] bg-[#F8FAF8] py-2 pl-10 pr-3 text-sm select-text" /></label><label><span className="sr-only">Filtrar por status</span><select value={status} onChange={(event) => { setStatus(event.target.value as "all" | MailStatus); setSelectedId(null); }} className="min-h-11 w-full rounded-xl border border-[#D8E8DB] bg-white px-3 text-sm"><option value="all">Todos os status</option><option>Novo</option><option>Em análise</option><option>Concluído</option></select></label></div>
                            <div className={"mt-5 grid gap-5 " + (selected ? "xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]" : "")}><div className="divide-y divide-[#E8EEE9] rounded-xl border border-[#DFE8E0]">{filtered.length ? filtered.map((item) => <button key={item.id} type="button" onClick={() => openMessage(item)} className={"flex w-full cursor-pointer items-start gap-3 p-4 text-left transition-colors hover:bg-[#F6F9F6] " + (selectedId === item.id ? "bg-[#EAF6ED]" : "")}><span className="mt-1 rounded-lg bg-[#EAF6ED] p-2 text-[#348B4C]">{item.category === "rh" ? <BriefcaseBusiness size={18} /> : <Mail size={18} />}</span><span className="min-w-0 flex-1"><span className="block break-words text-sm font-bold">{item.subject}</span><span className="mt-1 block text-xs text-[#647168]">{item.name} · {item.date}</span><span className="mt-1 block text-xs text-[#647168]">{item.category === "rh" ? "Recrutamento" : "Comercial"}</span></span><span className={"shrink-0 rounded-full px-2 py-1 text-[10px] " + statusClass(item.status)}>{item.status}</span></button>) : <p className="p-6 text-sm text-[#647168]">Nenhuma mensagem encontrada.</p>}</div>
                            {selected && <article aria-label="Detalhes da mensagem" className="min-w-0 rounded-xl border border-[#DFE8E0] bg-[#F8FAF8] p-5"><div className="flex items-start justify-between gap-3"><h3 className="text-lg font-bold">{selected.subject}</h3><button type="button" onClick={() => setSelectedId(null)} aria-label="Fechar mensagem" className="rounded-lg p-2 hover:bg-[#EAF6ED]"><X size={18} /></button></div><p className="mt-4 text-xs text-[#647168]">Remetente fictício</p><p className="mt-1 break-all text-sm font-semibold">{selected.name}</p><p className="mt-1 break-all text-sm text-[#647168] select-text">{selected.email}</p><p className="mt-4 whitespace-pre-wrap text-sm leading-7 text-[#53675A] select-text">{selected.preview}</p>{selected.resume && <div className="mt-5 flex items-center gap-3 rounded-lg border border-[#DFE8E0] bg-white p-3 text-sm"><FileText size={20} className="shrink-0 text-[#348B4C]" aria-hidden="true" /><div><p className="font-semibold">{selected.resume}</p><p className="text-xs text-[#647168]">Anexo ilustrativo; nenhum arquivo armazenado.</p></div></div>}<div className="mt-6 flex flex-wrap gap-2"><button type="button" onClick={() => setMessages((current) => current.map((item) => item.id === selected.id ? { ...item, status: "Concluído" } : item))} className={button}><CheckCircle2 size={17} aria-hidden="true" /> Marcar concluído</button><button type="button" onClick={() => setMessages((current) => current.map((item) => item.id === selected.id ? { ...item, status: "Novo" } : item))} className={button}>Marcar novo</button></div></article>}</div>
                        </section>
                    </>}

                    {tab === "catalog" && <>
                        <div className="grid gap-4 sm:grid-cols-2"><Metric label="Empreendimentos no catálogo" value={number(developments.length)} detail="Dados existentes no site" icon={<Building2 size={21} />} /><Metric label="Municípios" value={number(developmentMunicipalityCount)} detail="Abrangência do catálogo" icon={<Globe size={21} />} /></div>
                        <section className={card}><div className="flex flex-wrap items-center justify-between gap-4"><div><h2 className="text-lg font-bold">Catálogo atual</h2><p className="mt-1 text-sm text-[#647168]">Somente leitura. Edição será habilitada com autorização e banco de dados.</p></div><Link href="/development" className={button}>Ver catálogo público <ArrowRight size={17} /></Link></div><div className="mt-5 overflow-x-auto"><table className="w-full min-w-[580px] text-left text-sm"><thead className="border-b border-[#DFE8E0] text-xs text-[#647168]"><tr>{["Empreendimento", "Município", "Região", "Categoria"].map((label) => <th key={label} scope="col" className="px-3 py-3">{label}</th>)}</tr></thead><tbody className="divide-y divide-[#E8EEE9]">{developments.map((item) => <tr key={item.id}><td className="px-3 py-4 font-semibold">{item.name}</td><td className="px-3 py-4 text-[#647168]">{item.municipality}</td><td className="px-3 py-4 text-[#647168]">{item.region}</td><td className="px-3 py-4 text-[#647168]">{item.category}</td></tr>)}</tbody></table></div></section>
                    </>}
                    <footer className="border-t border-[#DFE8E0] pt-5 text-center text-xs leading-6 text-[#647168]">Moura Urbanismo · Protótipo administrativo · Nenhuma integração operacional ativa</footer>
                </div>
            </div>
        </div>
    );
}
