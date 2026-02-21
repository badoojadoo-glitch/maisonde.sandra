import { Link } from 'react-router-dom';
import { Sparkles, Calendar, Star } from 'lucide-react';

const Home = () => {
    return (
        <div className="flex flex-col min-h-screen">
            {/* Hero Section */}
            <section className="relative h-[80vh] flex items-center justify-center bg-gray-900 overflow-hidden">
                {/* Background Image Placeholder or Gradient */}
                <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 to-gray-900/60 z-10" />
                <div
                    className="absolute inset-0 bg-cover bg-center opacity-50"
                    style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80")' }}
                />

                <div className="relative z-20 text-center px-4 max-w-4xl mx-auto space-y-8 animate-fade-in-up">
                    <h1 className="text-5xl md:text-7xl font-serif text-white font-bold tracking-tight leading-tight drop-shadow-lg">
                        Révélez votre <span className="text-rose-400 italic">beauté unique</span>
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-200 font-light tracking-wide max-w-2xl mx-auto">
                        Soins esthétiques haute couture pour le visage et le corps.
                    </p>
                    <div className="pt-8 flex flex-col sm:flex-row justify-center gap-4">
                        <Link
                            to="/reservation"
                            className="px-8 py-4 bg-rose-500 hover:bg-rose-600 text-white rounded-full font-medium text-lg transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1 flex items-center justify-center gap-2"
                        >
                            <Calendar size={20} />
                            Prendre Rendez-vous
                        </Link>
                        <Link
                            to="/services"
                            className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white border border-white/30 rounded-full font-medium text-lg transition-all flex items-center justify-center gap-2"
                        >
                            <Sparkles size={20} />
                            Découvrir les Soins
                        </Link>
                    </div>
                </div>
            </section>

            {/* Featured Services */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16 space-y-4">
                        <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900">Nos Soins Vedettes</h2>
                        <div className="w-24 h-1 bg-rose-400 mx-auto rounded-full"></div>
                        <p className="text-gray-500 max-w-2xl mx-auto text-lg">
                            Une sélection de nos traitements les plus demandés pour un résultat immédiat.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* Service 1 */}
                        <div className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
                            <div className="h-64 overflow-hidden">
                                <img
                                    src="https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                                    alt="Soin Visage"
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                            </div>
                            <div className="p-8 bg-white">
                                <h3 className="text-xl font-bold text-gray-900 mb-2">Soin Éclat Visage</h3>
                                <p className="text-gray-600 mb-4">Un bain d'hydratation et de lumière pour votre peau.</p>
                                <Link to="/services" className="text-rose-500 font-medium hover:text-rose-600 flex items-center gap-1 group-hover:gap-2 transition-all">
                                    En savoir plus <span>→</span>
                                </Link>
                            </div>
                        </div>

                        {/* Service 2 */}
                        <div className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
                            <div className="h-64 overflow-hidden">
                                <img
                                    src="https://images.unsplash.com/photo-1519823551278-64ac927ac4ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                                    alt="Modelage Corps"
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                            </div>
                            <div className="p-8 bg-white">
                                <h3 className="text-xl font-bold text-gray-900 mb-2">Modelage Relaxant</h3>
                                <p className="text-gray-600 mb-4">Détente absolue aux huiles précieuses.</p>
                                <Link to="/services" className="text-rose-500 font-medium hover:text-rose-600 flex items-center gap-1 group-hover:gap-2 transition-all">
                                    En savoir plus <span>→</span>
                                </Link>
                            </div>
                        </div>

                        {/* Service 3 */}
                        <div className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
                            <div className="h-64 overflow-hidden">
                                <img
                                    src="https://images.unsplash.com/photo-1560750588-73207b1ef5b8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                                    alt="Beauté du Regard"
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                            </div>
                            <div className="p-8 bg-white">
                                <h3 className="text-xl font-bold text-gray-900 mb-2">Beauté du Regard</h3>
                                <p className="text-gray-600 mb-4">Rehaussement et teinture pour un regard intense.</p>
                                <Link to="/services" className="text-rose-500 font-medium hover:text-rose-600 flex items-center gap-1 group-hover:gap-2 transition-all">
                                    En savoir plus <span>→</span>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimonials / Trust */}
            <section className="py-20 bg-rose-50">
                <div className="max-w-4xl mx-auto px-4 text-center space-y-8">
                    <div className="flex justify-center space-x-1 text-yellow-400">
                        {[...Array(5)].map((_, i) => <Star key={i} fill="currentColor" />)}
                    </div>
                    <blockquote className="text-2xl md:text-3xl font-serif text-gray-800 italic leading-relaxed">
                        "Une expérience inoubliable. L'attention aux détails et le professionnalisme de Sandra sont incomparables."
                    </blockquote>
                    <cite className="block text-gray-500 font-medium not-italic">- Sophie M., Cliente fidèle</cite>
                </div>
            </section>
        </div>
    );
};

export default Home;
