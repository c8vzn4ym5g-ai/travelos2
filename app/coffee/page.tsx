import type { Metadata } from "next";
import {CategoryCatalog} from '@/components/category-catalog';
export const metadata: Metadata = { alternates: { canonical: "/coffee" } };
export default function CoffeePage(){return <CategoryCatalog category="coffee"/>;}
