"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { auth } from "@/firebaseConfig";
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  updateProfile
} from "firebase/auth";

export default function SignupPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rePassword, setRePassword] = useState("");
  const [error, setError] = useState("");

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");
    if (password !== rePassword) {
      setError("Passwords do not match");
      return;
    }
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(userCredential.user, { displayName: name });
      router.push("/calendar");
    } catch (err) {
      setError(err.message);
    }
  };

  const handleGoogleSignup = async () => {
    setError("");
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
      router.push("/calendar");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-purple-400 via-pink-400 to-red-400">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-8">
        <h2 className="text-3xl font-bold mb-6 text-center text-gray-800">Sign Up</h2>
        {error && <p className="text-red-500 mb-4">{error}</p>}
        <form onSubmit={handleSignup} className="space-y-4">
          <input
  type="text"
  placeholder="Full Name"
  value={name}
  onChange={(e) => setName(e.target.value)}
  required
  className="w-full px-4 py-2 border rounded text-gray-800 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-purple-400 placeholder-gray-400"
/>
<input
  type="email"
  placeholder="Email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  required
  className="w-full px-4 py-2 border rounded text-gray-800 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-purple-400 placeholder-gray-400"
/>
<input
  type="password"
  placeholder="Password"
  value={password}
  onChange={(e) => setPassword(e.target.value)}
  required
  className="w-full px-4 py-2 border rounded text-gray-800 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-purple-400 placeholder-gray-400"
/>
<input
  type="password"
  placeholder="Re-enter Password"
  value={rePassword}
  onChange={(e) => setRePassword(e.target.value)}
  required
  className="w-full px-4 py-2 border rounded text-gray-800 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-purple-400 placeholder-gray-400"
/>

          <button
            type="submit"
            className="w-full bg-purple-500 text-white py-2 rounded hover:bg-purple-600 transition"
          >
            Sign Up
          </button>
        </form>

        <button
          onClick={handleGoogleSignup}
          className="w-full mt-4 bg-red-500 text-white py-2 rounded hover:bg-red-600 flex items-center justify-center transition"
        >
          <Image src="/google-icon.svg" alt="Google" width={20} height={20} className="mr-2" />
          Sign up with Google
        </button>

        <p className="text-center mt-4 text-gray-600">
          Already have an account?{" "}
          <a href="/auth/login" className="text-blue-500 hover:underline">Login</a>
        </p>
      </div>
    </div>
  );
}
