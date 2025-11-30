import React from 'react';
import { motion } from 'framer-motion';

const WhatsAppButton = () => {
    const phoneNumber = "212693733023"; // Updated number
    const message = "Bonjour, je souhaite avoir plus d'informations sur vos services.";
    const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    return (
        <motion.a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            style={{
                position: 'fixed',
                bottom: '2rem',
                left: '2rem',
                zIndex: 1000,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '60px',
                height: '60px',
                backgroundColor: '#25D366',
                borderRadius: '50%',
                boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
                cursor: 'pointer',
                textDecoration: 'none'
            }}
        >
            <svg
                width="35"
                height="35"
                viewBox="0 0 24 24"
                fill="white"
                xmlns="http://www.w3.org/2000/svg"
            >
                <path d="M17.472 14.382C17.112 14.011 15.32 13.098 14.987 12.976C14.655 12.854 14.413 12.791 14.172 13.161C13.93 13.531 13.243 14.382 13.033 14.629C12.823 14.875 12.613 14.91 12.28 14.726C11.947 14.541 10.873 14.161 9.6 12.972C8.618 12.054 7.955 10.921 7.745 10.551C7.535 10.181 7.723 9.981 7.89 9.808C8.04 9.653 8.223 9.406 8.39 9.208C8.557 9.011 8.613 8.863 8.723 8.629C8.833 8.395 8.778 8.197 8.695 8.025C8.612 7.852 7.93 6.088 7.648 5.372C7.372 4.676 7.093 4.771 6.895 4.771C6.71 4.771 6.498 4.764 6.287 4.764C6.075 4.764 5.732 4.844 5.443 5.177C5.155 5.51 4.34 6.311 4.34 7.939C4.34 9.567 5.465 11.146 5.623 11.368C5.782 11.59 7.82 14.873 10.94 16.327C13.533 17.536 14.06 17.29 14.628 17.228C15.197 17.166 16.38 16.488 16.627 15.748C16.873 15.008 16.873 14.382 16.802 14.259C16.73 14.135 16.52 14.073 16.187 13.913H17.472ZM12.005 21.826C10.233 21.826 8.58 21.347 7.145 20.51L6.84 20.322L3 21.36L4.055 17.408L3.855 17.078C2.925 15.548 2.435 13.798 2.435 12.005C2.435 6.59 6.73 2.185 12.005 2.185C14.56 2.185 16.96 3.18 18.765 4.985C20.57 6.79 21.565 9.19 21.565 11.745C21.565 17.16 17.27 21.565 12.005 21.826V21.826Z" />
            </svg>
        </motion.a>
    );
};

export default WhatsAppButton;
