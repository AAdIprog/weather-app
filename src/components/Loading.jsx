export default function Loading() {
    return (
        <div className="flex items-center justify-center py-20">
            <div className="relative">
                <div className="w-16 h-16 border-4 border-white/20 rounded-full"></div>
                <div className="w-16 h-16 border-4 border-white border-t-transparent rounded-full animate-spin absolute top-0 left-0"></div>
            </div>
        </div>
    );
}
