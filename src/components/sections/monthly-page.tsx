import { FaChevronLeft, FaChevronRight } from "react-icons/fa"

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
                    <div className="flex gap-10 mx-3">
                        <button className="bg-pink rounded-xl text-primary text-2xl p-2">February 2026</button>
                        <button>March 2026</button>
                        <button>April 2026</button>
                        <button>May 2026</button>
                        <button>June 2026</button>
                        <button>July 2026</button>
                        <button>August 2026</button>
                        <button>September 2026</button>
                        <button>October 2026</button>
                        <button>November 2026</button>
                        <button>December 2026</button>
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