'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, CheckCircle, FileText, CreditCard } from 'lucide-react';

export default function ConfirmationPage() {
  const router = useRouter();
  const [serviceData, setServiceData] = useState<any>(null);
  const [appointment, setAppointment] = useState<any>(null);

  useEffect(() => {
    const service = localStorage.getItem('serviceRequest');
    const appt = localStorage.getItem('appointment');
    if (service) setServiceData(JSON.parse(service));
    if (appt) setAppointment(JSON.parse(appt));
  }, []);

  const prices = {
    diagnostic: 49,
    'diagnostic-cleaning': 129,
    disinfection: 89,
  };

  const handleConfirmAndPay = () => {
    alert('Redirection vers le paiement...');
    router.push('/dashboard');
  };

  const handleReportOnly = () => {
    alert('Vous recevrez le rapport par email et WhatsApp');
    router.push('/dashboard');
  };

  if (!serviceData || !appointment) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600">Chargement...</p>
      </div>
    );
  }

  const price = prices[serviceData.type as keyof typeof prices] || 0;

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center gap-4">
          <button
            onClick={() => router.back()}
            className="p-2 rounded-full hover:bg-gray-100"
          >
            <ArrowLeft className="w-6 h-6 text-gray-600" />
          </button>
          <div>
            <h1 className="text-xl font-bold text-gray-800">
              Confirmation de la demande
            </h1>
            <p className="text-sm text-gray-600">Vérifiez les détails</p>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-8 space-y-6">
        <div className="card">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-primary-100 p-3 rounded-full">
              <CheckCircle className="w-6 h-6 text-primary-600" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-800">
                Récapitulatif du service
              </h2>
              <p className="text-sm text-gray-600">
                Voici les détails de votre demande
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="border-b pb-4">
              <p className="text-sm text-gray-600">Type de service</p>
              <p className="font-semibold text-gray-800 capitalize">
                {serviceData.type.replace('-', ' + ')}
              </p>
            </div>

            <div className="border-b pb-4">
              <p className="text-sm text-gray-600 mb-2">Options sélectionnées</p>
              <div className="space-y-1">
                {serviceData.services.map((service: string, i: number) => (
                  <div key={i} className="flex items-center gap-2 text-sm text-gray-700">
                    <span className="w-1.5 h-1.5 bg-primary-500 rounded-full"></span>
                    {service}
                  </div>
                ))}
              </div>
            </div>

            <div className="border-b pb-4">
              <p className="text-sm text-gray-600">Rendez-vous</p>
              <p className="font-semibold text-gray-800">
                {new Date(appointment.date).toLocaleDateString('fr-FR', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })} à {appointment.time}
              </p>
            </div>

            {serviceData.files.length > 0 && (
              <div className="border-b pb-4">
                <p className="text-sm text-gray-600 mb-2">Fichiers joints</p>
                <div className="space-y-1">
                  {serviceData.files.map((file: string, i: number) => (
                    <p key={i} className="text-sm text-gray-700">
                      {file}
                    </p>
                  ))}
                </div>
              </div>
            )}

            {serviceData.comments && (
              <div>
                <p className="text-sm text-gray-600 mb-2">Commentaires</p>
                <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded-lg">
                  {serviceData.comments}
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="card bg-gradient-to-r from-gold-50 to-primary-50 border-2 border-primary-200">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            Prix estimé
          </h3>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-bold text-primary-600">
              {price}€
            </span>
            <span className="text-gray-600">TTC</span>
          </div>
          <p className="text-sm text-gray-600 mt-2">
            Prix final après diagnostic détaillé
          </p>
        </div>

        <div className="space-y-3">
          <button
            onClick={handleConfirmAndPay}
            className="btn-primary w-full flex items-center justify-center gap-2"
          >
            <CreditCard className="w-5 h-5" />
            Confirmer & Payer
          </button>

          <button
            onClick={handleReportOnly}
            className="btn-secondary w-full flex items-center justify-center gap-2"
          >
            <FileText className="w-5 h-5" />
            Recevoir seulement le rapport
          </button>
        </div>

        <p className="text-xs text-center text-gray-500">
          En confirmant, vous acceptez nos conditions générales de service
        </p>
      </main>
    </div>
  );
}
