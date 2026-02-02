'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, User, Phone, MapPin, Bell, MessageCircle, LogOut } from 'lucide-react';

export default function ProfilePage() {
  const router = useRouter();
  const [userData, setUserData] = useState({
    fullName: '',
    phone: '',
    city: '',
  });
  const [notifications, setNotifications] = useState({
    sms: true,
    whatsapp: true,
    email: false,
  });

  useEffect(() => {
    const user = localStorage.getItem('user');
    if (user) {
      setUserData(JSON.parse(user));
    }
  }, []);

  const handleSave = () => {
    localStorage.setItem('user', JSON.stringify(userData));
    alert('Profil mis à jour avec succès!');
  };

  const handleLogout = () => {
    localStorage.clear();
    router.push('/');
  };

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
              Profil
            </h1>
            <p className="text-sm text-gray-600">Gérez vos informations</p>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-8 space-y-6">
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-800 mb-6">
            Informations personnelles
          </h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <User className="w-4 h-4 inline mr-2" />
                Nom complet
              </label>
              <input
                type="text"
                value={userData.fullName}
                onChange={(e) => setUserData({ ...userData, fullName: e.target.value })}
                className="input-field"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Phone className="w-4 h-4 inline mr-2" />
                Numéro de téléphone
              </label>
              <input
                type="tel"
                value={userData.phone}
                onChange={(e) => setUserData({ ...userData, phone: e.target.value })}
                className="input-field"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <MapPin className="w-4 h-4 inline mr-2" />
                Ville
              </label>
              <input
                type="text"
                value={userData.city}
                onChange={(e) => setUserData({ ...userData, city: e.target.value })}
                className="input-field"
              />
            </div>
          </div>

          <button
            onClick={handleSave}
            className="btn-primary w-full mt-6"
          >
            Enregistrer les modifications
          </button>
        </div>

        <div className="card">
          <h2 className="text-lg font-semibold text-gray-800 mb-6 flex items-center gap-2">
            <Bell className="w-5 h-5" />
            Notifications
          </h2>
          <div className="space-y-4">
            <label className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 cursor-pointer">
              <div>
                <p className="font-medium text-gray-800">Notifications SMS</p>
                <p className="text-sm text-gray-600">Recevoir des SMS pour les mises à jour</p>
              </div>
              <input
                type="checkbox"
                checked={notifications.sms}
                onChange={(e) => setNotifications({ ...notifications, sms: e.target.checked })}
                className="w-5 h-5 text-primary-500 rounded focus:ring-primary-500"
              />
            </label>

            <label className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 cursor-pointer">
              <div>
                <p className="font-medium text-gray-800">Notifications WhatsApp</p>
                <p className="text-sm text-gray-600">Recevoir des messages WhatsApp</p>
              </div>
              <input
                type="checkbox"
                checked={notifications.whatsapp}
                onChange={(e) => setNotifications({ ...notifications, whatsapp: e.target.checked })}
                className="w-5 h-5 text-primary-500 rounded focus:ring-primary-500"
              />
            </label>

            <label className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 cursor-pointer">
              <div>
                <p className="font-medium text-gray-800">Notifications Email</p>
                <p className="text-sm text-gray-600">Recevoir des emails de confirmation</p>
              </div>
              <input
                type="checkbox"
                checked={notifications.email}
                onChange={(e) => setNotifications({ ...notifications, email: e.target.checked })}
                className="w-5 h-5 text-primary-500 rounded focus:ring-primary-500"
              />
            </label>
          </div>
        </div>

        <div className="card">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">
            Support
          </h2>
          <button className="btn-secondary w-full flex items-center justify-center gap-2">
            <MessageCircle className="w-5 h-5" />
            Contacter via WhatsApp (0669602138)
          </button>
        </div>

        <div className="card bg-red-50 border-2 border-red-200">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">
            Zone dangereuse
          </h2>
          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-600 transition-colors w-full flex items-center justify-center gap-2"
          >
            <LogOut className="w-5 h-5" />
            Se déconnecter
          </button>
        </div>
      </main>
    </div>
  );
}
