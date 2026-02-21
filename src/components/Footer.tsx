import { Facebook, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-white pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {/* Brand */}
                    <div className="space-y-4">
                        <h3 className="text-xl font-serif font-bold tracking-wide">
                            MAISON DE SANDRA<span className="text-rose-400">.</span>
                        </h3>
                        <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
                            Votre destination beauté pour des soins d'exception. Révélez votre éclat naturel grâce à notre expertise et nos produits de qualité.
                        </p>
                        <div className="flex space-x-4 pt-2">
                            <a href="#" className="text-gray-400 hover:text-rose-400 transition-colors">
                                <Instagram size={20} />
                            </a>
                            <a href="#" className="text-gray-400 hover:text-rose-400 transition-colors">
                                <Facebook size={20} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="space-y-4">
                        <h4 className="text-lg font-medium text-rose-400">Navigation</h4>
                        <ul className="space-y-2">
                            <li>
                                <Link to="/" className="block text-gray-300 hover:text-white transition-colors text-sm">
                                    Accueil
                                </Link>
                            </li>
                            <li>
                                <Link to="/services" className="text-gray-300 hover:text-white transition-colors text-sm">
                                    Prestations
                                </Link>
                            </li>
                            <li>
                                <Link to="/a-propos" className="text-gray-300 hover:text-white transition-colors text-sm">
                                    À Propos
                                </Link>
                            </li>
                            <li>
                                <Link to="/contact" className="text-gray-300 hover:text-white transition-colors text-sm">
                                    Contact
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="space-y-4">
                        <h4 className="text-lg font-medium text-rose-400">Contact</h4>
                        <ul className="space-y-4">
                            <li className="flex items-start space-x-3">
                                <MapPin size={18} className="text-rose-500 mt-0.5 flex-shrink-0" />
                                <span className="text-gray-300 text-sm">
                                    28 Rue Gioffredo,<br />
                                    06000 Nice, France
                                </span>
                            </li>
                            <li className="flex items-center space-x-3">
                                <Phone size={18} className="text-rose-500 flex-shrink-0" />
                                <span className="text-gray-300 text-sm">+33 6 48 99 85 70</span>
                            </li>
                            <li className="flex items-center space-x-3">
                                <Mail size={18} className="text-rose-500 flex-shrink-0" />
                                <a href="mailto:contact@maisondesandrabeaute.com" className="text-gray-300 text-sm hover:text-white transition-colors">
                                    contact@maisondesandrabeaute.com
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-800 mt-12 pt-8 text-center">
                    <p className="text-gray-500 text-xs">
                        &copy; {new Date().getFullYear()} Maison de Sandra Beauté. Tous droits réservés.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
