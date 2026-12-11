import Image from "next/image"

export default function TitleCard() {
    return (
        <>
        <div>
            <div className="">
                <div className="mb-10 flex text-9xl font-bold font-dancing drop-shadow-[0_2px_4px_rgba(217,102,127,0.4)]">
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
            </div>
            <div>
                <Image
                    src="/assets/originals/title-line.png"
                    alt="Title Line"
                    width={710}
                    height={166}
                    className="absolute -translate-y-47 translate-x-5 drop-shadow-[0_2px_4px_rgba(217,102,127,0.4)]"
                />
            </div>
        </div>
            
        </>


    )
}
