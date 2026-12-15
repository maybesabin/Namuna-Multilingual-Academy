import { AlertCircle, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

interface ErrorStateProps {
    title: string;
    message?: string;
    backUrl?: string;
    backLabel?: string;
}

const ErrorState = ({
    title = "Something went wrong",
    message = "Unable to load data. Please try again later.",
    backUrl,
    backLabel,
}: ErrorStateProps) => {
    return (
        <div className="min-h-87.5 w-full flex flex-col items-center justify-center text-center gap-4">

            <div className="md:size-14 size-10 rounded-full bg-red-50 flex items-center justify-center">
                <AlertCircle className="md:size-7 size-5 text-red-500" />
            </div>

            <div className="space-y-2">
                <h2 className="md:text-xl text-lg font-semibold font-serif">
                    {title}
                </h2>
                <p className="md:text-sm text-xs text-muted-foreground max-w-sm">
                    {message && message}
                </p>
            </div>

            {backUrl &&
                <Button variant="outline">
                    <Link href={backUrl} className="flex items-center gap-2 md:text-sm text-xs">
                        <ArrowLeft className="size-4" />
                        {backLabel}
                    </Link>
                </Button>
            }
        </div>
    );
};

export default ErrorState;