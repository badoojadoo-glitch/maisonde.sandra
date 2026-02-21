import { CheckCircle } from 'lucide-react';

const Services = () => {
    const categories = [
        {
            title: "Soins Visage",
            items: [
                { name: "Soin Éclat Fondamental", price: "75€", duration: "60 min", description: "Nettoyage profond et hydratation intense." },
                { name: "Soin Anti-Âge Global", price: "95€", duration: "75 min", description: "Lissant, repulpant et régénérant." },
                { name: "Soin Purifiant", price: "70€", duration: "60 min", description: "Pour les peaux mixtes à grasses." },
            ]
        },
        {
            title: "Soins Corps",
            items: [
                { name: "Gommage Corps", price: "45€", duration: "30 min", description: "Exfoliation complète pour une peau douce." },
                { name: "Modelage Californien", price: "80€", duration: "60 min", description: "Mouvements fluides et enveloppants." },
                { name: "Soin Dos Décontractant", price: "55€", duration: "45 min", description: "Cible les tensions musculaires du dos." },
            ]
        },
        {
            title: "Épilations",
            items: [
                { name: "Jambes Complètes", price: "30€", duration: "30 min", description: "" },
                { name: "Maillot Intégral", price: "25€", duration: "20 min", description: "" },
                { name: "Sourcils Création", price: "15€", duration: "15 min", description: "" },
            ]
        }
    ];

    return (
        <div className="min-h-screen bg-gray-50 py-12 md:py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16 space-y-4">
                    <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900">Nos Prestations</h1>
                    <p className="text-gray-500 max-w-2xl mx-auto text-lg">
                        Découvrez notre carte de soins conçue pour votre bien-être.
                    </p>
                </div>

                <div className="space-y-16">
                    {categories.map((category, idx) => (
                        <div key={idx} className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                            <div className="bg-rose-50 px-8 py-6 border-b border-rose-100">
                                <h2 className="text-2xl font-serif font-bold text-gray-800">{category.title}</h2>
                            </div>
                            <div className="divide-y divide-gray-100">
                                {category.items.map((item, itemIdx) => (
                                    <div key={itemIdx} className="p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:bg-gray-50 transition-colors">
                                        <div className="space-y-1 flex-1">
                                            <div className="flex items-center gap-2">
                                                <h3 className="text-lg font-bold text-gray-900">{item.name}</h3>
                                                {item.description && <CheckCircle size={14} className="text-rose-400" />}
                                            </div>
                                            {item.description && <p className="text-gray-500 text-sm">{item.description}</p>}
                                        </div>
                                        <div className="text-right w-full md:w-auto flex justify-between md:block items-center">
                                            <div className="text-xl font-bold text-rose-500">{item.price}</div>
                                            <div className="text-sm text-gray-400">{item.duration}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Services;
