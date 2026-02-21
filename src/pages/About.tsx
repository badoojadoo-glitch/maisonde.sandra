const About = () => {
    return (
        <div className="min-h-screen bg-white py-12 md:py-24">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
                <div className="text-center space-y-6">
                    <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900">À Propos de Sandra</h1>
                    <div className="w-24 h-1 bg-rose-400 mx-auto rounded-full"></div>
                    <p className="text-xl text-gray-500 leading-relaxed font-light">
                        "La beauté est un art que je cultive avec passion depuis plus de 10 ans."
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div className="rounded-2xl overflow-hidden shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500">
                        <img
                            src="/about.jpg"
                            alt="Portrait Esthéticienne"
                            className="w-full h-auto object-cover"
                        />
                    </div>
                    <div className="space-y-6">
                        <h2 className="text-2xl font-serif font-bold text-gray-800">Mon Parcours</h2>
                        <p className="text-gray-600 leading-relaxed">
                            Diplômée d'État en esthétique-cosmétique, j'ai perfectionné mon savoir-faire auprès de grandes maisons parisiennes avant d'ouvrir mon propre salon.
                            <br /><br />
                            Ma philosophie repose sur une approche holistique : chaque soin est personnalisé pour répondre aux besoins uniques de votre peau tout en vous offrant un moment de détente absolue.
                        </p>

                        <h3 className="text-xl font-serif font-bold text-gray-800 pt-4">Mes Diplômes & Certifications</h3>
                        <ul className="list-disc list-inside space-y-2 text-gray-600">
                            <li>BTS Esthétique-Cosmétique</li>
                            <li>Formation Expert Soins Visage Anti-Âge</li>
                            <li>Certificat Modelage du Monde</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
