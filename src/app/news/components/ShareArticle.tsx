
"use client";

import { useEffect, useRef, useState } from "react";
import { Share2, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import logo from "../../../../public/logo.jpeg"

const ShareArticle = () => {
    const [copied, setCopied] = useState(false);
    const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
        return () => {
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }
        };
    }, []);

    const handleShare = async () => {
        try {
            await navigator.clipboard.writeText(window.location.href);

            setCopied(true);

            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }

            timeoutRef.current = setTimeout(() => {
                setCopied(false);
            }, 5000);
        } catch (error) {
            console.error("Failed to copy article URL:", error);
        }
    };

    return (
        <div className="flex items-center justify-between gap-4 border-y py-4 w-full">
            <div className="flex items-center gap-3 min-w-0">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-full">
                    <Image alt="Namuna Multilingual Academy Logo" src={logo} width={600} height={600} />
                </div>

                <div className="min-w-0">
                    <p className="truncate md:text-sm text-xs font-semibold">
                        Namuna Multilingual Academy
                    </p>
                    <p className="text-xs text-muted-foreground">
                        School Administration
                    </p>
                </div>
            </div>

            {/* Share button */}
            <Button
                variant="outline"
                size="sm"
                onClick={handleShare}
                className="shrink-0 gap-2 md:text-sm text-xs"
            >
                {copied ? (
                    <>
                        <Check className="md:size-3.5 size-2.5" />
                        Copied
                    </>
                ) : (
                    <>
                        <Share2 className="md:size-3.5 size-2.5" />
                        Share article
                    </>
                )}
            </Button>
        </div>
    );
};

export default ShareArticle;
