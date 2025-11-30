import React from 'react';
import { motion } from 'framer-motion';
import { Car, User, Camera, Star, Shield, ArrowRight } from 'lucide-react';
import Button from '../components/Button';

const Services = () => {
    const services = [
        {
            icon: <Car size={40} color="var(--color-accent)" />,
            title: "Location de Voitures de Luxe",
            description: "Accédez à une collection exclusive de supercars, SUV premium et berlines d'exception. Assurance premium incluse et livraison partout au Maroc.",
            cta: "Voir notre collection",
            link: "/collection"
        },
        {
            icon: <User size={40} color="var(--color-accent)" />,
            title: "Chauffeur Privé",
            description: "Chauffeurs certifiés, discrets et multilingues pour vos déplacements privés ou business. À bord de Rolls Royce ou Mercedes Maybach.",
            cta: "Réserver un chauffeur",
            link: "/booking/chauffeur" // Placeholder link
        },
        {
            icon: <Camera size={40} color="var(--color-accent)" />,
            title: "Événements & Mariages",
            description: "Arrivée spectaculaire en supercar, cortèges de luxe ou shooting photos. Nous sublimons vos moments les plus précieux.",
            cta: "Planifier un événement",
            link: "/contact" // Placeholder link
        },
        {
            icon: <Star size={40} color="var(--color-accent)" />,
            title: "Conciergerie Premium",
            description: "Réservation d'hôtels 5 étoiles, tables VIP, accès clubs privés et organisation de voyages sur mesure.",
            cta: "Contacter la conciergerie",
            link: "/contact" // Placeholder link
        },
        {
            icon: <Shield size={40} color="var(--color-accent)" />,
            title: "Assistance VIP 24/7",
            description: "Support téléphonique dédié, assistance mécanique immédiate et véhicule de remplacement en toutes circonstances.",
            cta: "En savoir plus",
            link: "/support" // Placeholder link
        }
    ];

    return (
        <div style={{ paddingTop: '8rem', paddingBottom: '4rem' }}>
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '6rem' }}>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        style={{ fontSize: '4rem', marginBottom: '1.5rem' }}
                    >
                        Nos Services <span className="text-gold">Exclusifs</span>
                    </motion.h1>
                    <p style={{ color: 'var(--color-text-secondary)', maxWidth: '600px', margin: '0 auto', fontSize: '1.2rem' }}>
                        Au-delà de la conduite, nous offrons un écosystème de luxe conçu pour répondre à vos exigences les plus élevées.
                    </p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '3rem' }}>
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="glass-panel"
                            style={{ padding: '3rem', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '1.5rem' }}
                        >
                            <div style={{ padding: '1rem', background: 'rgba(212, 175, 55, 0.1)', borderRadius: '50%' }}>
                                {service.icon}
                            </div>
                            <h3 style={{ fontSize: '1.8rem' }}>{service.title}</h3>
                            <p style={{ color: 'var(--color-text-secondary)', lineHeight: '1.6' }}>
                                {service.description}
                            </p>
                            <div style={{ marginTop: 'auto', paddingTop: '1rem' }}>
                                <Button variant="outline" onClick={() => window.location.href = service.link}>
                                    {service.cta} <ArrowRight size={16} />
                                </Button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Services;
