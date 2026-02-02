'use client';

import { useRouter } from 'next/navigation';
import { Sparkles } from 'lucide-react';

export default function SplashScreen() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-400 to-primary-600 flex flex-col items-center justify-center p-6">
      <div className="text-center space-y-8">
        <div className="flex items-center justify-center mb-8">
          <div className="bg-white p-6 rounded-full shadow-2xl">
            <Sparkles className="w-20 h-20 text-primary-500" />
          </div>
        </div>

        <div className="space-y-4">
          <h1 className="text-5xl font-bold text-white">CleanCheck</h1>
          <p className="text-xl text-white/90 max-w-md mx-auto">
            On nettoie seulement ce qui est nécessaire
          </p>
        </div>

        <button
          onClick={() => router.push('/auth')}
          className="mt-12 bg-white text-primary-600 px-12 py-4 rounded-full text-lg font-semibold hover:shadow-xl transition-all transform hover:scale-105"
        >
          Commencer
        </button>
      </div>

      <div className="absolute bottom-8 text-white/70 text-sm">
        Version 1.0 - Service professionnel
      </div>
    </div>
  );
}
