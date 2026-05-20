export default function AuthLayout({ children }) {
    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-100">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
                {/* Brand */}
                <div className="text-center mb-6">
                    <h1 className="text-2xl font-bold text-indigo-600">
                        Lost & Found
                    </h1>
                    <p className="text-slate-500 text-sm">
                        Secure access to your account
                    </p>

                </div>

                {children}
            </div>
        </div>
    );
}
