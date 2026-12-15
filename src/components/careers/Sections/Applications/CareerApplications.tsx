"use client";

import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, BriefcaseBusiness, Calculator, CheckCircle2, FileText, Headset, ShieldCheck, Upload, Wallet, X } from "lucide-react";
import { careerRoles, careerNotice, maxResumeBytes, type CareerRole } from "@/lib/careers";

const icons = { "auxiliar-administrativo": BriefcaseBusiness, "auxiliar-contabil": Calculator, "cobranca": Wallet, "recepcionista": Headset };
const fieldClass = "min-h-12 w-full rounded-xl border border-[#D8E8DB] bg-[#F8FAF8] px-4 py-3 text-sm text-[#0F1F17] outline-none placeholder:text-[#829287] focus:border-[#348B4C] focus:ring-2 focus:ring-[#348B4C]/20 select-text";

function formatPhone(value: string): string {
    const digits = value.replace(/\D/g, "").slice(0, 11);
    if (digits.length <= 2) return digits;
    const number = digits.slice(2);
    const prefixLength = number.length > 8 ? 5 : 4;
    return "(" + digits.slice(0, 2) + ") " + number.slice(0, prefixLength) + (number.length > prefixLength ? "-" + number.slice(prefixLength) : "");
}

export default function CareerApplications() {
    const [role, setRole] = useState<CareerRole["id"] | "">("");
    const [phone, setPhone] = useState("");
    const [resume, setResume] = useState<File | null>(null);
    const [fileError, setFileError] = useState("");
    const [validated, setValidated] = useState(false);
    const [checking, setChecking] = useState(false);
    const formRef = useRef<HTMLFormElement>(null);
    const fileRef = useRef<HTMLInputElement>(null);
    const revisionRef = useRef(0);
    const busyRef = useRef(false);

    function invalidate() {
        revisionRef.current += 1;
        setValidated(false);
    }

    function selectResume(event: ChangeEvent<HTMLInputElement>) {
        const file = event.currentTarget.files?.[0] ?? null;
        invalidate();
        setResume(file);
        const error = file && (!/\.pdf$/i.test(file.name) || (file.type !== "" && file.type !== "application/pdf")) ? "Selecione um arquivo PDF." : file && (file.size === 0 || file.size > maxResumeBytes) ? "O arquivo deve ter conteúdo e tamanho de até 5 MB." : "";
        event.currentTarget.setCustomValidity(error);
        setFileError(error);
    }

    function removeResume() {
        invalidate();
        if (fileRef.current) {
            fileRef.current.value = "";
            fileRef.current.setCustomValidity("");
            fileRef.current.focus();
        }
        setResume(null);
        setFileError("");
    }

    async function validateApplication() {
        const form = formRef.current;
        const file = fileRef.current?.files?.[0];
        if (busyRef.current || !form || !form.reportValidity() || !file) return;
        const revision = revisionRef.current;
        busyRef.current = true;
        setChecking(true);
        setValidated(false);
        try {
            const header = await file.slice(0, 5).text();
            if (revisionRef.current !== revision || fileRef.current?.files?.[0] !== file) return;
            if (header !== "%PDF-") {
                const error = "O conteúdo do arquivo não corresponde a um PDF.";
                setFileError(error);
                fileRef.current?.setCustomValidity(error);
                fileRef.current?.reportValidity();
                return;
            }
            if (form.reportValidity()) setValidated(true);
        } catch {
            if (revisionRef.current === revision) setFileError("Não foi possível ler o arquivo. Selecione outro PDF.");
        } finally {
            busyRef.current = false;
            setChecking(false);
        }
    }

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        void validateApplication();
    }

    return (
        <>
            <section id="vagas" aria-labelledby="career-roles-title" className="scroll-mt-24 bg-white px-4 py-16 sm:px-6 sm:py-24 lg:px-10">
                <div className="mx-auto w-full max-w-360">
                    <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] text-[#348B4C] uppercase"><span className="h-2 w-2 rounded-full bg-[#0BDA51]" /> Oportunidades profissionais</span>
                    <h2 id="career-roles-title" className="mt-4 text-3xl font-bold tracking-tight text-[#0F1F17] sm:text-4xl">Encontre sua <span className="text-[#348B4C]">próxima oportunidade.</span></h2>
                    <p className="mt-4 max-w-2xl text-base leading-8 text-[#647168]">Conheça as áreas e selecione a função de seu interesse para preencher o formulário.</p>
                    <p className="mt-4 rounded-xl border border-[#DFE8E0] bg-[#F6F9F6] p-4 text-sm leading-6 text-[#53675A]">{careerNotice}</p>
                    <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                        {careerRoles.map((item) => {
                            const Icon = icons[item.id];
                            return (
                                <article key={item.id} className="group flex h-full flex-col rounded-3xl border border-[#DFE8E0] bg-[#F8FAF8] p-6 transition-colors hover:border-[#B8D7BE] sm:p-7">
                                    <div className="flex h-13 w-13 items-center justify-center rounded-2xl bg-[#EAF6ED] text-[#348B4C]"><Icon size={25} strokeWidth={1.7} aria-hidden="true" /></div>
                                    <p className="mt-5 text-xs font-semibold text-[#348B4C]">{item.area}</p>
                                    <h3 className="mt-2 text-xl font-bold text-[#0F1F17]">{item.title}</h3>
                                    <p className="mt-3 text-sm leading-7 text-[#647168]">{item.description}</p>
                                    <Link href="#formulario-candidatura" onClick={() => { setRole(item.id); invalidate(); }} className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-bold text-[#348B4C] hover:text-[#1E3A2E]">Selecionar vaga <ArrowRight size={17} aria-hidden="true" className="transition-transform group-hover:translate-x-1 motion-reduce:transform-none" /></Link>
                                </article>
                            );
                        })}
                    </div>
                </div>
            </section>
            <section id="formulario-candidatura" aria-labelledby="application-title" className="scroll-mt-24 bg-[#F6F9F6] px-4 py-16 sm:px-6 sm:py-24 lg:px-10">
                <div className="mx-auto grid w-full max-w-360 gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:items-start lg:gap-14">
                    <div>
                        <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] text-[#348B4C] uppercase"><span className="h-2 w-2 rounded-full bg-[#0BDA51]" /> Seu próximo passo</span>
                        <h2 id="application-title" className="mt-4 text-3xl font-bold tracking-tight text-[#0F1F17] sm:text-4xl">Apresente seu <span className="text-[#348B4C]">perfil profissional.</span></h2>
                        <p className="mt-5 max-w-md text-base leading-8 text-[#647168]">Escolha a função desejada e prepare um currículo atualizado. Nesta versão, você pode testar o preenchimento e a seleção do documento.</p>
                        <div className="mt-8 rounded-2xl border border-[#DFE8E0] bg-white p-6">
                            <FileText size={25} className="text-[#348B4C]" aria-hidden="true" />
                            <h3 className="mt-4 font-bold text-[#1E3A2E]">Orientações para o currículo</h3>
                            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-7 text-[#647168]"><li>Utilize o formato PDF, de até 5 MB.</li><li>Priorize formação, experiências e competências relevantes.</li><li>Evite incluir CPF, RG, dados bancários ou documentos desnecessários.</li><li>Use somente informações e arquivos fictícios nesta demonstração.</li></ul>
                        </div>
                    </div>
                    <div className="rounded-3xl border border-[#DFE8E0] bg-white p-5 shadow-sm sm:p-9">
                        <h3 className="text-2xl font-bold tracking-tight text-[#0F1F17]">Formulário de candidatura</h3>
                        <p className="mt-2 text-sm leading-7 text-[#647168]">Os campos marcados com * são obrigatórios para a validação.</p>
                        <div id="career-preview-note" className="mt-5 flex items-start gap-3 rounded-xl border border-[#D8E8DB] bg-[#F6F9F6] p-4 text-sm leading-6 text-[#53675A]"><ShieldCheck size={20} className="mt-0.5 shrink-0 text-[#348B4C]" aria-hidden="true" /><p>Ambiente demonstrativo. Nenhum currículo ou dado será enviado ao servidor. Consulte a <Link href="/politica-de-privacidade" className="font-semibold text-[#348B4C] underline underline-offset-2">Política de Privacidade</Link>.</p></div>
                        <form ref={formRef} method="post" aria-describedby="career-preview-note" onSubmit={handleSubmit} onChange={invalidate} className="mt-7 grid gap-5 sm:grid-cols-2">
                            <div className="sm:col-span-2"><label htmlFor="career-name" className="mb-2 block text-sm font-semibold text-[#1E3A2E]">Nome completo *</label><input id="career-name" type="text" required minLength={3} maxLength={120} autoComplete="off" placeholder="Digite seu nome completo" className={fieldClass} /></div>
                            <div><label htmlFor="career-email" className="mb-2 block text-sm font-semibold text-[#1E3A2E]">E-mail *</label><input id="career-email" type="email" required maxLength={160} autoComplete="off" placeholder="seuemail@exemplo.com" className={fieldClass} /></div>
                            <div><label htmlFor="career-phone" className="mb-2 block text-sm font-semibold text-[#1E3A2E]">Telefone / WhatsApp *</label><input id="career-phone" type="tel" inputMode="tel" required minLength={14} maxLength={15} autoComplete="off" value={phone} onChange={(event) => setPhone(formatPhone(event.target.value))} placeholder="(85) 99999-9999" className={fieldClass} /></div>
                            <div className="sm:col-span-2"><label htmlFor="career-role" className="mb-2 block text-sm font-semibold text-[#1E3A2E]">Vaga de interesse *</label><select id="career-role" required value={role} onChange={(event) => setRole(event.target.value as CareerRole["id"] | "")} className={fieldClass}><option value="" disabled>Selecione a vaga</option>{careerRoles.map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}</select></div>
                            <div className="sm:col-span-2"><label htmlFor="career-message" className="mb-2 block text-sm font-semibold text-[#1E3A2E]">Apresentação profissional (opcional)</label><textarea id="career-message" rows={4} maxLength={1500} placeholder="Conte um pouco sobre suas experiências e interesses..." className={fieldClass + " resize-y"} /></div>
                            <div className="sm:col-span-2">
                                <label htmlFor="career-resume" className="mb-2 block text-sm font-semibold text-[#1E3A2E]">Currículo em PDF *</label>
                                <div className="rounded-2xl border border-dashed border-[#B8D7BE] bg-[#F6F9F6] p-5">
                                    <Upload size={24} className="mb-3 text-[#348B4C]" aria-hidden="true" />
                                    <input ref={fileRef} id="career-resume" type="file" accept=".pdf,application/pdf" required onChange={selectResume} aria-describedby="career-file-hint" aria-invalid={!!fileError} className="block w-full cursor-pointer rounded-lg text-sm text-[#53675A] file:mr-3 file:cursor-pointer file:rounded-lg file:border-0 file:bg-[#1E3A2E] file:px-4 file:py-2.5 file:text-sm file:font-semibold file:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#348B4C]" />
                                    <p id="career-file-hint" className="mt-3 text-xs text-[#647168]">Formato PDF • máximo de 5 MB • um arquivo</p>
                                    {resume && <div className="mt-4 flex items-center gap-3 rounded-xl border border-[#DFE8E0] bg-white p-3"><FileText size={20} className="shrink-0 text-[#348B4C]" aria-hidden="true" /><span className="min-w-0 flex-1 break-all text-sm text-[#53675A]">{resume.name}</span><button type="button" onClick={removeResume} aria-label="Remover currículo selecionado" className="shrink-0 cursor-pointer rounded-lg p-2 hover:bg-[#EAF6ED]"><X size={18} aria-hidden="true" /></button></div>}
                                    {fileError && <p role="alert" className="mt-3 text-sm font-medium text-red-700">{fileError}</p>}
                                </div>
                            </div>
                            <div className="sm:col-span-2">
                                <button type="button" disabled={checking} onClick={() => void validateApplication()} className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-3 rounded-xl bg-[#1E3A2E] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#2E7D45] disabled:cursor-not-allowed disabled:opacity-60">{checking ? "Validando..." : "Validar candidatura"} <ArrowRight size={18} aria-hidden="true" /></button>
                                {validated && <p role="status" className="mt-4 flex items-start gap-2 rounded-xl bg-[#EAF6ED] p-4 text-sm leading-6 text-[#1E3A2E]"><CheckCircle2 size={19} className="mt-0.5 shrink-0 text-[#348B4C]" aria-hidden="true" /> Dados e formato do arquivo validados localmente. Nenhuma candidatura foi enviada.</p>}
                            </div>
                        </form>
                    </div>
                </div>
            </section>
        </>
    );
}
