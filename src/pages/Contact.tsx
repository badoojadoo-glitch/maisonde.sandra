import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const Contact = () => {
    return (
        <div className="min-h-screen bg-white py-12 md:py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16 space-y-4">
                    <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900">Contact</h1>
                    <p className="text-gray-500 max-w-2xl mx-auto text-lg">
                        Une question ? Envie de prendre rendez-vous ? N'hésitez pas à nous contacter.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-lg">
                    {/* Contact Details */}
                    <div className="space-y-8">
                        <div className="bg-rose-50 p-8 rounded-3xl space-y-6">
                            <h2 className="text-2xl font-serif font-bold text-gray-800 mb-6">Nos Coordonnées</h2>
                            <div className="flex items-start space-x-4">
                                <MapPin className="text-rose-500 mt-1 flex-shrink-0" size={24} />
                                <div>
                                    <h3 className="font-bold text-gray-900">Adresse</h3>
                                    <p className="text-gray-600">28 Rue Gioffredo<br />06000 Nice</p>
                                </div>
                            </div>
                            <div className="flex items-center space-x-4">
                                <Phone className="text-rose-500 flex-shrink-0" size={24} />
                                <div>
                                    <h3 className="font-bold text-gray-900">Téléphone</h3>
                                    <a href="tel:+33648998570" className="text-gray-600 hover:text-rose-500 transition-colors">+33 6 48 99 85 70</a>
                                </div>
                            </div>
                            <div className="flex items-center space-x-4">
                                <Mail className="text-rose-500 flex-shrink-0" size={24} />
                                <div>
                                    <h3 className="font-bold text-gray-900">Email</h3>
                                    <a href="mailto:contact@maisondesandrabeaute.com" className="text-gray-600 hover:text-rose-500 transition-colors">contact@maisondesandrabeaute.com</a>
                                </div>
                            </div>
                        </div>

                        <div className="bg-gray-900 text-white p-8 rounded-3xl space-y-6">
                            <h2 className="text-2xl font-serif font-bold text-rose-400 mb-6 flex items-center gap-2">
                                <Clock size={24} /> Horaires d'ouverture
                            </h2>
                            <ul className="space-y-3">
                                <li className="flex justify-between">
                                    <span>Lundi</span>
                                    <span className="text-gray-400">Fermé</span>
                                </li>
                                <li className="flex justify-between">
                                    <span>Mardi - Vendredi</span>
                                    <span className="text-gray-400">10h00 - 19h00</span>
                                </li>
                                <li className="flex justify-between">
                                    <span>Samedi</span>
                                    <span className="text-gray-400">09h00 - 17h00</span>
                                </li>
                                <li className="flex justify-between">
                                    <span>Dimanche</span>
                                    <span className="text-gray-400">Fermé</span>
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Map Placeholder */}
                    <div className="h-full min-h-[400px] bg-gray-200 rounded-3xl overflow-hidden relative shadow-inner">
                        <iframe
                            src="https://maps.google.com/maps?width=100%25&height=600&hl=fr&q=28%20Rue%20Gioffredo,%2006000%20Nice&t=&z=15&ie=UTF8&iwloc=B&output=embed"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Plan d'accès"
                            className="grayscale hover:grayscale-0 transition-all duration-500 opacity-80 hover:opacity-100"
                        ></iframe>
                        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-4 py-2 rounded-lg text-sm font-medium shadow-md">
                            Plan Google Maps
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
