import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Check, MessageCircle, Home, Calendar, MapPin, Car } from 'lucide-react';
import Button from '../components/Button';
import { motion } from 'framer-motion';

const BookingSuccess = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { bookingId, formData, car, total } = location.state || {};

    useEffect(() => {
        if (!location.state) {
            navigate('/');
        }
    }, [location, navigate]);

    if (!location.state) return null;

    const whatsappNumber = "212693733023"; // Updated business number
    const message = `Bonjour, je souhaite confirmer ma réservation ! 🎉
Nom : ${formData.name}
Véhicule : ${car.name}
Dates : ${formData.startDate} au ${formData.endDate}
Lieu : ${formData.pickupLocation}
Total : ${total}€
Numéro de réservation : ${bookingId}

Merci !`;

    const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    return (
        <div style={{ paddingTop: '8rem', paddingBottom: '4rem', minHeight: '100vh', background: 'var(--color-bg-secondary)' }}>
            <div className="container" style={{ maxWidth: '800px' }}>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="glass-panel"
                    style={{ padding: '3rem', textAlign: 'center' }}
                >
                    <div style={{
                        width: '80px',
                        height: '80px',
                        background: 'rgba(52, 211, 153, 0.2)',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        margin: '0 auto 2rem'
                    }}>
                        <Check size={40} color="#34D399" />
                    </div>

                    <h1 style={{ marginBottom: '1rem' }}>Réservation Enregistrée !</h1>
                    <p style={{ color: 'var(--color-text-secondary)', marginBottom: '3rem', fontSize: '1.1rem' }}>
                        Votre demande de réservation a bien été prise en compte.
                        Pour finaliser et valider immédiatement votre location, veuillez envoyer la confirmation via WhatsApp ci-dessous.
                    </p>

                    <div style={{
                        background: 'rgba(255,255,255,0.03)',
                        borderRadius: '8px',
                        padding: '2rem',
                        marginBottom: '3rem',
                        textAlign: 'left'
                    }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid var(--color-border)', paddingBottom: '1rem' }}>
                            <span style={{ color: 'var(--color-text-secondary)' }}>Numéro de réservation</span>
                            <span style={{ fontWeight: 'bold', fontSize: '1.2rem', color: 'var(--color-accent)' }}>{bookingId}</span>
                        </div>

                        <div style={{ display: 'grid', gap: '1rem' }}>
                            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                                <Car size={20} color="var(--color-accent)" />
                                <div>
                                    <div style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>Véhicule</div>
                                    <div>{car.name}</div>
                                </div>
                            </div>
                            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                                <Calendar size={20} color="var(--color-accent)" />
                                <div>
                                    <div style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>Dates</div>
                                    <div>{formData.startDate || 'Non spécifié'} - {formData.endDate || 'Non spécifié'}</div>
                                </div>
                            </div>
                            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                                <MapPin size={20} color="var(--color-accent)" />
                                <div>
                                    <div style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>Lieu</div>
                                    <div>{formData.pickupLocation}</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <a
                            href={whatsappLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{ textDecoration: 'none' }}
                        >
                            <Button style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', background: '#25D366', borderColor: '#25D366' }}>
                                <MessageCircle size={20} />
                                Confirmer sur WhatsApp
                            </Button>
                        </a>

                        <Button variant="outline" onClick={() => navigate('/')} style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                            <Home size={20} />
                            Retour à l'accueil
                        </Button>
                    </div>

                </motion.div>
            </div>
        </div>
    );
};

export default BookingSuccess;
