'use client';

import { useRouter } from 'next/navigation';
import { Search, Sparkles, Shield, FileText, User } from 'lucide-react';

export default function DashboardPage() {
  const router = useRouter();

  const services = [
    {
      icon: Search,
      title: 'Demander un diagnostic',
      description: 'Évaluation professionnelle de votre espace',
      href: '/service/diagnostic',
      color: 'bg-blue-500',
    },
    {
      icon: Sparkles,
      title: 'Diagnostic + Nettoyage',
      description: 'Service complet avec intervention',
      href: '/service/diagnostic-cleaning',
      color: 'bg-primary-500',
    },
    {
      icon: Shield,
      title: 'Désinfection / Élimination des odeurs',
      description: 'Traitement spécialisé profond',
      href: '/service/disinfection',
      color: 'bg-purple-500',
    },
    {
      icon: FileText,
      title: 'Mes rapports précédents',
      description: 'Consultez votre historique',
      href: '/reports',
      color: 'bg-gold-500',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">CleanCheck</h1>
            <p className="text-sm text-gray-600">Tableau de bord</p>
          </div>
          <button
            onClick={() => router.push('/profile')}
            className="p-2 rounded-full hover:bg-gray-100"
          >
            <User className="w-6 h-6 text-gray-600" />
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            Que souhaitez-vous faire ?
          </h2>
          <p className="text-gray-600">Sélectionnez un service ci-dessous</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <button
                key={index}
                onClick={() => router.push(service.href)}
                className="card hover:shadow-xl transition-all transform hover:-translate-y-1 text-left"
              >
                <div className="flex items-start gap-4">
                  <div className={`${service.color} p-3 rounded-lg`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800 mb-1">
                      {service.title}
                    </h3>
                    <p className="text-sm text-gray-600">{service.description}</p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-12 card bg-gradient-to-r from-primary-50 to-gold-50 border-2 border-primary-200">
          <h3 className="font-semibold text-gray-800 mb-2">
            Besoin d'aide ?
          </h3>
          <p className="text-sm text-gray-600 mb-4">
            Notre équipe est disponible pour répondre à vos questions
          </p>
          <button className="btn-primary">
            Contacter le support
          </button>
        </div>
      </main>
    </div>
  );
}
