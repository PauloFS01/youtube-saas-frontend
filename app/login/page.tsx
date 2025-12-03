export default function Login() {
  return (
    <div className="flex h-screen w-screen items-center justify-center">
      <main className="w-full max-w-md mx-auto">
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="text-2xl font-bold text-slate-200">
              ContentApp
            </span>
          </div>
          <h1 className="text-3xl font-bold text-white">Welcome Back</h1>
          <p className="text-slate-400 mt-2">Log in to manage your content.</p>
        </div>
        <form className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Email address
            </label>
            <input
              className="w-full px-4 py-3 border border-slate-700 bg-slate-800 text-slate-100 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition placeholder-slate-500"
              id="email"
              name="email"
              placeholder="you@example.com"
              type="email"
            />
          </div>
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="block text-sm font-medium text-slate-300">
                Password
              </label>
              <a className="text-sm text-blue-500 hover:underline" href="#">
                Forgot password?
              </a>
            </div>
            <input
              className="w-full px-4 py-3 border border-slate-700 bg-slate-800 text-slate-100 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition placeholder-slate-500"
              id="password"
              name="password"
              placeholder="••••••••"
              type="password"
            />
          </div>
          <button
            className="w-full bg-blue-600 text-white font-semibold py-3 px-4 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 focus:ring-offset-slate-900 transition-colors"
            type="submit"
          >
            Login
          </button>
        </form>
        <p className="text-center text-sm text-slate-400 mt-8">
          Don&apos;t have an account?{" "}
          <a className="font-medium text-blue-500 hover:underline" href="#">
            Sign up
          </a>
        </p>
      </main>
    </div>
  );
}
