"use client"

import React, { useState, useTransition } from "react";
import { sendContact } from "../actions";
import { BackgroundBeams } from "./ui/BeamsBg"
import MagicButton from "./ui/MagicButton"
import { Toast } from "./ui/Toast";

function Contact() {
    const [isPending, startTransition] = useTransition();
    const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
    const [errorMsg, setErrorMsg] = useState<string | null>(null);
    const [showToast, setShowToast] = useState(false);

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setStatus("idle");
        setErrorMsg(null);
        const form = e.currentTarget;
        const formData = new FormData(form);

        startTransition(async () => {
            const res = await sendContact(formData);
            if (res?.success) {
                setShowToast(true);
form.reset();
setTimeout(() => setShowToast(false), 3500);
                
            } else {
                setStatus("error");
                setErrorMsg(res?.message || "Failed to send message");
            }
        });
    }

    return (
        <section id="contact" className="relative mt-20 sm:mt-32 mb-16 sm:mb-20">
            <div className="text-center flex flex-col gap-4 sm:gap-5 w-full md:w-3/4 lg:w-[55%] m-auto">
                <h1 className="sm:text-5xl text-3xl font-semibold tracking-tight">Ready to take <span className="text-purple">your</span> digital presence to the next level?</h1>
                <p className="text-sm sm:text-lg text-neutral-300">Reach out to me today and let&apos;s discuss how I can help you achieve your goals.</p>
            </div>

            <Toast show={showToast} />
            <form onSubmit={handleSubmit} className="w-full md:w-3/4 lg:w-[55%] flex flex-col justify-center m-auto mt-10 sm:mt-14 border border-slate-800 bg-slate-900/[0.7] rounded-2xl py-8 sm:py-10 px-4 sm:px-0">
                <input
                    type="text"
                    name="name"
                    placeholder="Name"
                    required
                    className="border border-slate-800 bg-slate-950 rounded-xl p-3 sm:w-3/4 w-full m-auto my-2 z-10 text-sm sm:text-base focus:outline-none focus:border-purple/60 transition-colors" />
                <input
                    type="email"
                    placeholder="Email"
                    name="email"
                    required
                    className="border border-slate-800 bg-slate-950 rounded-xl p-3 sm:w-3/4 w-full m-auto my-2 z-10 text-sm sm:text-base focus:outline-none focus:border-purple/60 transition-colors" />
                <input
                    type="tel"
                    placeholder="Phone number"
                    name="phone"
                    required
                    className="border border-slate-800 bg-slate-950 rounded-xl p-3 sm:w-3/4 w-full m-auto my-2 z-10 text-sm sm:text-base focus:outline-none focus:border-purple/60 transition-colors" />
                <textarea
                    rows={5}
                    maxLength={550}
                    placeholder="What's your goal?"
                    name="message"
                    required
                    className="border border-slate-800 bg-slate-950 rounded-xl p-3 sm:w-3/4 w-full m-auto my-2 z-10 text-sm sm:text-base focus:outline-none focus:border-purple/60 transition-colors" />
                <div className="sm:w-3/4 w-full m-auto mt-3 z-10">
                    <MagicButton text={isPending ? "Sending..." : "Submit"} width="w-full" />
                </div>
            </form>
            <BackgroundBeams/>
        </section>
    )
}

export default Contact