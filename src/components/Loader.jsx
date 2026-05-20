export default function Loader({ text = "Loading..." }) {
    return (
        <div className="flex justify-center items-center py-10 text-slate-600">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-indigo-600 mr-3"></div>
            <span>{text}</span>
        </div>
    );
}
