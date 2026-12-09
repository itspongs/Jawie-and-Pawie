import Image from "next/image";
import HomePicture from "@/public/assets/images/home.webp"

function TitleCard() {
    return (
        <div className="flex text-9xl font-bold font-dancing drop-shadow-[0_2px_4px_rgba(217,102,127,0.4)]">
            <div className="text-jawie-maroon">
                Jawie
            </div>
            <div className="text-and-gold mt-14">
                &
            </div>
            <div className="text-pawie-pink mt-20  ">
                Pawie
            </div>
        </div>
    )
}
export default function HomePage() {
    return (
        <>
            <div className="flex justify-between">
                <div className="flex flex-col items-center justify-center">
                    <div>
                        <div className="font-bricolage font-bold text-primary text-xl tracking-widest">
                            PRESENTING
                        </div>
                        <TitleCard />
                    </div>
                    <div className="text-primary font-dm-sans text-2xl">
                        A keepsake of our journey, tracing every chapter from the<br />
                        moment it all began to the love we hold today. Each <br />
                        memory is a small piece of the story we are still writing <br />
                        together
                    </div>
                    <div className="flex text-primary">
                        <div className="font-dm-sans text-2xl">Together since</div>
                        <div>February 9, 2026</div>
                    </div>
                </div>
                <div className="flex justify-end">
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