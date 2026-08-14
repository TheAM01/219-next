import { Metadata } from "next";
import CounterPageClient from "./CounterPageClient";

type CounterPageProps = {
    params: Promise<{ initialValue: string }>
}

export async function generateMetadata({ params }: CounterPageProps): Promise<Metadata> {
    const { initialValue } = await params;
    return {
        title: `Counter from ${initialValue}`
    }
}

export default async function CounterPage({ params }: CounterPageProps) {

    const { initialValue } = await params;

    console.log(initialValue);

    return <CounterPageClient initialValue={parseInt(initialValue)} />

}