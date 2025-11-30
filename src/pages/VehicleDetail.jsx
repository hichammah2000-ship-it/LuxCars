import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { vehicles } from '../data/vehicles';
import Button from '../components/Button';
import { ArrowLeft, Gauge, Zap, Calendar, Shield, Music, Wind } from 'lucide-react';

const VehicleDetail = () => {
    const { id } = useParams();
    const car = vehicles.find(v => v.id === id);

    if (!car) {
        return (
            <div className="container" style={{ paddingTop: '8rem', textAlign: 'center' }}>
                <h1>Véhicule non trouvé</h1>
                <Link to="/collection">Retour à la collection</Link>
            </div>
        );
    }

    return (
        <div style={{ paddingBottom: '4rem' }}>
            {/* Immersive Header */}
            <div style={{ position: 'relative', height: '80vh', width: '100%', overflow: 'hidden' }}>
                <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    background: 'linear-gradient(to bottom, rgba(0,0,0,0.2), rgba(0,0,0,1))',
                    zIndex: 1
                }} />
                <img
                    src={car.images.main}
                    alt={car.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />

                <div className="container" style={{
                    position: 'absolute',
                    bottom: '4rem',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    zIndex: 2,
                    width: '100%'
                }}>
                    <Link to="/collection" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-text-secondary)', marginBottom: '1rem' }}>
                        <ArrowLeft size={20} /> Retour
                    </Link>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        style={{ fontSize: '4rem', marginBottom: '0.5rem' }}
                    >
                        {car.name}
                    </motion.h1>
                    <p style={{ fontSize: '1.5rem', color: 'var(--color-accent)' }}>
                        {car.pricePerDay}€ <span style={{ fontSize: '1rem', color: 'white' }}>/ jour</span>
                    </p>
                </div>
            </div>

            <div className="container" style={{ marginTop: '4rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '4rem' }}>

                    {/* Main Content */}
                    <div>
                        <section style={{ marginBottom: '4rem' }}>
                            <h2 style={{ marginBottom: '2rem', fontSize: '2rem' }}>Performance & Spécifications</h2>
                            <div style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(2, 1fr)',
                                gap: '2rem'
                            }}>
                                <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                    <Zap size={32} color="var(--color-accent)" />
                                    <div>
                                        <div style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>Puissance</div>
                                        <div style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{car.specs.power}</div>
                                    </div>
                                </div>
                                <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                    <Gauge size={32} color="var(--color-accent)" />
                                    <div>
                                        <div style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>0-100 km/h</div>
                                        <div style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{car.specs.acceleration}</div>
                                    </div>
                                </div>
                                <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                    <Wind size={32} color="var(--color-accent)" />
                                    <div>
                                        <div style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>Moteur</div>
                                        <div style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{car.specs.engine}</div>
                                    </div>
                                </div>
                                <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                    <div style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>Transmission</div>
                                    <div style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{car.specs.transmission}</div>
                                </div>
                            </div>
                        </section>

                        <section style={{ marginBottom: '4rem' }}>
                            <h2 style={{ marginBottom: '2rem', fontSize: '2rem' }}>Équipements de Luxe</h2>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                {car.features.map((feature, index) => (
                                    <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '1rem', borderBottom: '1px solid var(--color-border)' }}>
                                        <div style={{ width: '6px', height: '6px', background: 'var(--color-accent)', borderRadius: '50%' }} />
                                        {feature}
                                    </div>
                                ))}
                            </div>
                        </section>

                        <section>
                            <h2 style={{ marginBottom: '2rem', fontSize: '2rem' }}>Galerie</h2>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                <img src={car.images.interior} alt="Interior" style={{ width: '100%', borderRadius: '8px' }} />
                                <img src={car.images.detail} alt="Detail" style={{ width: '100%', borderRadius: '8px' }} />
                            </div>
                        </section>
                    </div>

                    {/* Sidebar / Booking Widget */}
                    <div>
                        <div className="glass-panel" style={{ padding: '2rem', position: 'sticky', top: '6rem' }}>
                            <h3 style={{ marginBottom: '1.5rem', fontSize: '1.5rem' }}>Réserver ce véhicule</h3>

                            <div style={{ marginBottom: '1.5rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                    <span style={{ color: 'var(--color-text-secondary)' }}>Caution</span>
                                    <span>{car.deposit}€</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                    <span style={{ color: 'var(--color-text-secondary)' }}>Km inclus</span>
                                    <span>{car.includedKm} km / jour</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <span style={{ color: 'var(--color-text-secondary)' }}>Km supp.</span>
                                    <span>{car.extraKmPrice}€ / km</span>
                                </div>
                            </div>

                            <div style={{ marginBottom: '2rem', padding: '1rem', background: 'rgba(212, 175, 55, 0.1)', borderRadius: '4px', border: '1px solid var(--color-accent)' }}>
                                <div style={{ color: 'var(--color-accent)', fontWeight: 'bold', marginBottom: '0.5rem' }}>Disponibilité</div>
                                {car.availability ? (
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <div style={{ width: '8px', height: '8px', background: '#4ade80', borderRadius: '50%' }} />
                                        Disponible immédiatement
                                    </div>
                                ) : (
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <div style={{ width: '8px', height: '8px', background: '#ef4444', borderRadius: '50%' }} />
                                        Actuellement loué
                                    </div>
                                )}
                            </div>

                            <Link to={`/booking/${car.id}`}>
                                <Button variant="primary" style={{ width: '100%' }}>
                                    Commencer la Réservation
                                </Button>
                            </Link>

                            <p style={{ marginTop: '1rem', fontSize: '0.8rem', color: 'var(--color-text-secondary)', textAlign: 'center' }}>
                                Aucun paiement requis pour vérifier la disponibilité.
                            </p>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default VehicleDetail;
