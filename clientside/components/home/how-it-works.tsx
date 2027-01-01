"use client";

import { UserPlus, UserCircle, SlidersHorizontal, PaperPlaneTilt, Heart } from "@phosphor-icons/react";

const steps = [
  { title:"Register", detail:"Create your account in a few simple steps and join a community built around meaningful connections.", icon:UserPlus },
  { title:"Create profile", detail:"Share your interests, values and the qualities that make you who you are.", icon:UserCircle },
  { title:"Filter partner", detail:"Explore profiles and refine your search around the preferences that matter to you.", icon:SlidersHorizontal },
  { title:"Submit proposal", detail:"When someone feels right, take the first step and express your interest.", icon:PaperPlaneTilt },
  { title:"Accept proposal", detail:"Start a conversation and discover whether your stories are meant to grow together.", icon:Heart },
];

export default function HowItWorks() {
  return <section className="bg-[#f5f2ec] px-6 py-20"><div className="mx-auto max-w-[900px]"><div className="mb-14 text-center"><p className="text-[9px] font-bold uppercase tracking-[.3em] text-[var(--terracotta)]">Simple steps, meaningful beginnings</p><h2 className="mt-3 font-[family-name:var(--font-display)] text-4xl md:text-5xl">How it works</h2></div><div className="relative"><div className="absolute bottom-8 left-[19px] top-8 w-px bg-[var(--sage)] md:left-1/2" />{steps.map(({title,detail,icon:Icon},i)=><div key={title} className={`relative mb-10 flex items-start gap-6 last:mb-0 md:w-1/2 ${i%2===0?"md:pr-14":"md:ml-auto md:flex-row-reverse md:pl-14"}`}><div className="relative z-10 grid size-10 shrink-0 place-items-center rounded-full border border-[var(--terracotta)] bg-[var(--ivory)] text-[var(--terracotta)]"><Icon size={18} /></div><div className={i%2===0?"md:text-right":""}><p className="text-[9px] font-bold uppercase tracking-[.2em] text-[var(--terracotta)]">Step 0{i+1}</p><h3 className="mt-1 font-[family-name:var(--font-display)] text-2xl">{title}</h3><p className="mt-2 text-xs leading-6 text-[var(--muted)]">{detail}</p></div></div>)}</div></div></section>;
}
