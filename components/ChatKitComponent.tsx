'use client';

import { ChatKit, useChatKit } from '@openai/chatkit-react';
import { useEffect, useState } from 'react';

export default function ChatKitComponent() {
  const [userId, setUserId] = useState<string>('');
  const [error, setError] = useState<string>('');

  useEffect(() => {
    const storedUserId = localStorage.getItem('chatkit_user_id');
    if (storedUserId) {
      setUserId(storedUserId);
    } else {
      const newUserId = `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      localStorage.setItem('chatkit_user_id', newUserId);
      setUserId(newUserId);
    }
  }, []);

  const { control } = useChatKit({
    api: {
      async getClientSecret(existingClientSecret) {
        try {
          const res = await fetch('/api/chatkit/session', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ userId }),
          });

          if (!res.ok) {
            const errorData = await res.json();
            throw new Error(errorData.error || 'Failed to get client secret');
          }

          const { client_secret } = await res.json();
          return client_secret;
        } catch (err: any) {
          setError(err.message);
          throw err;
        }
      },
    },
  });

  if (!userId) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#0a1628]">
        <div className="text-gray-400">Loading...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#0a1628]">
        <div className="text-red-400 p-6 bg-red-900/20 rounded-lg border border-red-800/30">
          <h3 className="font-bold mb-2">Error loading ChatKit</h3>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a1628] via-[#1a2744] to-[#0a1628] flex items-center justify-center p-4">
      <div className="w-full max-w-5xl">
        {/* Header Section */}
        <div className="text-center mb-8">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            <span className="text-[#D4AF37]">AI Trading</span>
            <br />
            <span className="text-white">Assistant</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Get instant support and guidance from our AI-powered trading assistant. 
            Ask questions about strategies, market insights, and platform features.
          </p>
        </div>

        {/* Chat Container */}
        <div className="relative">
          {/* Glassmorphism background */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#1e3a5f]/40 to-[#2d4a6f]/40 rounded-2xl backdrop-blur-sm" />
          
          {/* Border glow effect */}
          <div className="absolute inset-0 rounded-2xl border border-[#D4AF37]/20 shadow-2xl shadow-[#D4AF37]/5" />
          
          {/* Chat Widget */}
          <div className="relative z-10 p-4">
            <ChatKit 
              control={control} 
              className="h-[600px] w-full rounded-xl overflow-hidden shadow-xl"
            />
          </div>
        </div>

        {/* Footer disclaimer */}
        <p className="text-center text-gray-500 text-sm mt-6">
          This AI assistant provides information only. Always verify trading decisions with our platform.
        </p>
      </div>
    </div>
  );
}