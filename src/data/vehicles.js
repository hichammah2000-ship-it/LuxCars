export const vehicles = [
    {
        id: 'ferrari-488-pista',
        name: 'Ferrari 488 Pista Spider',
        year: 2024,
        category: 'Supercar',
        pricePerDay: 1800,
        specs: {
            engine: 'V8 Biturbo',
            power: '720 CV',
            acceleration: '2.85s',
            transmission: 'F1 Dual-Clutch'
        },
        features: [
            'Cuir Alcantara',
            'Système Audio JBL Pro',
            'Caméras 360°',
            'Apple CarPlay'
        ],
        images: {
            main: 'https://images.unsplash.com/photo-1592198084033-aade902d1aae?q=80&w=2070&auto=format&fit=crop',
            interior: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?q=80&w=1964&auto=format&fit=crop',
            detail: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?q=80&w=2070&auto=format&fit=crop'
        },
        availability: true,
        deposit: 10000,
        includedKm: 150,
        extraKmPrice: 5
    },
    {
        id: 'rolls-royce-cullinan',
        name: 'Rolls Royce Cullinan',
        year: 2024,
        category: 'SUV',
        pricePerDay: 2200,
        specs: {
            engine: 'V12 Twin-Turbo',
            power: '563 CV',
            acceleration: '5.2s',
            transmission: 'Automatic 8-Speed'
        },
        features: [
            'Sièges Massants',
            'Ciel Étoilé',
            'Champagne Cooler',
            'Système Bespoke Audio'
        ],
        images: {
            main: 'https://images.unsplash.com/photo-1631295868223-63265b40d9e4?q=80&w=2070&auto=format&fit=crop',
            interior: 'https://images.unsplash.com/photo-1609521263047-f8f205293f24?q=80&w=2070&auto=format&fit=crop',
            detail: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?q=80&w=2070&auto=format&fit=crop'
        },
        availability: true,
        deposit: 15000,
        includedKm: 200,
        extraKmPrice: 7
    },
    {
        id: 'lamborghini-huracan-evo',
        name: 'Lamborghini Huracán EVO',
        year: 2023,
        category: 'Supercar',
        pricePerDay: 1600,
        specs: {
            engine: 'V10 NA',
            power: '640 CV',
            acceleration: '2.9s',
            transmission: 'LDF Dual-Clutch'
        },
        features: [
            'Sièges Sport Carbon',
            'Lift System',
            'Échappement Sport',
            'Telemetry System'
        ],
        images: {
            main: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?q=80&w=1974&auto=format&fit=crop',
            interior: 'https://images.unsplash.com/photo-1566008885218-90abf9200ddb?q=80&w=2070&auto=format&fit=crop',
            detail: 'https://images.unsplash.com/photo-1621135802920-133df287f89c?q=80&w=2070&auto=format&fit=crop'
        },
        availability: false,
        deposit: 8000,
        includedKm: 150,
        extraKmPrice: 4
    },
    {
        id: 'porsche-911-gt3-rs',
        name: 'Porsche 911 GT3 RS',
        year: 2024,
        category: 'Supercar',
        pricePerDay: 1950,
        specs: {
            engine: 'Flat-6 NA',
            power: '525 CV',
            acceleration: '3.2s',
            transmission: 'PDK 7-Speed'
        },
        features: [
            'Pack Weissach',
            'Arceau Carbone',
            'DRS System',
            'Sièges Baquets'
        ],
        images: {
            main: '/porsche-gt3rs.png',
            interior: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=2070&auto=format&fit=crop',
            detail: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=1983&auto=format&fit=crop'
        },
        availability: true,
        deposit: 12000,
        includedKm: 150,
        extraKmPrice: 6
    }
];
