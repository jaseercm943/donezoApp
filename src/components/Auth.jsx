import React, { useState } from "react";
import { auth, googleProvider } from "../config/Firebaseconfig";
import { createUserWithEmailAndPassword, signInWithPopup, signOut } from "firebase/auth";

const Auth = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const signIn = async () => {
        try {
            await createUserWithEmailAndPassword(auth, email, password);
            alert("User registered successfully ✅");
        } catch (error) {
            alert(error.message);
        }
    };

    const signInWithGoogle = async () => {
        try {
            await signInWithPopup(auth, googleProvider);
            alert("sign in with google successfully");
        } catch (err) {
            console.log(err);
        }
    };

    const logout = async () => {
        try {
            await signOut(auth);
        } catch (err) {
            console.log(err);
        }
    };

    return (
        <div className="flex items-center justify-center h-screen bg-gray-900">
            <div className="flex flex-col items-center gap-4 bg-gray-800 p-8 rounded-2xl shadow-md text-white">
                <h2 className="text-2xl font-semibold mb-2">Sign Up</h2>

                <input
                    onChange={(e) => setEmail(e.target.value)}
                    value={email}
                    className="border border-gray-600 p-2 rounded w-64 bg-gray-700 text-white"
                    type="email"
                    placeholder="Enter email"
                />

                <input
                    onChange={(e) => setPassword(e.target.value)}
                    value={password}
                    className="border border-gray-600 p-2 rounded w-64 bg-gray-700 text-white"
                    type="password"
                    placeholder="Enter password"
                />

                <button onClick={signIn} className="bg-green-500 text-white px-4 py-2 rounded w-64 hover:bg-green-600">
                    Sign Up
                </button>
                <button className="border-blue-400 rounded w-64 px-4 py-2 bg-blue-600 " onClick={signInWithGoogle}>
                    Sign In with google
                </button>
                {/* <button onClick={logout} className="bg-red-500 rounded w-64 px-4 py-2 border-red-50">Logout</button> */}
            </div>
        </div>
    );
};

export default Auth;
