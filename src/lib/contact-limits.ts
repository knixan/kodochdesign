// Längdgränser för kontaktformuläret. Används både som maxLength i formuläret
// och i serverns validering, så att de alltid är lika.
export const CONTACT_LIMITS = { name: 100, email: 254, message: 5000 } as const;
