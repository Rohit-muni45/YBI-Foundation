import React, { useState } from 'react';

const NetflixSignIn = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle sign in logic here
    console.log('Sign in attempt:', { email, password, rememberMe });
  };

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Background with movie posters */}
      <div className="absolute inset-0 bg-gradient-to-br from-red-900/20 via-black/40 to-black/60">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.05"%3E%3Crect width="30" height="30"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-30"></div>
      </div>

      {/* Netflix Logo */}
      <div className="relative z-10 p-8">
        <div className="text-red-600 text-4xl font-bold">NETFLIX</div>
      </div>

      {/* Sign In Form */}
      <div className="relative z-10 flex items-center justify-center min-h-screen px-4">
        <div className="w-full max-w-md">
          <div className="bg-black/75 backdrop-blur-sm rounded-md p-16 border border-gray-800">
            <h1 className="text-white text-3xl font-bold mb-8">Sign In</h1>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Email Input */}
              <div>
                <input
                  type="email"
                  placeholder="Email or phone number"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-4 bg-gray-800 border border-gray-700 rounded text-white placeholder-gray-400 focus:outline-none focus:border-white transition-colors"
                  required
                />
              </div>

              {/* Password Input */}
              <div>
                <input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-4 bg-gray-800 border border-gray-700 rounded text-white placeholder-gray-400 focus:outline-none focus:border-white transition-colors"
                  required
                />
              </div>

              {/* Sign In Button */}
              <button
                type="submit"
                className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-4 rounded transition-colors"
              >
                Sign In
              </button>

              {/* Remember Me and Need Help */}
              <div className="flex items-center justify-between text-white">
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 text-red-600 bg-gray-800 border-gray-700 rounded focus:ring-red-500 focus:ring-2"
                  />
                  <span className="text-sm">Remember me</span>
                </label>
                <a href="#" className="text-sm hover:underline">Need help?</a>
              </div>

              {/* New to Netflix Section */}
              <div className="text-white text-center">
                <span className="text-gray-400">New to Netflix? </span>
                <a href="#" className="font-bold hover:underline">Sign up now</a>
              </div>

              {/* reCAPTCHA Notice */}
              <div className="text-xs text-gray-400 text-center leading-relaxed">
                This page is protected by Google reCAPTCHA to ensure you're not a bot.{' '}
                <a href="#" className="text-blue-400 hover:underline">Learn more</a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NetflixSignIn;