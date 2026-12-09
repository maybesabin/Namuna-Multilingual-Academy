
import { Skeleton } from "@/components/ui/skeleton";

const LoadingState = () => {
    return (
        <div className="w-full space-y-6 animate-pulse">
            <Skeleton className="h-4 w-20" />

            <div className="flex gap-3">
                <Skeleton className="h-7 w-24 rounded-full" />
                <Skeleton className="h-7 w-28" />
            </div>

            <div className="space-y-3 md:w-3/4">
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-4/5" />
                <Skeleton className="h-12 w-2/3" />
            </div>

            <Skeleton className="h-5 w-3/4" />

            <Skeleton className="h-20 w-full" />

            <Skeleton className="w-full md:h-160 h-96 rounded-xl" />

            <div className="space-y-3">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
                <Skeleton className="h-4 w-full" />
            </div>
        </div>
    );
};

export default LoadingState;