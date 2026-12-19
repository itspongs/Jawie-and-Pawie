import { monthlyContents } from "@/src/data/monthly";

type MonthlyCarouselProps = {
    month: string
}

export default function MonthlyCarousel({ month }: MonthlyCarouselProps) {
    return (
        <div className="relative flex gap-3 h-[50px] w-max my-3 mx-4">
            {monthlyContents.map((item) => (
                <div
                    key={item.month}
                    className="group rounded-lg bg-black/25 transition-transform duration-200 group-hover:translate-y-2 w-46"
                >
                    <button
                        key={item.month}
                        type="button"
                        aria-pressed={item.month === month}
                        className="flex items-center justify-center relative z-10 flex h-full w-full bg-pink rounded-lg text-primary -translate-y-1 transition-all duration-200 group-hover:-translate-y-2 focus:translate-y-0 duration-200 whitespace-nowrap hover:bg-light-pink focus:bg-primary focus:text-white text-xl"
                    >
                        {item.month}
                    </button>
                </div>
            ))}
        </div>
    )
}