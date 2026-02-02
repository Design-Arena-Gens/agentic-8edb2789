'use client';

import { useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { Upload, Image as ImageIcon, Video, ArrowLeft, MessageSquare } from 'lucide-react';

export default function ServiceRequestPage() {
  const router = useRouter();
  const params = useParams();
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [files, setFiles] = useState<File[]>([]);
  const [comments, setComments] = useState('');

  const serviceTypes = {
    diagnostic: 'Diagnostic uniquement',
    'diagnostic-cleaning': 'Diagnostic + Nettoyage',
    disinfection: 'Désinfection / Élimination des odeurs',
  };

  const serviceOptions = [
    'Évaluation de la propreté',
    'Détection d\'humidité',
    'Analyse des odeurs',
    'Identification des bactéries',
    'Recommandations personnalisées',
  ];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles(Array.from(e.target.files));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('serviceRequest', JSON.stringify({
      type: params.type,
      services: selectedServices,
      files: files.map(f => f.name),
      comments,
    }));
    router.push('/appointment');
  };

  const toggleService = (service: string) => {
    setSelectedServices(prev =>
      prev.includes(service)
        ? prev.filter(s => s !== service)
        : [...prev, service]
    );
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
              {serviceTypes[params.type as keyof typeof serviceTypes]}
            </h1>
            <p className="text-sm text-gray-600">Remplissez les détails</p>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-8">
        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="card">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">
              Sélectionnez les options
            </h2>
            <div className="space-y-3">
              {serviceOptions.map((option, index) => (
                <label
                  key={index}
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={selectedServices.includes(option)}
                    onChange={() => toggleService(option)}
                    className="w-5 h-5 text-primary-500 rounded focus:ring-primary-500"
                  />
                  <span className="text-gray-700">{option}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="card">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">
              <Upload className="w-5 h-5 inline mr-2" />
              Photos ou vidéo du lieu
            </h2>
            <p className="text-sm text-gray-600 mb-4">
              Ajoutez des photos ou une courte vidéo pour nous aider à mieux comprendre vos besoins
            </p>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
              <input
                type="file"
                id="file-upload"
                multiple
                accept="image/*,video/*"
                onChange={handleFileChange}
                className="hidden"
              />
              <label
                htmlFor="file-upload"
                className="cursor-pointer"
              >
                <div className="flex justify-center gap-4 mb-4">
                  <ImageIcon className="w-8 h-8 text-gray-400" />
                  <Video className="w-8 h-8 text-gray-400" />
                </div>
                <p className="text-gray-600">
                  Cliquez pour télécharger des fichiers
                </p>
                <p className="text-sm text-gray-500 mt-2">
                  Images ou vidéos (max 50MB)
                </p>
              </label>
            </div>
            {files.length > 0 && (
              <div className="mt-4">
                <p className="text-sm font-medium text-gray-700 mb-2">
                  Fichiers sélectionnés :
                </p>
                <ul className="text-sm text-gray-600 space-y-1">
                  {files.map((file, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-primary-500 rounded-full"></span>
                      {file.name}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="card">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">
              <MessageSquare className="w-5 h-5 inline mr-2" />
              Commentaires additionnels
            </h2>
            <textarea
              value={comments}
              onChange={(e) => setComments(e.target.value)}
              rows={5}
              className="input-field resize-none"
              placeholder="Décrivez vos besoins spécifiques, zones problématiques, etc."
            />
          </div>

          <button
            type="submit"
            className="btn-primary w-full"
            disabled={selectedServices.length === 0}
          >
            Continuer vers le rendez-vous
          </button>
        </form>
      </main>
    </div>
  );
}
