import { FaChevronLeft, FaChevronRight } from "react-icons/fa"

export default function MonthlyPage(){
    return (
        <>
        <div className="bg-soft-pink px-50 py-20">
            <h1 className="font-bricolage font-bold text-primary text-5xl">
                Proof that  we&apos;re cute !
            </h1>
            <div className="flex">
                <div>
                    <button>
                        <FaChevronLeft />
                    </button>
                </div>
                <div>
                    
                </div>
                <div>
                    <button>
                        <FaChevronRight />
                    </button>
                </div>
            </div>
        </div>
        </>
    )
}