import { FaHeart } from "react-icons/fa";

export default function CounterBanner() {

    const items = [
        { label: "Years", value: 67 },
        { label: "Months", value: 67 },
        { label: "Days", value: 67 }
    ]

    return (
        <>
            <div className="bg-primary">
                <div className="flex flex-col items-center justify-center py-15">
                    <div className="font-bricolage font-bold text-4xl text-soft-pink">
                        Journeying Together for over
                    </div>
                    <div className="flex gap-10 pt-10">
                        <Counter items={items} />
                    </div>
                </div>
            </div>
        </>
    )
}

function Counter({ items }:
    {items:
        {
            label: string;
            value: number
        }[]
    }) 
    {
    return (
        <>
            {items.map((items) => (
                <div key={items.label} className="flex flex-col items-center justify-center">
                    <div className="bg-secondary border-pink border-1 flex flex-col items-center justify-center rounded-2xl shadow-[inset_0_4px_10px_rgba(0,0,0,0.3)] font-playfair text-soft-pink text-9xl w-50 h-60">
                        <div className=" pt-12 mb-1 flex items-center justify-center">
                            {items.value}
                        </div>
                        <div>
                            <FaHeart className="w-[25px]" />
                        </div>
                    </div>
                    <div className="font-bricolage font-medium text-soft-pink text-3xl pt-3">
                        {items.label}
                    </div>
                </div>
            ))}

        </>
    )
}