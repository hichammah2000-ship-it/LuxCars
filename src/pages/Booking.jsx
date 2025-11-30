import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { vehicles } from '../data/vehicles';
import Button from '../components/Button';
import { Calendar, MapPin, Shield, User, Check, CreditCard } from 'lucide-react';

const Booking = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const car = vehicles.find(v => v.id === id);
    const [step, setStep] = useState(1);

    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        startDate: '',
        endDate: '',
        pickupLocation: 'Agence Paris Champs-Élysées',
        returnLocation: 'Agence Paris Champs-Élysées',
        options: {
            chauffeur: false,
            insurance: false,
            childSeat: false
        }
    });

    if (!car) return <div>Véhicule non trouvé</div>;

    const totalDays = 3; // Mock calculation
    const basePrice = car.pricePerDay * totalDays;
    const optionsPrice = (formData.options.chauffeur ? 500 : 0) + (formData.options.insurance ? 200 : 0);
    const total = basePrice + optionsPrice;

    const nextStep = () => setStep(s => s + 1);
    const prevStep = () => setStep(s => s - 1);

    return (
        <div style={{ paddingTop: '8rem', paddingBottom: '4rem', minHeight: '100vh', background: 'var(--color-bg-secondary)' }}>
            <div className="container">
                <div style={{ display: 'flex', gap: '4rem' }}>

                    {/* Left Column: Steps */}
                    <div style={{ flex: 2 }}>
                        <div style={{ marginBottom: '3rem' }}>
                            <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Finaliser votre Réservation</h1>
                            <div style={{ display: 'flex', gap: '1rem', color: 'var(--color-text-secondary)' }}>
                                <span style={{ color: step >= 1 ? 'var(--color-accent)' : 'inherit' }}>1. Détails</span>
                                <span>&gt;</span>
                                <span style={{ color: step >= 2 ? 'var(--color-accent)' : 'inherit' }}>2. Options</span>
                                <span>&gt;</span>
                                <span style={{ color: step >= 3 ? 'var(--color-accent)' : 'inherit' }}>3. Paiement</span>
                            </div>
                        </div>

                        <div className="glass-panel" style={{ padding: '2rem' }}>
                            <AnimatePresence mode="wait">
                                {step === 1 && (
                                    <motion.div
                                        key="step1"
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -20 }}
                                    >
                                        <h2 style={{ marginBottom: '2rem' }}>Dates et Lieux</h2>

                                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '2rem' }}>
                                            <div>
                                                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--color-text-secondary)' }}>Nom Complet</label>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '4px' }}>
                                                    <User size={20} color="var(--color-accent)" />
                                                    <input
                                                        type="text"
                                                        placeholder="Votre nom"
                                                        value={formData.name}
                                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                        style={{ background: 'transparent', border: 'none', color: 'white', width: '100%' }}
                                                    />
                                                </div>
                                            </div>
                                            <div>
                                                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--color-text-secondary)' }}>Téléphone (WhatsApp)</label>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '4px' }}>
                                                    <User size={20} color="var(--color-accent)" />
                                                    <input
                                                        type="tel"
                                                        placeholder="+33 6 12 34 56 78"
                                                        value={formData.phone}
                                                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                                        style={{ background: 'transparent', border: 'none', color: 'white', width: '100%' }}
                                                    />
                                                </div>
                                            </div>
                                            <div>
                                                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--color-text-secondary)' }}>Départ</label>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '4px' }}>
                                                    <Calendar size={20} color="var(--color-accent)" />
                                                    <input type="date" style={{ background: 'transparent', border: 'none', color: 'white', width: '100%' }} />
                                                </div>
                                            </div>
                                            <div>
                                                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--color-text-secondary)' }}>Retour</label>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '4px' }}>
                                                    <Calendar size={20} color="var(--color-accent)" />
                                                    <input type="date" style={{ background: 'transparent', border: 'none', color: 'white', width: '100%' }} />
                                                </div>
                                            </div>
                                        </div>

                                        <div style={{ marginBottom: '2rem' }}>
                                            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--color-text-secondary)' }}>Lieu de prise en charge</label>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '4px' }}>
                                                <MapPin size={20} color="var(--color-accent)" />
                                                <select style={{ background: 'transparent', border: 'none', color: 'white', width: '100%' }}>
                                                    <option>Agence Paris Champs-Élysées</option>
                                                    <option>Aéroport CDG (+150€)</option>
                                                    <option>Aéroport Orly (+120€)</option>
                                                    <option>Livraison à domicile / Hôtel (+200€)</option>
                                                </select>
                                            </div>
                                        </div>

                                        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                                            <Button onClick={nextStep}>Suivant</Button>
                                        </div>
                                    </motion.div>
                                )}

                                {step === 2 && (
                                    <motion.div
                                        key="step2"
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -20 }}
                                    >
                                        <h2 style={{ marginBottom: '2rem' }}>Services & Options</h2>

                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
                                            <div
                                                onClick={() => setFormData({ ...formData, options: { ...formData.options, chauffeur: !formData.options.chauffeur } })}
                                                style={{
                                                    padding: '1.5rem',
                                                    border: `1px solid ${formData.options.chauffeur ? 'var(--color-accent)' : 'var(--color-border)'}`,
                                                    borderRadius: '4px',
                                                    cursor: 'pointer',
                                                    display: 'flex',
                                                    justifyContent: 'space-between',
                                                    alignItems: 'center'
                                                }}
                                            >
                                                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                                                    <User size={24} color="var(--color-accent)" />
                                                    <div>
                                                        <div style={{ fontWeight: 'bold' }}>Chauffeur Privé</div>
                                                        <div style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)' }}>Service 24/7, multilingue</div>
                                                    </div>
                                                </div>
                                                <div style={{ fontWeight: 'bold' }}>+500€</div>
                                            </div>

                                            <div
                                                onClick={() => setFormData({ ...formData, options: { ...formData.options, insurance: !formData.options.insurance } })}
                                                style={{
                                                    padding: '1.5rem',
                                                    border: `1px solid ${formData.options.insurance ? 'var(--color-accent)' : 'var(--color-border)'}`,
                                                    borderRadius: '4px',
                                                    cursor: 'pointer',
                                                    display: 'flex',
                                                    justifyContent: 'space-between',
                                                    alignItems: 'center'
                                                }}
                                            >
                                                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                                                    <Shield size={24} color="var(--color-accent)" />
                                                    <div>
                                                        <div style={{ fontWeight: 'bold' }}>Assurance Premium</div>
                                                        <div style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)' }}>Rachat de franchise total</div>
                                                    </div>
                                                </div>
                                                <div style={{ fontWeight: 'bold' }}>+200€</div>
                                            </div>
                                        </div>

                                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                            <Button variant="outline" onClick={prevStep}>Retour</Button>
                                            <Button onClick={nextStep}>Suivant</Button>
                                        </div>
                                    </motion.div>
                                )}

                                {step === 3 && (
                                    <motion.div
                                        key="step3"
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -20 }}
                                    >
                                        <h2 style={{ marginBottom: '2rem' }}>Paiement & Confirmation</h2>

                                        <div style={{ marginBottom: '2rem', padding: '1.5rem', background: 'rgba(255,255,255,0.05)', borderRadius: '4px' }}>
                                            <h3 style={{ marginBottom: '1rem' }}>Récapitulatif</h3>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                                <span>Location (3 jours)</span>
                                                <span>{basePrice}€</span>
                                            </div>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                                <span>Options</span>
                                                <span>{optionsPrice}€</span>
                                            </div>
                                            <div style={{ height: '1px', background: 'var(--color-border)', margin: '1rem 0' }} />
                                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.2rem', fontWeight: 'bold', color: 'var(--color-accent)' }}>
                                                <span>Total</span>
                                                <span>{total}€</span>
                                            </div>
                                        </div>

                                        <div style={{ marginBottom: '2rem' }}>
                                            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--color-text-secondary)' }}>Carte de Crédit</label>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '4px' }}>
                                                <CreditCard size={20} color="var(--color-accent)" />
                                                <input type="text" placeholder="Numéro de carte" style={{ background: 'transparent', border: 'none', color: 'white', width: '100%' }} />
                                            </div>
                                        </div>

                                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                            <Button variant="outline" onClick={prevStep}>Retour</Button>
                                            <Button onClick={() => {
                                                if (!formData.name || !formData.phone) {
                                                    alert('Veuillez remplir votre nom et numéro de téléphone');
                                                    setStep(1);
                                                    return;
                                                }
                                                const bookingId = '#' + Math.floor(1000 + Math.random() * 9000);
                                                navigate('/booking/success', {
                                                    state: {
                                                        bookingId,
                                                        formData,
                                                        car,
                                                        total
                                                    }
                                                });
                                            }}>Confirmer et Payer</Button>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>

                    {/* Right Column: Vehicle Summary */}
                    <div style={{ flex: 1 }}>
                        <div className="glass-panel" style={{ padding: '1.5rem', position: 'sticky', top: '8rem' }}>
                            <h3 style={{ marginBottom: '1rem' }}>Votre Véhicule</h3>
                            <img src={car.images.main} alt={car.name} style={{ width: '100%', borderRadius: '4px', marginBottom: '1rem' }} />
                            <div style={{ fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>{car.name}</div>
                            <div style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>{car.year} • {car.category}</div>

                            <div style={{ marginTop: '1.5rem', paddingTop: '1.5rem', borderTop: '1px solid var(--color-border)' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                    <span>Caution</span>
                                    <span>{car.deposit}€</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <span>Franchise</span>
                                    <span>5000€</span>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Booking;
