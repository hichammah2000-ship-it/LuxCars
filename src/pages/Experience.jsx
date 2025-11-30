import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Star, Shield, Zap, Award } from 'lucide-react';
import Button from '../components/Button';

const Experience = () => {
    const steps = [
        { title: "Réservation Simple", desc: "Choisissez votre véhicule et vos dates en quelques clics." },
        { title: "Confirmation Instantanée", desc: "Réception immédiate de votre contrat et détails." },
        { title: "Livraison VIP", desc: "Nous livrons le véhicule à votre porte, hôtel ou aéroport." },
        { title: "Conduite d'Exception", desc: "Profitez de la performance et du luxe absolu." },
        { title: "Retour Flexible", desc: "Nous récupérons le véhicule où vous le souhaitez." }
    ];

    return (
        <div style={{ paddingTop: '8rem', paddingBottom: '4rem' }}>

            {/* Hero Section */}
            <div className="container" style={{ marginBottom: '8rem', textAlign: 'center' }}>
                <motion.h1
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    style={{ fontSize: '5rem', marginBottom: '2rem', lineHeight: '1.1' }}
                >
                    L'Art de <span className="text-gold">Vivre</span>
                </motion.h1>
                <p style={{ fontSize: '1.5rem', color: 'var(--color-text-secondary)', maxWidth: '800px', margin: '0 auto', fontStyle: 'italic' }}>
                    "Chaque véhicule LUXE DRIVE est plus qu'un moyen de transport : c'est une émotion, une signature. Nous offrons bien plus qu'une voiture : une expérience taillée sur mesure."
                </p>
            </div>

            {/* Timeline Section */}
            <div style={{ background: 'var(--color-bg-secondary)', padding: '6rem 0' }}>
                <div className="container">
                    <h2 style={{ textAlign: 'center', marginBottom: '4rem', fontSize: '3rem' }}>Votre Parcours Client</h2>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', maxWidth: '800px', margin: '0 auto' }}>
                        {steps.map((step, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}
                            >
                                <div style={{
                                    width: '50px',
                                    height: '50px',
                                    background: 'var(--color-accent)',
                                    color: 'black',
                                    borderRadius: '50%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontWeight: 'bold',
                                    fontSize: '1.2rem',
                                    flexShrink: 0
                                }}>
                                    {index + 1}
                                </div>
                                <div className="glass-panel" style={{ padding: '2rem', flex: 1 }}>
                                    <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{step.title}</h3>
                                    <p style={{ color: 'var(--color-text-secondary)' }}>{step.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Why Us Section */}
            <div className="container" style={{ marginTop: '8rem', marginBottom: '8rem' }}>
                <h2 style={{ textAlign: 'center', marginBottom: '4rem', fontSize: '3rem' }}>Pourquoi LUXE DRIVE ?</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
                    <div style={{ textAlign: 'center' }}>
                        <Star size={48} color="var(--color-accent)" style={{ marginBottom: '1rem' }} />
                        <h3 style={{ marginBottom: '1rem' }}>Véhicules Neufs</h3>
                        <p style={{ color: 'var(--color-text-secondary)' }}>Flotte constamment renouvelée et entretenue.</p>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                        <Shield size={48} color="var(--color-accent)" style={{ marginBottom: '1rem' }} />
                        <h3 style={{ marginBottom: '1rem' }}>Sécurité Totale</h3>
                        <p style={{ color: 'var(--color-text-secondary)' }}>Assurance tous risques et assistance 24/7.</p>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                        <Zap size={48} color="var(--color-accent)" style={{ marginBottom: '1rem' }} />
                        <h3 style={{ marginBottom: '1rem' }}>Performance</h3>
                        <p style={{ color: 'var(--color-text-secondary)' }}>Les modèles les plus puissants du marché.</p>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                        <Award size={48} color="var(--color-accent)" style={{ marginBottom: '1rem' }} />
                        <h3 style={{ marginBottom: '1rem' }}>Service Premium</h3>
                        <p style={{ color: 'var(--color-text-secondary)' }}>Une équipe dédiée à votre satisfaction.</p>
                    </div>
                </div>
            </div>

            {/* CTA Section */}
            <div style={{ textAlign: 'center', padding: '6rem 0', background: 'linear-gradient(to top, var(--color-bg-secondary), transparent)' }}>
                <div className="container">
                    <h2 style={{ fontSize: '3rem', marginBottom: '2rem' }}>Prêt à vivre l'exceptionnel ?</h2>
                    <Button variant="primary" onClick={() => window.location.href = '/collection'}>
                        Réserver Maintenant
                    </Button>
                </div>
            </div>

        </div>
    );
};

export default Experience;
