import { monthlyContents } from "@/src/data/monthly";

type MonthlyCarouselProps = {
    month: string
}

export default function MonthlyCarousel({ month }: MonthlyCarouselProps) {
    
    const carousel = [];
    for (let i = 0; i < monthlyContents.length; i++ ){
        carousel.push(
            <button className="bg-pink rounded-xl text-primary text-2xl p-2 ">
                {month[i]}
            </button>
        )
    }

    return (
        <>
            {carousel}
        </>
    )
}
