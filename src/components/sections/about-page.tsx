import Image from "next/image"
import AboutPicture from "@/public/assets/images/about-pic.webp"
import HowWeMetPicture from "@/public/assets/images/how-we-met-pic.webp"

import { FaHeart } from "react-icons/fa";

export default function AboutPage() {
    return (
        <>
            <div className="px-50 py-20 flex items-center justify-center">
                <div>
                    <div>
                        <div className="flex">
                            <div className="shrink-0 h-full">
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
                                    <FaHeart className="color-primary ml-2 mt-2 h-4" />
                                </div>
                            </div>
                            <div className="ml-10">
                                <div className="font-bricolage font-bold text-primary text-5xl">
                                    How We Met
                                </div>
                                <p className="font-dm-sans text-primary mt-8 text-lg">
                                    Our story began at Ateneo de Davao University, where we often crossed paths during our first year without knowing each other. We would occasionally exchange glances, never realizing that these little encounters would eventually mean something more. In September 2025, fate brought us together on the same jeepney. A curious glance led her to notice his name on his phone, and out of curiosity, she quietly searched for it. What seemed like an ordinary commute became one of the first memorable moments of our story.
                                    <br />
                                    <br />
                                    Not long after, we crossed paths again during an Artificial Intelligence workshop at the Lyceum of the Philippines University. Amid the crowd, we exchanged lingering glances but never found the opportunity to talk. There were unspoken feelings and little moments of curiosity, including when she felt a bit jealous seeing him enjoying the company of another girl, unaware that he had also been noticing her. Eventually, everything started with a simple message. What began as a kind gesture turned into hours of conversations filled with laughter, stories, and random moments.
                                    <br />
                                    <br />
                                    As days passed, we grew closer through school activities and shared moments. Though we were both hesitant to express our feelings, we continued making memories and becoming part of each other&apos;s everyday lives. Until he finally found the courage to confess. From two strangers exchanging glances to two people finding something special in each other, our story became the beginning of a bond we will always cherish.
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="mt-30">
                        <div className="flex">
                            <div className="mr-10 gap-2">
                                <div className="font-bricolage font-bold text-primary text-5xl">
                                    About Us
                                </div>
                                <p className="font-dm-sans text-primary mt-8 text-lg">
                                    We, Joseph James Pungyan (Jawie) and Sofia Paris Arrieta (Pawie), have been together since February 9, 2026. Since then, we have continued our journey side by side, celebrating every little moment and achievement along the way. Through challenges and struggles, we remain each other&apos;s source of support, helping one another grow and face whatever comes our way. Together, we look forward to exploring what the world has to offer and finding new reasons to make each other happy every day.
                                    <br />
                                    <br />
                                    We are both pursuing our studies at Ateneo de Davao University under the Computer Studies programs. Alongside our academic journey, we actively participate in organizations that align with our passions and take part in activities beyond the university. We continue to make the most of our college experiences, support each other&apos;s ambitions, and work toward the future we hope to build together.
                                    <br />
                                    <br />
                                    We know that neither of us is perfect, but we continue to learn, grow, and build a stronger foundation for our relationship. Through every challenge, we choose patience, understanding, and love. Beyond the happiness we share today, we dream of a future where we can achieve our goals, celebrate each other&apos;s successes, and become better versions of ourselves. Wherever life takes us, we hope to keep choosing each other and building a future filled with love, purpose, and endless possibilities.
                                </p>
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
                                    <FaHeart className="color-primary ml-2 mt-2 h-4" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}