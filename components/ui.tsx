"use client";
import { ReactNode } from "react";
export const StatCard=({label,value}:{label:string;value:string|number})=><div className="rounded-xl border bg-white p-4 shadow-sm"><p className="text-xs text-slate-500">{label}</p><p className="text-2xl font-semibold">{value}</p></div>;
export const SectionHeader=({id,title,description}:{id:string;title:string;description?:string})=><div id={id} className="mb-3"><h2 className="text-xl font-semibold">{title}</h2>{description&&<p className="text-sm text-slate-500">{description}</p>}</div>;
export const ReadOnlyBadge=()=> <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-800">Read-only dashboard</span>;
export const Card=({children}:{children:ReactNode})=><div className="rounded-xl border bg-white p-4 shadow-sm">{children}</div>;
