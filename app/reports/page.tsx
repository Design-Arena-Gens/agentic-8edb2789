'use client';

import { useRouter } from 'next/navigation';
import { ArrowLeft, FileText, Download, Eye, CheckCircle, Clock } from 'lucide-react';

export default function ReportsPage() {
  const router = useRouter();

  const reports = [
    {
      id: 1,
      date: '15 Janvier 2026',
      service: 'Diagnostic + Nettoyage',
      status: 'completed',
      score: 4.5,
      price: 129,
    },
    {
      id: 2,
      date: '8 Janvier 2026',
      service: 'Désinfection',
      status: 'completed',
      score: 4.8,
      price: 89,
    },
    {
      id: 3,
      date: '28 Décembre 2025',
      service: 'Diagnostic uniquement',
      status: 'completed',
      score: 3.5,
      price: 49,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center gap-4">
          <button
            onClick={() => router.push('/dashboard')}
            className="p-2 rounded-full hover:bg-gray-100"
          >
            <ArrowLeft className="w-6 h-6 text-gray-600" />
          </button>
          <div>
            <h1 className="text-xl font-bold text-gray-800">
              Mes rapports
            </h1>
            <p className="text-sm text-gray-600">Historique de vos services</p>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-8">
        <div className="space-y-4">
          {reports.map((report) => (
            <div key={report.id} className="card hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start gap-4">
                  <div className="bg-primary-100 p-3 rounded-lg">
                    <FileText className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">
                      {report.service}
                    </h3>
                    <p className="text-sm text-gray-600">{report.date}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-sm font-medium text-green-600">
                    Terminé
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-4 p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="text-xs text-gray-600 mb-1">Score de propreté</p>
                  <div className="flex items-center gap-2">
                    <div className="flex">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <span
                          key={star}
                          className={`text-lg ${
                            star <= Math.floor(report.score)
                              ? 'text-gold-500'
                              : 'text-gray-300'
                          }`}
                        >
                          ★
                        </span>
                      ))}
                    </div>
                    <span className="font-semibold text-gray-800">
                      {report.score}/5
                    </span>
                  </div>
                </div>
                <div>
                  <p className="text-xs text-gray-600 mb-1">Prix payé</p>
                  <p className="text-lg font-semibold text-gray-800">
                    {report.price}€
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => router.push(`/report/${report.id}`)}
                  className="flex-1 btn-primary flex items-center justify-center gap-2"
                >
                  <Eye className="w-4 h-4" />
                  Voir le rapport
                </button>
                <button className="btn-secondary flex items-center justify-center gap-2">
                  <Download className="w-4 h-4" />
                  Télécharger PDF
                </button>
              </div>
            </div>
          ))}
        </div>

        {reports.length === 0 && (
          <div className="card text-center py-12">
            <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              Aucun rapport pour le moment
            </h3>
            <p className="text-gray-600 mb-6">
              Vos rapports apparaîtront ici après vos services
            </p>
            <button
              onClick={() => router.push('/dashboard')}
              className="btn-primary"
            >
              Demander un service
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
