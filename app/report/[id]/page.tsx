'use client';

import { useRouter, useParams } from 'next/navigation';
import { ArrowLeft, Download, AlertTriangle, Droplets, Wind, Activity, CheckCircle } from 'lucide-react';

export default function ReportDetailPage() {
  const router = useRouter();
  const params = useParams();

  const reportData = {
    id: params.id,
    date: '15 Janvier 2026',
    service: 'Diagnostic + Nettoyage',
    score: 4.5,

    riskPoints: [
      {
        icon: Droplets,
        title: 'Humidité détectée',
        level: 'Moyen',
        color: 'text-yellow-600',
        bgColor: 'bg-yellow-100',
        description: 'Humidité dans la salle de bain (65%)',
      },
      {
        icon: Wind,
        title: 'Odeurs persistantes',
        level: 'Faible',
        color: 'text-green-600',
        bgColor: 'bg-green-100',
        description: 'Légères odeurs dans la cuisine',
      },
      {
        icon: Activity,
        title: 'Bactéries',
        level: 'Très faible',
        color: 'text-green-600',
        bgColor: 'bg-green-100',
        description: 'Niveau de bactéries normal',
      },
    ],

    beforePhotos: [
      '/api/placeholder/300/200',
      '/api/placeholder/300/200',
      '/api/placeholder/300/200',
    ],

    recommendations: [
      'Améliorer la ventilation dans la salle de bain',
      'Installer un déshumidificateur',
      'Nettoyage professionnel des joints',
      'Traitement anti-moisissure préventif',
    ],

    cleaningOptions: [
      {
        title: 'Nettoyage standard',
        price: 89,
        duration: '2-3 heures',
      },
      {
        title: 'Nettoyage profond',
        price: 149,
        duration: '4-5 heures',
        recommended: true,
      },
      {
        title: 'Traitement complet',
        price: 219,
        duration: '6-8 heures',
      },
    ],
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => router.back()}
              className="p-2 rounded-full hover:bg-gray-100"
            >
              <ArrowLeft className="w-6 h-6 text-gray-600" />
            </button>
            <div>
              <h1 className="text-xl font-bold text-gray-800">
                Rapport détaillé
              </h1>
              <p className="text-sm text-gray-600">{reportData.date}</p>
            </div>
          </div>
          <button className="btn-secondary flex items-center gap-2">
            <Download className="w-4 h-4" />
            Télécharger PDF
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-8 space-y-6">
        <div className="card">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Évaluation de propreté
          </h2>
          <div className="flex items-center gap-4 mb-4">
            <div className="flex">
              {[1, 2, 3, 4, 5].map((star) => (
                <span
                  key={star}
                  className={`text-3xl ${
                    star <= Math.floor(reportData.score)
                      ? 'text-gold-500'
                      : 'text-gray-300'
                  }`}
                >
                  ★
                </span>
              ))}
            </div>
            <span className="text-3xl font-bold text-gray-800">
              {reportData.score}/5
            </span>
          </div>
          <p className="text-gray-600">
            Score global basé sur plusieurs critères d'évaluation
          </p>
        </div>

        <div className="card">
          <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <AlertTriangle className="w-6 h-6 text-yellow-500" />
            Points à risques
          </h2>
          <div className="space-y-4">
            {reportData.riskPoints.map((risk, index) => {
              const Icon = risk.icon;
              return (
                <div
                  key={index}
                  className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg"
                >
                  <div className={`${risk.bgColor} p-3 rounded-lg`}>
                    <Icon className={`w-6 h-6 ${risk.color}`} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="font-semibold text-gray-800">
                        {risk.title}
                      </h3>
                      <span className={`text-sm font-medium ${risk.color}`}>
                        Niveau {risk.level}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600">{risk.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="card">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Photos avant nettoyage
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {reportData.beforePhotos.map((photo, index) => (
              <div
                key={index}
                className="aspect-video bg-gray-200 rounded-lg overflow-hidden"
              >
                <div className="w-full h-full flex items-center justify-center text-gray-400">
                  Photo {index + 1}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Recommandations
          </h2>
          <div className="space-y-3">
            {reportData.recommendations.map((rec, index) => (
              <div key={index} className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-primary-500 mt-0.5" />
                <p className="text-gray-700">{rec}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="card bg-gradient-to-r from-primary-50 to-gold-50 border-2 border-primary-200">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Options de nettoyage
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {reportData.cleaningOptions.map((option, index) => (
              <div
                key={index}
                className={`bg-white rounded-lg p-6 ${
                  option.recommended ? 'ring-2 ring-primary-500' : ''
                }`}
              >
                {option.recommended && (
                  <div className="bg-primary-500 text-white text-xs font-semibold px-3 py-1 rounded-full inline-block mb-3">
                    Recommandé
                  </div>
                )}
                <h3 className="font-semibold text-gray-800 mb-2">
                  {option.title}
                </h3>
                <div className="mb-4">
                  <span className="text-3xl font-bold text-primary-600">
                    {option.price}€
                  </span>
                </div>
                <p className="text-sm text-gray-600 mb-4">
                  Durée: {option.duration}
                </p>
                <button className="btn-primary w-full">
                  Commander
                </button>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
