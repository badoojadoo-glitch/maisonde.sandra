import React from "react";
import { MapPin, Phone, Mail } from "lucide-react";
import { CONTACT } from "../constants";

const ContactInfo: React.FC = () => (
    <div className="space-y-6">
        <div className="bg-rose-50 p-8 rounded-3xl">
            <h2 className="text-2xl font-serif font-bold text-gray-800 mb-6">Nos Coordonnées</h2>
            <div className="flex items-start space-x-4">
                <MapPin className="text-rose-500 mt-1 flex-shrink-0" size={24} />
                <div>
                    <h3 className="font-bold text-gray-900">Adresse</h3>
                    <p className="text-gray-600" dangerouslySetInnerHTML={{ __html: CONTACT.address.replace(/\n/g, "<br/>") }} />
                </div>
            </div>
            <div className="flex items-center space-x-4 mt-4">
                <Phone className="text-rose-500 flex-shrink-0" size={24} />
                <div>
                    <h3 className="font-bold text-gray-900">Téléphone</h3>
                    <a href={`tel:${CONTACT.phone}`} className="text-gray-600 hover:text-rose-500 transition-colors">{CONTACT.phone}</a>
                </div>
            </div>
            <div className="flex items-center space-x-4 mt-4">
                <Mail className="text-rose-500 flex-shrink-0" size={24} />
                <div>
                    <h3 className="font-bold text-gray-900">Email</h3>
                    <a href={`mailto:${CONTACT.email}`} className="text-gray-600 hover:text-rose-500 transition-colors">{CONTACT.email}</a>
                </div>
            </div>
        </div>
    </div>
);

export default ContactInfo;
