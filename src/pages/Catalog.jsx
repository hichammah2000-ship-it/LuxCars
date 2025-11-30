import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { vehicles } from '../data/vehicles';
import Button from '../components/Button';
import { Gauge, Zap, Calendar } from 'lucide-react';

const Catalog = () => {
    return (
        <div style={{ paddingTop: '8rem', paddingBottom: '4rem' }}>
            <div className="container">
                <div style={{ marginBottom: '4rem', textAlign: 'center' }}>
                    <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Notre Collection</h1>
                    <p style={{ color: 'var(--color-text-secondary)' }}>Choisissez votre monture parmi notre sélection exclusive.</p>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
                    gap: '2rem'
                }}>
                    {vehicles.map((car, index) => (
                        <motion.div
                            key={car.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="glass-panel"
                            style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
                        >
                            <div style={{ position: 'relative', height: '250px' }}>
                                <img
                                    src={car.images.main}
                                    alt={car.name}
                                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                />
                                <div style={{
                                    position: 'absolute',
                                    top: '1rem',
                                    right: '1rem',
                                    background: 'rgba(0,0,0,0.7)',
                                    padding: '0.5rem 1rem',
                                    borderRadius: '4px',
                                    color: 'var(--color-accent)',
                                    fontWeight: 'bold'
                                }}>
                                    {car.pricePerDay}€ / jour
                                </div>
                            </div>

                            <div style={{ padding: '2rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                                <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{car.name}</h3>
                                <p style={{ color: 'var(--color-text-secondary)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
                                    {car.category} • {car.year}
                                </p>

                                <div style={{
                                    display: 'grid',
                                    gridTemplateColumns: '1fr 1fr',
                                    gap: '1rem',
                                    marginBottom: '2rem',
                                    color: 'var(--color-text-secondary)',
                                    fontSize: '0.9rem'
                                }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <Zap size={16} color="var(--color-accent)" /> {car.specs.power}
                                    </div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <Gauge size={16} color="var(--color-accent)" /> {car.specs.acceleration}
                                    </div>
                                </div>

                                <div style={{ marginTop: 'auto' }}>
                                    <Link to={`/collection/${car.id}`}>
                                        <Button variant="outline" style={{ width: '100%' }}>
                                            Voir Détails
                                        </Button>
                                    </Link>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Catalog;
