"use client";

import { cn } from "@/app/_lib/utils";
import Image from "next/image";
import React, { useEffect, useState } from "react";

export const InfiniteMovingCards = ({
    tech,
    direction = "left",
    speed = "fast",
    pauseOnHover = true,
    className,
}: {
    tech:string[]
    direction?: "left" | "right";
    speed?: "fast" | "normal" | "slow";
    pauseOnHover?: boolean;
    className?: string;
}) => {
    const containerRef = React.useRef<HTMLDivElement>(null);
    const scrollerRef = React.useRef<HTMLUListElement>(null);
    const cycleWidthRef = React.useRef(0);
    const pointerXRef = React.useRef<number | null>(null);
    const normalizeFrameRef = React.useRef<number | null>(null);

    useEffect(() => {
        addAnimation();
        const list = scrollerRef.current;
        if (!list || typeof ResizeObserver === "undefined") return;
        const observer = new ResizeObserver(() => addAnimation());
        observer.observe(list);
        return () => {
            observer.disconnect();
            if (normalizeFrameRef.current !== null) cancelAnimationFrame(normalizeFrameRef.current);
        };
    }, [tech.length]);
    const [start, setStart] = useState(false);
    function addAnimation() {
        if (containerRef.current && scrollerRef.current) {
            const firstItem = scrollerRef.current.children[0] as HTMLElement | undefined;
            const firstDuplicate = scrollerRef.current.children[tech.length] as HTMLElement | undefined;
            if (firstItem && firstDuplicate) {
                cycleWidthRef.current = firstDuplicate.offsetLeft - firstItem.offsetLeft;
                containerRef.current.scrollLeft = cycleWidthRef.current * 2;
                containerRef.current.style.setProperty(
                    "--scroll-distance",
                    `${-cycleWidthRef.current}px`,
                );
            }

            getDirection();
            getSpeed();
            setStart(true);
        }
    }
    const handleScroll = () => {
        if (normalizeFrameRef.current !== null) return;
        normalizeFrameRef.current = requestAnimationFrame(() => {
            normalizeFrameRef.current = null;
            const scroller = containerRef.current;
            const cycleWidth = cycleWidthRef.current;
            if (!scroller || !cycleWidth) return;

            if (scroller.scrollLeft < cycleWidth * 2) {
                scroller.scrollLeft += cycleWidth;
            } else if (scroller.scrollLeft >= cycleWidth * 3) {
                scroller.scrollLeft -= cycleWidth;
            }
        });
    };

    const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
        if (event.pointerType === "mouse") {
            pointerXRef.current = event.clientX;
            event.currentTarget.setPointerCapture(event.pointerId);
        }
        if (scrollerRef.current) scrollerRef.current.style.animationPlayState = "paused";
    };

    const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
        if (event.pointerType !== "mouse" || pointerXRef.current === null || !containerRef.current) return;
        const deltaX = event.clientX - pointerXRef.current;
        containerRef.current.scrollLeft -= deltaX;
        pointerXRef.current = event.clientX;
        handleScroll();
    };

    const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        if (!containerRef.current) return;
        containerRef.current.scrollLeft += event.key === "ArrowRight" ? 64 : -64;
        handleScroll();
    };

    const handlePointerEnd = () => {
        pointerXRef.current = null;
        if (scrollerRef.current) scrollerRef.current.style.animationPlayState = "running";
    };
    const getDirection = () => {
        if (containerRef.current) {
            if (direction === "left") {
                containerRef.current.style.setProperty(
                    "--animation-direction",
                    "forwards",
                );
            } else {
                containerRef.current.style.setProperty(
                    "--animation-direction",
                    "reverse",
                );
            }
        }
    };
    const getSpeed = () => {
        if (containerRef.current) {
            if (speed === "fast") {
                containerRef.current.style.setProperty("--animation-duration", "20s");
            } else if (speed === "normal") {
                containerRef.current.style.setProperty("--animation-duration", "40s");
            } else {
                containerRef.current.style.setProperty("--animation-duration", "80s");
            }
        }
    };
    return (
        <div
            ref={containerRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerEnd}
            onPointerCancel={handlePointerEnd}
            onScroll={handleScroll}
            onKeyDown={handleKeyDown}
            tabIndex={0}
            className={cn(
                "scroller relative z-20 max-w-7xl overflow-x-auto overflow-y-hidden touch-pan-x overscroll-x-contain cursor-grab active:cursor-grabbing focus-visible:outline-none [scroll-behavior:auto] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden [mask-image:linear-gradient(to_right,transparent,white_8%,white_92%,transparent)]",
                className,
            )}
            role="region"
            aria-label="Scrollable skills and technologies"
        >
            <ul
                ref={scrollerRef}
                className={cn(
                    "flex w-max min-w-full shrink-0 flex-nowrap sm:gap-8 gap-4 py-4",
                    start && "animate-scroll",
                    pauseOnHover && "hover:[animation-play-state:paused]",
                )}
            >
                {[0, 1, 2, 3].flatMap((copy) => tech.map((item, idx) => (
                    <li
                        className="relative sm:w-20 sm:h-20 w-16 h-16 p-3 flex justify-center items-center shrink-0 rounded-full border border-b-0 border-zinc-200 bg-[linear-gradient(180deg,#fafafa,#f5f5f5)] dark:border-zinc-700 dark:bg-[linear-gradient(180deg,#27272a,#18181b)]"
                        key={`${copy}-${idx}`}
                        aria-hidden={copy > 0}
                    >
                        <Image src={item} alt="" fill className="object-contain p-3" />
                    </li>
                )))}
            </ul>
        </div>
    );
};
