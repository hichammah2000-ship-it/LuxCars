import React from 'react';
import { motion } from 'framer-motion';
import Button from '../components/Button';
import { ArrowRight, Car, UserCheck, Calendar, Bell, Phone } from 'lucide-react';

const Home = () => {
    return (
        <>
            <div style={{ position: 'relative', height: '100vh', width: '100%', overflow: 'hidden' }}>
                {/* Hero Background */}
                <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    zIndex: -1
                }}>
                    <div style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        background: 'linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(0,0,0,0.8))',
                        zIndex: 1
                    }} />
                    <img
                        src="/hero-image.png"
                        alt="Luxury Car Hero"
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                </div>

                {/* Hero Content */}
                <div className="container" style={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    paddingTop: '4rem'
                }}>
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 style={{
                            color: 'var(--color-accent)',
                            textTransform: 'uppercase',
                            letterSpacing: '4px',
                            fontSize: '1rem',
                            marginBottom: '1rem'
                        }}>
                            L'Excellence Automobile
                        </h2>
                        <h1 style={{
                            fontSize: '5rem',
                            maxWidth: '800px',
                            lineHeight: 1.1,
                            marginBottom: '2rem'
                        }}>
                            Conduisez l'Exceptionnel.
                        </h1>
                        <p style={{
                            fontSize: '1.2rem',
                            color: 'var(--color-text-secondary)',
                            maxWidth: '600px',
                            marginBottom: '3rem'
                        }}>
                            Une flotte exclusive de véhicules de prestige pour une expérience de conduite inoubliable. Service de conciergerie inclus.
                        </p>

                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <Button variant="primary" onClick={() => window.location.href = '/collection'}>
                                Découvrir la Collection <ArrowRight size={18} />
                            </Button>
                            <Button variant="outline" onClick={() => document.getElementById('services').scrollIntoView({ behavior: 'smooth' })}>
                                Nos Services
                            </Button>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Services Section */}
            <div id="services" style={{ padding: '8rem 0', background: 'var(--color-bg-secondary)' }}>
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        style={{ textAlign: 'center', marginBottom: '6rem' }}
                    >
                        <h2 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Nos Services Exclusifs</h2>
                        <p style={{ color: 'var(--color-text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
                            Une gamme complète de prestations haut de gamme pour répondre à toutes vos exigences.
                        </p>
                    </motion.div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' }}>
                        {/* Service 1 */}
                        <ServiceCard
                            title="Location de Voitures de Luxe"
                            description="Service de location haut de gamme offrant une collection exclusive de supercars, SUV premium et berlines de luxe. Livraison disponible partout au Maroc avec assurance premium incluse."
                            points={[
                                "Flotte de véhicules de prestige",
                                "Livraison sur demande",
                                "Assurance et assistance incluses",
                                "Options de location courte et longue durée"
                            ]}
                            cta="Voir Notre Collection"
                            link="/collection"
                            icon={<Car size={32} color="var(--color-accent)" />}
                        />

                        {/* Service 2 */}
                        <ServiceCard
                            title="Chauffeur Privé"
                            description="Service de chauffeur professionnel, certifié et multilingue, dédié à vos déplacements privés ou business. Véhicules haut de gamme, discrétion totale et confort absolu."
                            points={[
                                "Chauffeurs formés & expérimentés",
                                "Service discret et ponctuel",
                                "Véhicules de luxe inclus",
                                "Déplacements privés, professionnels & VIP"
                            ]}
                            cta="Réserver un Chauffeur"
                            link="/contact"
                            icon={<UserCheck size={32} color="var(--color-accent)" />}
                        />

                        {/* Service 3 */}
                        <ServiceCard
                            title="Événements & Mariages"
                            description="Organisation complète de cortèges de luxe, arrivées en supercar, shootings photo et gestion des déplacements pour mariages, fiançailles et événements spéciaux."
                            points={[
                                "Arrivées spectaculaires en supercar",
                                "Gestion complète des cortèges",
                                "Shooting photo professionnel",
                                "Service personnalisé pour chaque événement"
                            ]}
                            cta="Planifier un Événement"
                            link="/contact"
                            icon={<Calendar size={32} color="var(--color-accent)" />}
                        />

                        {/* Service 4 */}
                        <ServiceCard
                            title="Conciergerie Premium"
                            description="Service de conciergerie 5 étoiles pour organiser vos voyages, réservations exclusives, accès VIP et expériences personnalisées. Nous répondons à toutes vos demandes."
                            points={[
                                "Réservations hôtels & restaurants",
                                "Accès VIP & événements privés",
                                "Organisation de voyages sur mesure",
                                "Assistance dédiée 24/7"
                            ]}
                            cta="Contacter la Conciergerie"
                            link="/contact"
                            icon={<Bell size={32} color="var(--color-accent)" />}
                        />

                        {/* Service 5 */}
                        <ServiceCard
                            title="Assistance VIP 24/7"
                            description="Assistance complète disponible à tout moment. Remplacement immédiat du véhicule, support téléphonique dédié et intervention rapide pour garantir votre tranquillité."
                            points={[
                                "Support 24h/24 et 7j/7",
                                "Intervention rapide",
                                "Véhicule de remplacement",
                                "Assistance personnalisée"
                            ]}
                            cta="Nous Contacter"
                            link="/contact"
                            icon={<Phone size={32} color="var(--color-accent)" />}
                        />
                    </div>
                </div>
            </div>
        </>
    );
};

const ServiceCard = ({ title, description, points, cta, link, icon }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass-panel"
        style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', height: '100%' }}
    >
        <div style={{ marginBottom: '1.5rem' }}>{icon}</div>
        <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{title}</h3>
        <p style={{ color: 'var(--color-text-secondary)', marginBottom: '1.5rem', lineHeight: '1.6' }}>
            {description}
        </p>
        <ul style={{ listStyle: 'none', padding: 0, marginBottom: '2rem', flex: 1 }}>
            {points.map((point, index) => (
                <li key={index} style={{ marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-text-secondary)' }}>
                    <span style={{ color: 'var(--color-accent)', fontSize: '1.2rem' }}>•</span>
                    {point}
                </li>
            ))}
        </ul>
        {cta && (
            <Button variant="outline" onClick={() => window.location.href = link} style={{ width: '100%' }}>
                {cta}
            </Button>
        )}
    </motion.div>
);

export default Home;
