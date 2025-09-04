// Sample medicine products data with images
const products = [
    {
        id: 1,
        name: "Paracetamol 500mg",
        description: "Pain reliever and fever reducer",
        price: 5.99,
        category: "pain-relief",
        image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cGFyYWNldGFtb2x8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60"
    },
    {
        id: 2,
        name: "Ibuprofen 200mg",
        description: "Anti-inflammatory pain reliever",
        price: 7.50,
        category: "pain-relief",
        image: "https://images.unsplash.com/photo-1550572017-edd951b55104?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aWJ1cHJvZmVufGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60"
    },
    {
        id: 3,
        name: "Vitamin C 1000mg",
        description: "Immune system support",
        price: 12.99,
        category: "vitamins",
        image: "https://images.unsplash.com/photo-1590701833281-e6283af0948d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dml0YW1pbiUyMGN8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60"
    },
    {
        id: 4,
        name: "Multivitamin Complex",
        description: "Complete daily vitamin supplement",
        price: 15.75,
        category: "vitamins",
        image: "https://images.unsplash.com/photo-1590701833281-e6283af0948d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dml0YW1pbiUyMGN8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60"
    },
    {
        id: 5,
        name: "Cold & Flu Relief",
        description: "Multi-symptom cold medicine",
        price: 9.99,
        category: "cold-flu",
        image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cGFyYWNldGFtb2x8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60"
    },
    {
        id: 6,
        name: "Cough Syrup",
        description: "Fast-acting cough suppressant",
        price: 8.25,
        category: "cold-flu",
        image: "https://images.unsplash.com/photo-1550572017-edd951b55104?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aWJ1cHJvZmVufGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60"
    },
    {
        id: 7,
        name: "Acne Treatment Cream",
        description: "Dermatologist recommended formula",
        price: 14.50,
        category: "skincare",
        image: "https://images.unsplash.com/photo-1590701833281-e6283af0948d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dml0YW1pbiUyMGN8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60"
    },
    {
        id: 8,
        name: "Moisturizing Lotion",
        description: "For dry and sensitive skin",
        price: 11.99,
        category: "skincare",
        image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cGFyYWNldGFtb2x8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60"
    }
];