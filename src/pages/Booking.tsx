import { Calendar } from 'lucide-react';

const Booking = () => {
    return (
        <div className="min-h-screen bg-gray-50 py-12 md:py-24 flex flex-col items-center">
            <div className="max-w-4xl w-full px-4 sm:px-6 lg:px-8 space-y-8 text-center">
                <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900">Réservation en Ligne</h1>
                <p className="text-gray-500 text-lg">
                    Choisissez votre créneau idéal en quelques clics.
                </p>

                {/* Calendly Placeholder */}
                <div className="bg-white rounded-3xl shadow-lg border border-gray-200 p-8 md:p-12 min-h-[500px] flex flex-col items-center justify-center space-y-6 animate-pulse-slow">
                    <div className="w-20 h-20 bg-rose-100 rounded-full flex items-center justify-center text-rose-500 mb-4">
                        <Calendar size={40} />
                    </div>
                    <h3 className="text-xl font-medium text-gray-900">Module de Réservation</h3>
                    <p className="text-gray-400 max-w-md">
                        Ici s'affichera votre calendrier Calendly ou autre système de réservation.
                        <br />
                        (Intégration à venir)
                    </p>
                    <button className="px-6 py-3 bg-gray-100 text-gray-400 rounded-lg cursor-not-allowed font-medium text-sm">
                        Chargement du calendrier...
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Booking;
