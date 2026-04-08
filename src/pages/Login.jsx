import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import Header from '../components/Header'

export default function Login() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-teal-50/40 to-blue-50/40">
      <Header />
      <section className="min-h-screen flex items-center justify-center px-4 pt-24 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-4xl bg-white/90 backdrop-blur-md border border-gray-200 rounded-3xl shadow-xl overflow-hidden"
        >
          <div className="grid md:grid-cols-2">
            {/* Left panel */}
            <div className="hidden md:flex flex-col justify-between p-10 bg-gradient-to-br from-teal-600 to-blue-600 text-white">
              <div>
                <div className="text-xs uppercase tracking-widest opacity-80">Welcome Back</div>
                <h1 className="text-3xl font-black mt-3">Continue Your Journey</h1>
                <p className="text-white/80 mt-3">
                  Access your courses, projects, and placement prep in one place.
                </p>
              </div>
              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-2">✅ Live mentor sessions</div>
                <div className="flex items-center gap-2">✅ Real project reviews</div>
                <div className="flex items-center gap-2">✅ Weekly progress tracking</div>
              </div>
            </div>

            {/* Right form */}
            <div className="p-8 md:p-10">
              <div className="mb-6">
                <h2 className="text-3xl font-black text-gray-900">Login</h2>
                <p className="text-gray-600 mt-2">Login to continue your learning journey.</p>
              </div>

              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Email</label>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Password</label>
                  <input
                    type="password"
                    placeholder="••••••••"
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>

                <div className="flex items-center justify-between text-sm">
                  <label className="flex items-center gap-2 text-gray-600">
                    <input type="checkbox" className="rounded border-gray-300 text-teal-600" />
                    Remember me
                  </label>
                  <Link to="/forgot-password" className="text-teal-600 font-semibold hover:underline">
                    Forgot password?
                  </Link>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-lg bg-gradient-to-r from-teal-600 to-blue-600 text-white font-bold hover:shadow-lg transition"
                >
                  Login
                </button>
              </form>


              <div className="mt-6 text-sm text-gray-600 text-center">
                New here?{' '}
                <Link to="/signup" className="text-teal-600 font-semibold hover:underline">
                  Create an account
                </Link>
              </div>

              <div className="mt-4 text-xs text-gray-500 text-center">
                <Link to="/" className="hover:underline">Back to Home</Link>
              </div>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  )
}
