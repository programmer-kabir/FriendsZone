"use client";

import { User, Lock, Mail } from "lucide-react";
import { useRouter } from "next/router";

export default function SignUp() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const router = useRouter();
  const password = watch("password");
  const onSubmit = async (data) => {
    try {
      await createUserWithEmailAndPassword(auth, data.email, data.password);
      router.push("/dashboard");
    } catch (err) {
      alert(err.message);
    }
  };

  const fields = [
    {
      name: "name",
      label: "Full Name",
      icon: User,
      validation: { required: "Name is required" },
    },
    {
      name: "username",
      label: "Username",
      icon: User,
      validation: {
        required: "Username is required",
        minLength: { value: 3, message: "Min 3 characters" },
      },
    },
    {
      name: "email",
      label: "Email",
      icon: Mail,
      type: "email",
      validation: {
        required: "Email required",
        pattern: {
          value: /^\S+@\S+$/i,
          message: "Invalid email",
        },
      },
    },
    {
      name: "password",
      label: "Password",
      icon: Lock,
      type: "password",
      validation: {
        required: "Password required",
        minLength: { value: 6, message: "Min 6 characters" },
      },
    },
    {
      name: "confirmPassword",
      label: "Confirm Password",
      icon: Lock,
      type: "password",
      validation: {
        required: "Confirm your password",
        validate: (value) => value === password || "Passwords do not match",
      },
    },
  ];
  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200">
      <div className="w-full max-w-[450px] bg-white p-6 rounded-2xl shadow-lg">
        {/* HEADER */}
        <div className="mb-5 text-center">
          <h1 className="text-2xl font-semibold text-slate-900">
            Create Account
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Join us and start your journey 🚀
          </p>
        </div>

        <form className="space-y-4">
          {[
            { label: "Full Name", icon: User },
            { label: "Username", icon: User },
            { label: "Email", icon: Mail, type: "email" },
            { label: "Password", icon: Lock, type: "password" },
            { label: "Confirm Password", icon: Lock, type: "password" },
          ].map((item, i) => {
            const Icon = item.icon;
            return (
              <div key={i}>
                <label className="text-xs text-slate-600 font-medium">
                  {item.label}
                </label>
                <div className="relative mt-1">
                  <input
                    type={item.type || "text"}
                    placeholder={`Enter ${item.label.toLowerCase()}`}
                    className="w-full text-sm border border-slate-200 focus:border-blue-500 rounded-md py-2 pl-3 pr-8 outline-none transition"
                  />
                  <Icon className="w-4 h-4 absolute right-2 top-2.5 text-gray-400" />
                </div>
              </div>
            );
          })}

          {/* BUTTON */}
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-md text-sm font-medium transition"
          >
            Create Account
          </button>

          {/* FOOTER */}
          <p className="text-center text-xs text-slate-500">
            Already have an account?
            <span className="text-blue-600 ml-1 cursor-pointer hover:underline">
              Sign in
            </span>
          </p>
        </form>
      </div>
    </div>
  );
}
