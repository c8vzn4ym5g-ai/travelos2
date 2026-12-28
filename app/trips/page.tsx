import type { Metadata } from "next";
import {CategoryCatalog} from '@/components/category-catalog';
export const metadata: Metadata = { alternates: { canonical: "/trips" } };
export default function TripsPage(){return <CategoryCatalog category="trips"/>;}
