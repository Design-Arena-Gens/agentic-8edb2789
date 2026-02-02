'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Calendar, Clock, Users } from 'lucide-react';
import { format, addDays, startOfWeek, isSameDay } from 'date-fns';
import { fr } from 'date-fns/locale';

export default function AppointmentPage() {
  const router = useRouter();
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  const dates = Array.from({ length: 14 }, (_, i) => addDays(new Date(), i + 1));

  const timeSlots = [
    '08:00', '09:00', '10:00', '11:00',
    '14:00', '15:00', '16:00', '17:00',
  ];

  const availability = {
    '08:00': 2,
    '09:00': 1,
    '10:00': 3,
    '11:00': 0,
    '14:00': 2,
    '15:00': 1,
    '16:00': 2,
    '17:00': 1,
  };

  const handleConfirm = () => {
    if (selectedDate && selectedTime) {
      localStorage.setItem('appointment', JSON.stringify({
        date: selectedDate,
        time: selectedTime,
      }));
      router.push('/confirmation');
    }
  };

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
              Choisir un rendez-vous
            </h1>
            <p className="text-sm text-gray-600">Sélectionnez la date et l'heure</p>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-8 space-y-8">
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <Calendar className="w-5 h-5" />
            Sélectionnez une date
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {dates.map((date, index) => (
              <button
                key={index}
                onClick={() => setSelectedDate(date)}
                className={`p-4 rounded-lg border-2 transition-all ${
                  selectedDate && isSameDay(selectedDate, date)
                    ? 'border-primary-500 bg-primary-50'
                    : 'border-gray-200 hover:border-primary-300'
                }`}
              >
                <div className="text-sm text-gray-600 capitalize">
                  {format(date, 'EEE', { locale: fr })}
                </div>
                <div className="text-xl font-semibold text-gray-800">
                  {format(date, 'd')}
                </div>
                <div className="text-xs text-gray-500">
                  {format(date, 'MMM', { locale: fr })}
                </div>
              </button>
            ))}
          </div>
        </div>

        {selectedDate && (
          <div className="card">
            <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <Clock className="w-5 h-5" />
              Sélectionnez une heure
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {timeSlots.map((time) => {
                const available = availability[time as keyof typeof availability];
                const isDisabled = available === 0;

                return (
                  <button
                    key={time}
                    onClick={() => !isDisabled && setSelectedTime(time)}
                    disabled={isDisabled}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      isDisabled
                        ? 'border-gray-200 bg-gray-100 cursor-not-allowed opacity-50'
                        : selectedTime === time
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-gray-200 hover:border-primary-300'
                    }`}
                  >
                    <div className="text-lg font-semibold text-gray-800">
                      {time}
                    </div>
                    {!isDisabled && (
                      <div className="flex items-center justify-center gap-1 mt-2 text-xs text-gray-600">
                        <Users className="w-3 h-3" />
                        {available} dispo
                      </div>
                    )}
                    {isDisabled && (
                      <div className="text-xs text-gray-500 mt-2">
                        Complet
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {selectedDate && selectedTime && (
          <div className="card bg-primary-50 border-2 border-primary-200">
            <h3 className="font-semibold text-gray-800 mb-2">
              Rendez-vous sélectionné
            </h3>
            <p className="text-gray-700">
              {format(selectedDate, 'EEEE d MMMM yyyy', { locale: fr })} à {selectedTime}
            </p>
          </div>
        )}

        <button
          onClick={handleConfirm}
          disabled={!selectedDate || !selectedTime}
          className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Confirmer le rendez-vous
        </button>
      </main>
    </div>
  );
}
