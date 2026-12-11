import Image from "next/image";
import HomePicture from "@/public/assets/images/home.webp"
import TitleCard from "@/src/components/ui/title-card"
import { FaHeart } from "react-icons/fa";

// NOTE: The HomePage must not be scrollable when it is launched unless the user presses the READ OUR STORY button
// NOTE: HomeVectors is still initial, might discard


export default function HomePage() {
    return (
        <>
            {/* <HomeVectors /> */} 
            <div className="flex w-full justify-between">
                <div className="flex flex-col items-center justify-center">
                    <div className="ml-60">
                        <div className="mb-20">
                            <div className="font-bricolage font-bold text-primary text-xl tracking-[0.25em] mb-5">
                                PRESENTING
                            </div>
                            <div>
                                <TitleCard />
                            </div>
                        </div>

                        <div className="my-10">
                            <div className="text-primary font-dm-sans text-2xl mb-5">
                                A keepsake of our journey, tracing every chapter from the<br />
                                moment it all began to the love we hold today. Each <br />
                                memory is a small piece of the story we are still writing <br />
                                together
                            </div>
                            <div className="flex flex-row text-primary my-5">
                                <div className="font-dm-sans text-2xl">Together since</div>
                                <div className="font-cormorant text-3xl font-bold ml-2 -mt-1">
                                    February 9, 2026
                                </div>
                            </div>
                        </div>

                        <div className="group relative h-[63px] w-[285px] mt-20">
                            <div className="absolute inset-0 translate-y-2 rounded-lg bg-black/25 transition-transform duration-200 group-hover:translate-y-2" />
                            <button className="relative z-10 flex h-full w-full items-center justify-center rounded-lg bg-primary text-xl text-soft-pink font-dm-sans font-medium transition-all duration-200 group-hover:-translate-y-1 duration-200 hover:bg-secondary">
                                Read Our Story <FaHeart className="ml-2" />
                            </button>
                        </div>
                    </div>
                </div>

                <div className="flex shrink-0 justify-end">
                    <Image
                        src={HomePicture}
                        alt="Home Picture"
                        height={1053}
                        quality={100}
                    />
                </div>
            </div>
        </>
    )
}

function HomeVectors() {
    return (
        <>
            <div>
                <Image 
                    src="/assets/originals/shape-1.svg" 
                    alt="Description 1" 
                    width={193} 
                    height={144}
                    className="absolute -translate-y-20 -translate-x-10"
                />
                <Image 
                    src="/assets/originals/shape-2.svg" 
                    alt="Description 2" 
                    width={560} 
                    height={137}
                    className="absolute -translate-y-5 -translate-x-10"
                />
                <Image 
                    src="/assets/originals/shape-3.svg"
                    alt="Vector 3" 
                    width={246} 
                    height={347} 
                    className="absolute translate-y-[calc(var(--spacing)*219.5)] -translate-x-3"    
                />
            </div>
        </>

    )
}