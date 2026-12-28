import type { Metadata } from "next";
import {NoteWorkspace} from '@/components/note-workspace';
export async function generateMetadata({params}:{params:Promise<{slug:string}>}): Promise<Metadata> {
 const {slug}=await params;
 return { alternates: { canonical: `/coffee/${slug}` } };
}
export default async function NoteArticlePage({params,searchParams}:{params:Promise<{slug:string}>;searchParams:Promise<{id?:string;mode?:string}>}){
 const [{slug},query]=await Promise.all([params,searchParams]);
 return <NoteWorkspace category="coffee" slug={slug} id={query.id} initialMode={query.mode==='edit'?'edit':'public'} />;
}
