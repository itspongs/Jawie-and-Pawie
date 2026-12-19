import { FaChevronLeft, FaChevronRight } from "react-icons/fa"
import MonthlyCarousel from "../ui/monthly-carousel"

export default function MonthlyPage() {
    return (
        <>
            <div className="bg-soft-pink px-50 py-20">
                <h1 className="font-bricolage font-bold text-primary text-5xl">
                    Proof that  we&apos;re cute !
                </h1>
                <div className="flex my-10 items-center gap-3">
                    <div className="shrink-0">
                        <div className="bg-black/25 rounded-3xl translate-y-0 transition-transform duration-200 group-hover:translate-y-2">
                            <button className="group flex p-3 bg-pink w-10 h-10 rounded-3xl items-center justify-center -translate-y-1 transition-all duration-100 hover:bg-light-pink active:bg-primary active:translate-y-0">
                                <FaChevronLeft className="text-primary align-center group-active:text-white" />
                            </button>
                        </div>
                    </div>
                    <div>
                        <div className="relative min-w-0 flex-1 max-w-347 overflow-hidden">
                            <MonthlyCarousel month="" />
                            <div className="pointer-events-none absolute inset-y-0 right-0 z-20 w-2 bg-gradient-to-r from-transparent to-soft-pink" />
                        </div>
                        
                    </div>
                    <div className="shrink-0">
                        <div className="bg-black/25 rounded-3xl translate-y-0 transition-transform duration-200 group-hover:translate-y-2">
                            <button className="group flex p-3 bg-pink w-10 h-10 rounded-3xl items-center justify-center -translate-y-1 transition-all duration-100 hover:bg-light-pink active:bg-primary active:translate-y-0">
                                <FaChevronRight className="text-primary align-center group-active:text-white" />
                            </button>
                        </div>
                    </div>
                </div>
                <div>
                    <div className="flex justify-center w-full">
                        <div className="flex-1">
                            Hello
                        </div>
                        <div className="flex-col flex-1">
                            <div className="text-right">
                                <h1 className="font-bricolage font-bold text-primary text-5xl">
                                    February 2026
                                </h1>
                                <h2 className="text-primary font-dm-sans text-xl my-5">
                                    Lorem Ipsum Type Shi Placeholders
                                </h2>    
                            </div>
                            
                            <div className="w-[720px] h-auto bg-main-background ml-5 shadow-[5px_5px_5px_rgba(0,0,0,0.2)]">
                                <div className="px-12 py-15">
                                    <h1 className="font-caveat text-2xl text-primary font-bold">
                                        Header
                                    </h1>
                                    <p className="font-caveat text-xl text-primary">
                                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                                        <br />
                                        <br />
                                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                                        <br />
                                        <br />
                                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                                        <br />
                                        <br />
                                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                                    </p>    
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}