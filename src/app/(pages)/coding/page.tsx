import AtWork from "@/app/(pages)/coding/components/AtWork/AtWork";
import Hero from "@/app/(pages)/coding/components/Hero/Hero";
import OnMyOwn from "@/app/(pages)/coding/components/OnMyOwn/OnMyOwn";

export default function Coding() {

    return (
        <div className="flex flex-col w-full h-screen justify-between gap-4">
            <Hero />
            <AtWork />
            <OnMyOwn />
        </div>
    );
}
