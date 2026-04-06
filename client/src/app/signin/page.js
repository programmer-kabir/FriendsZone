"use client";

import { Mail, Lock } from "lucide-react";

export default function SignIn() {
  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200">
      <div className="w-full max-w-[450px] bg-white p-6 rounded-2xl shadow-lg">
        {/* HEADER */}
        <div className="mb-5 text-center">
          <h1 className="text-2xl font-semibold text-slate-900">
            Welcome back
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Please enter your details
          </p>
        </div>

        <form className="space-y-4">
          {/* EMAIL */}
          <div>
            <label className="text-xs text-slate-600 font-medium">Email</label>
            <div className="relative mt-1">
              <input
                type="email"
                placeholder="Enter email"
                className="w-full text-sm border border-slate-200 focus:border-blue-500 rounded-md py-2 pl-3 pr-8 outline-none transition"
              />
              <Mail className="w-4 h-4 absolute right-2 top-2.5 text-gray-400" />
            </div>
          </div>

          {/* PASSWORD */}
          <div>
            <label className="text-xs text-slate-600 font-medium">
              Password
            </label>
            <div className="relative mt-1">
              <input
                type="password"
                placeholder="Enter password"
                className="w-full text-sm border border-slate-200 focus:border-blue-500 rounded-md py-2 pl-3 pr-8 outline-none transition"
              />
              <Lock className="w-4 h-4 absolute right-2 top-2.5 text-gray-400" />
            </div>
          </div>

          {/* REMEMBER + FORGOT */}
          <div className="flex items-center justify-between text-xs">
            <label className="flex items-center gap-1">
              <input type="checkbox" className="accent-blue-600 scale-90" />
              Remember me
            </label>
            <button className="text-blue-600 hover:underline">Forgot?</button>
          </div>

          {/* BUTTON */}
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-md text-sm font-medium transition"
          >
            Sign in
          </button>

          {/* FOOTER */}
          <p className="text-center text-xs text-slate-500 mt-2">
            Don’t have an account?
            <span className="text-blue-600 ml-1 cursor-pointer hover:underline">
              Register
            </span>
          </p>
        </form>
      </div>
    </div>
  );
}
