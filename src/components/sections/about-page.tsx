import Image from "next/image"
import AboutPicture from "@/public/assets/images/about-pic.webp"
import HowWeMetPicture from "@/public/assets/images/how-we-met-pic.webp"

import { FaHeart } from "react-icons/fa";

export default function AboutPage() {
    return (
        <>
            <div className="px-60 py-20 flex items-center justify-center">
                <div>
                    <div>
                        <div className="flex">
                            <div className="shrink-0">
                                <Image
                                    src={HowWeMetPicture}
                                    alt="How We Met"
                                    width={522}
                                    height={432}
                                    quality={100}
                                    className="rounded-2xl"
                                />
                                <div className="font-caveat text-2xl mt-3 text-primary flex">
                                    Us, in every little moment
                                    <FaHeart className="color-primary ml-2 mt-2 h-4"/>
                                </div>
                            </div>
                            <div className="ml-10">
                                <div className="font-bricolage font-bold text-primary text-6xl">
                                    How We Met
                                </div>
                                <div className="font-dm-sans text-primary mt-8 text-2xl">
                                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Minus excepturi amet vitae mollitia natus. Recusandae dolorum nostrum at facilis porro laboriosam iusto cum consequuntur quis veritatis. Itaque unde consectetur numquam?
                                    <br />
                                    <br />
                                    Lorem ipsum dolor, sit amet consectetur adipisicing elit. Facilis aliquam, tenetur maiores aut iusto minus porro quae ut natus, sunt nobis. Reiciendis est omnis asperiores cum rem incidunt voluptatem cumque. Lorem ipsum dolor sit amet consectetur adipisicing elit. Vero, ipsa quidem amet ab nisi eos, voluptatem odio incidunt tempore repellendus inventore eligendi temporibus, voluptate libero quos delectus deleniti placeat? Necessitatibus?
                                    <br />
                                    <br />
                                    Lorem ipsum dolor, sit amet consectetur adipisicing elit. Facilis aliquam, tenetur maiores aut iusto minus porro quae ut natus, sunt nobis. Reiciendis est omnis asperiores cum rem incidunt voluptatem cumque.
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="mt-30">
                        <div className="flex">
                            <div className="mr-10 gap-2">
                                <div className="font-bricolage font-bold text-primary text-6xl">
                                    About Us
                                </div>
                                <div className="font-dm-sans text-primary mt-8 text-2xl">
                                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Minus excepturi amet vitae mollitia natus. Recusandae dolorum nostrum at facilis porro laboriosam iusto cum consequuntur quis veritatis. Itaque unde consectetur numquam?
                                    <br />
                                    <br />
                                    Lorem ipsum dolor, sit amet consectetur adipisicing elit. Facilis aliquam, tenetur maiores aut iusto minus porro quae ut natus, sunt nobis. Reiciendis est omnis asperiores cum rem incidunt voluptatem cumque. Lorem ipsum dolor sit amet consectetur adipisicing elit. Vero, ipsa quidem amet ab nisi eos, voluptatem odio incidunt tempore repellendus inventore eligendi temporibus, voluptate libero quos delectus deleniti placeat? Necessitatibus?
                                    <br />
                                    <br />
                                    Lorem ipsum dolor, sit amet consectetur adipisicing elit. Facilis aliquam, tenetur maiores aut iusto minus porro quae ut natus, sunt nobis. Reiciendis est omnis asperiores cum rem incidunt voluptatem cumque.
                                </div>
                            </div>
                            <div className="shrink-0">
                                <Image
                                    src={AboutPicture}
                                    alt="About Picture"
                                    width={522}
                                    height={432}
                                    quality={100}
                                    className="rounded-2xl"
                                />
                                <div className="font-caveat text-2xl mt-3 text-primary flex">
                                    Still choosing you, every single day.
                                    <FaHeart className="color-primary ml-2 mt-2 h-4"/>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}