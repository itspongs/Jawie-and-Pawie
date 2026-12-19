"use client";
import { useEffect, useState } from "react";
import { FaHeart } from "react-icons/fa";

const START_DATE = new Date(2026, 1, 9)
export default function CounterBanner() {
    return (
        <>
            <div className="bg-primary">
                <div className="flex flex-col items-center justify-center py-15">
                    <div className="font-bricolage font-bold text-3xl text-soft-pink">
                        Journeying Together for over
                    </div>
                    <div className="flex gap-10 pt-10">
                        <Counter />
                    </div>
                </div>
            </div>
        </>
    )
}

function Counter() {

    const [elapsed, setElapsed] = useState<ReturnType<typeof getElapsed> | null>(null)

    useEffect(() => {
        const update = () => setElapsed(getElapsed(START_DATE, new Date()));
        update();
        const id = setInterval(update, 60 * 60 * 1000);
        return () => clearInterval(id);
    }, []);

    if (!elapsed) {
        return null;
    }

    const items = [
        { label: "Year", value: elapsed.years },
        { label: "Months", value: elapsed.months },
        { label: "Days", value: elapsed.days },
        { label: "Hours", value: 10},
        { label: "Minutes", value: 10}
    ]
    return (
        <>
            {items.map((items) => (
                <div key={items.label} className="flex flex-col items-center justify-center">
                    <div className="bg-secondary border-pink border-1 flex flex-col items-center justify-center rounded-2xl shadow-[inset_0_4px_10px_rgba(0,0,0,0.3)] font-playfair text-soft-pink text-8xl w-40 h-50">
                        <div className=" pt-12 mb-1 flex items-center justify-center">
                            {items.value}
                        </div>
                        <div>
                            <FaHeart className="w-[20px]" />
                        </div>
                    </div>
                    <div className="font-bricolage font-medium text-soft-pink text-2xl pt-3">
                        {items.label}
                    </div>
                </div>
            ))}

        </>
    )
}

function getElapsed(
    start: Date,
    now: Date
) {            //DATE TODAY    -    SPECFIC DATE 
    let years = now.getFullYear() - start.getFullYear();
    let months = now.getMonth() - start.getMonth();
    let days = now.getDate() - start.getDate();

    if (days < 0) {
        months--;
        days += new Date(now.getFullYear(), now.getMonth(), 0).getDate();
    }

    if (months < 0) {
        years--;
        months += 12;
    }

    return {
        years: Math.max(years, 0),
        months: Math.max(months, 0),
        days: Math.max(days, 0),
    };
}

