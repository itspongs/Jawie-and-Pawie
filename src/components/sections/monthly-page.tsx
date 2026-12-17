import { FaChevronLeft, FaChevronRight } from "react-icons/fa"
import MonthlyCarousel from "../ui/monthly-carousel"
import { monthlyContents } from "@/src/data/monthly"

export default function MonthlyPage(){
    return (
        <>
        <div className="bg-soft-pink px-50 py-20">
            <h1 className="font-bricolage font-bold text-primary text-5xl">
                Proof that  we&apos;re cute !
            </h1>
            <div className="flex my-10">
                <div className="shrink-0">
                    <button className="flex p-3 bg-pink w-10 h-10 rounded-3xl items-center justify-center">
                        <FaChevronLeft className="text-primary align-center" />
                    </button>
                </div>
                <div>
                    <div className="flex w-full shrink-0 gap-4 px-10">
                        <MonthlyCarousel 
                            key={i}
                            mo
                        />   
                    </div>
                </div>
                <div>
                    <button className="flex p-3 bg-pink w-10 h-10 rounded-3xl item-center justify-center">
                        <FaChevronRight className="text-primary align-center" />
                    </button>
                </div>
            </div>
        </div>
        </>
    )
}