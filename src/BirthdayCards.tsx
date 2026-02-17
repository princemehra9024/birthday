// Custom Birthday Card Components with Red Maiden Theme

export const BirthdayCard1 = () => (
    <svg viewBox="0 0 400 600" className="w-full h-full">
        <defs>
            <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{ stopColor: '#F5F0EB', stopOpacity: 1 }} />
                <stop offset="100%" style={{ stopColor: '#FAF5F0', stopOpacity: 1 }} />
            </linearGradient>
        </defs>

        {/* Background */}
        <rect width="400" height="600" fill="url(#grad1)" />

        {/* Decorative circles */}
        <circle cx="80" cy="80" r="60" fill="none" stroke="#9B1B30" strokeWidth="2" opacity="0.3" />
        <circle cx="80" cy="80" r="30" fill="#9B1B30" opacity="0.8" />

        {/* Grid pattern */}
        <line x1="0" y1="200" x2="400" y2="200" stroke="#9B1B30" strokeWidth="1" opacity="0.1" />
        <line x1="0" y1="400" x2="400" y2="400" stroke="#9B1B30" strokeWidth="1" opacity="0.1" />

        {/* Main text */}
        <text x="200" y="280" fontFamily="serif" fontSize="48" fontWeight="300" fill="#2A2A2A" textAnchor="middle">
            Happy
        </text>
        <text x="200" y="340" fontFamily="serif" fontSize="56" fontWeight="600" fill="#9B1B30" textAnchor="middle" fontStyle="italic">
            Birthday
        </text>
        <text x="200" y="390" fontFamily="serif" fontSize="42" fontWeight="300" fill="#2A2A2A" textAnchor="middle">
            Akshita
        </text>

        {/* Decorative line */}
        <line x1="120" y1="430" x2="280" y2="430" stroke="#9B1B30" strokeWidth="2" />

        {/* Bottom text */}
        <text x="200" y="480" fontFamily="sans-serif" fontSize="10" fontWeight="600" fill="#2A2A2A" textAnchor="middle" letterSpacing="3">
            CELEBRATE IN STYLE
        </text>

        {/* Barcode */}
        <g transform="translate(320, 520)">
            {[1, 0.6, 1, 0.4, 1, 0.8, 0.3, 1].map((h, i) => (
                <rect key={i} x={i * 4} y={0} width="2" height={h * 40} fill="#2A2A2A" opacity="0.6" />
            ))}
        </g>
    </svg>
);

export const BirthdayCard2 = () => (
    <svg viewBox="0 0 400 600" className="w-full h-full">
        {/* Background */}
        <rect width="400" height="600" fill="#F5F0EB" />

        {/* Large decorative shape */}
        <path d="M 0 0 L 400 0 L 400 250 Q 200 280 0 250 Z" fill="#9B1B30" opacity="0.1" />

        {/* Asterisk decoration */}
        <g transform="translate(200, 150)">
            <line x1="-40" y1="0" x2="40" y2="0" stroke="#9B1B30" strokeWidth="3" />
            <line x1="0" y1="-40" x2="0" y2="40" stroke="#9B1B30" strokeWidth="3" />
            <line x1="-28" y1="-28" x2="28" y2="28" stroke="#9B1B30" strokeWidth="3" />
            <line x1="-28" y1="28" x2="28" y2="-28" stroke="#9B1B30" strokeWidth="3" />
        </g>

        {/* Main text */}
        <text x="200" y="320" fontFamily="serif" fontSize="38" fontWeight="300" fill="#2A2A2A" textAnchor="middle">
            Another Year
        </text>
        <text x="200" y="370" fontFamily="serif" fontSize="38" fontWeight="300" fill="#2A2A2A" textAnchor="middle">
            of
        </text>
        <text x="200" y="430" fontFamily="serif" fontSize="52" fontWeight="700" fill="#9B1B30" textAnchor="middle">
            GRACE
        </text>

        {/* Decorative circles bottom */}
        <circle cx="100" cy="520" r="20" fill="none" stroke="#9B1B30" strokeWidth="2" />
        <circle cx="300" cy="520" r="20" fill="none" stroke="#9B1B30" strokeWidth="2" />
        <circle cx="200" cy="550" r="15" fill="#9B1B30" opacity="0.6" />

        {/* Vertical text */}
        <text x="30" y="300" fontFamily="sans-serif" fontSize="9" fontWeight="700" fill="#9B1B30" opacity="0.4" letterSpacing="2" transform="rotate(-90 30 300)">
            RUBY VOLUTION
        </text>
    </svg>
);

export const BirthdayCard3 = () => (
    <svg viewBox="0 0 400 600" className="w-full h-full">
        {/* Background with gradient */}
        <defs>
            <linearGradient id="grad3" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" style={{ stopColor: '#FAF5F0', stopOpacity: 1 }} />
                <stop offset="100%" style={{ stopColor: '#F5F0EB', stopOpacity: 1 }} />
            </linearGradient>
        </defs>
        <rect width="400" height="600" fill="url(#grad3)" />

        {/* Grid overlay */}
        {[...Array(15)].map((_, i) => (
            <line key={`v${i}`} x1={i * 30} y1="0" x2={i * 30} y2="600" stroke="#9B1B30" strokeWidth="0.5" opacity="0.08" />
        ))}
        {[...Array(20)].map((_, i) => (
            <line key={`h${i}`} x1="0" y1={i * 30} x2="400" y2={i * 30} stroke="#9B1B30" strokeWidth="0.5" opacity="0.08" />
        ))}

        {/* Top accent */}
        <rect x="0" y="0" width="400" height="3" fill="#9B1B30" />

        {/* Main text block */}
        <text x="200" y="220" fontFamily="serif" fontSize="64" fontWeight="700" fill="#9B1B30" textAnchor="middle">
            Cheers
        </text>
        <text x="200" y="280" fontFamily="serif" fontSize="44" fontWeight="300" fill="#2A2A2A" textAnchor="middle">
            to You
        </text>
        <text x="200" y="340" fontFamily="serif" fontSize="48" fontWeight="600" fill="#2A2A2A" textAnchor="middle">
            Akshita
        </text>

        {/* Decorative box */}
        <rect x="80" y="380" width="240" height="80" fill="none" stroke="#9B1B30" strokeWidth="2" />
        <text x="200" y="425" fontFamily="sans-serif" fontSize="12" fontWeight="700" fill="#9B1B30" textAnchor="middle" letterSpacing="4">
            CELEBRATE TODAY
        </text>

        {/* Bottom circles */}
        <circle cx="200" cy="520" r="40" fill="none" stroke="#9B1B30" strokeWidth="2" opacity="0.5" />
        <circle cx="200" cy="520" r="20" fill="#9B1B30" opacity="0.7" />
    </svg>
);

export const BirthdayCard4 = () => (
    <svg viewBox="0 0 400 600" className="w-full h-full">
        {/* Background */}
        <rect width="400" height="600" fill="#F5F0EB" />

        {/* Large circle background */}
        <circle cx="200" cy="200" r="150" fill="#9B1B30" opacity="0.05" />

        {/* Decorative arcs */}
        <path d="M 100 300 Q 200 250 300 300" fill="none" stroke="#9B1B30" strokeWidth="2" opacity="0.3" />
        <path d="M 80 350 Q 200 300 320 350" fill="none" stroke="#9B1B30" strokeWidth="2" opacity="0.3" />

        {/* Main text */}
        <text x="200" y="180" fontFamily="serif" fontSize="52" fontWeight="700" fill="#9B1B30" textAnchor="middle">
            Make a
        </text>
        <text x="200" y="240" fontFamily="serif" fontSize="68" fontWeight="300" fill="#2A2A2A" textAnchor="middle" fontStyle="italic">
            Wish
        </text>

        {/* Decorative elements */}
        <g transform="translate(200, 320)">
            <circle cx="0" cy="0" r="8" fill="#9B1B30" />
            <circle cx="-30" cy="0" r="5" fill="#9B1B30" opacity="0.6" />
            <circle cx="30" cy="0" r="5" fill="#9B1B30" opacity="0.6" />
        </g>

        {/* Bottom text */}
        <text x="200" y="420" fontFamily="serif" fontSize="36" fontWeight="300" fill="#2A2A2A" textAnchor="middle">
            and let it
        </text>
        <text x="200" y="470" fontFamily="serif" fontSize="42" fontWeight="600" fill="#9B1B30" textAnchor="middle">
            Come True
        </text>

        {/* Bottom accent line */}
        <line x1="0" y1="597" x2="400" y2="597" stroke="#9B1B30" strokeWidth="3" />

        {/* Corner decoration */}
        <circle cx="350" cy="50" r="30" fill="none" stroke="#9B1B30" strokeWidth="2" opacity="0.4" />
        <circle cx="350" cy="50" r="15" fill="#9B1B30" opacity="0.3" />
    </svg>
);

export const BirthdayCard5 = () => (
    <svg viewBox="0 0 400 600" className="w-full h-full">
        {/* Background */}
        <rect width="400" height="600" fill="#FAF5F0" />

        {/* Diagonal stripe */}
        <path d="M 0 0 L 150 0 L 0 150 Z" fill="#9B1B30" opacity="0.1" />
        <path d="M 400 600 L 250 600 L 400 450 Z" fill="#9B1B30" opacity="0.1" />

        {/* Top label */}
        <rect x="100" y="80" width="200" height="40" fill="none" stroke="#9B1B30" strokeWidth="2" rx="20" />
        <text x="200" y="107" fontFamily="sans-serif" fontSize="11" fontWeight="700" fill="#9B1B30" textAnchor="middle" letterSpacing="3">
            SPECIAL DAY
        </text>

        {/* Main text */}
        <text x="200" y="240" fontFamily="serif" fontSize="46" fontWeight="300" fill="#2A2A2A" textAnchor="middle">
            Wishing You
        </text>
        <text x="200" y="310" fontFamily="serif" fontSize="62" fontWeight="700" fill="#9B1B30" textAnchor="middle">
            JOY
        </text>
        <text x="200" y="360" fontFamily="serif" fontSize="38" fontWeight="300" fill="#2A2A2A" textAnchor="middle">
            &amp;
        </text>
        <text x="200" y="420" fontFamily="serif" fontSize="62" fontWeight="700" fill="#9B1B30" textAnchor="middle">
            LOVE
        </text>

        {/* Bottom decoration */}
        <line x1="100" y1="500" x2="300" y2="500" stroke="#9B1B30" strokeWidth="2" />
        <text x="200" y="540" fontFamily="sans-serif" fontSize="10" fontWeight="600" fill="#2A2A2A" textAnchor="middle" letterSpacing="2">
            AKSHITA
        </text>

        {/* Decorative dots */}
        <circle cx="50" cy="300" r="6" fill="#9B1B30" opacity="0.4" />
        <circle cx="350" cy="300" r="6" fill="#9B1B30" opacity="0.4" />
    </svg>
);
