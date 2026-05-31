/**
 * Lahore Wedding Services Database - Scaled Version
 * Total Businesses: 600+ (200+ per category)
 */

const prefixes = ["Royal", "Grand", "Majestic", "Elite", "Mughal", "Lahore", "Pearl", "Golden", "Silver", "Emerald", "Sapphire", "Crystal", "Imperial", "Regent", "Victory", "Global", "Dream", "Star", "Signature", "Classic", "Modern", "Unity", "Peace", "Hope"];
const suffixes = {
    shadi_halls: ["Hall", "Marquee", "Banquet", "Complex", "Plaza", "Gardens", "Palace", "Mansion", "Pavilion", "Center"],
    catering: ["Catering", "Kitchens", "Foods", "Delights", "Cuisine", "Hospitality", "Chefs", "Dining", "Event Foods", "Pakwan"],
    decor_tents: ["Decor", "Tents", "Events", "Designs", "Styling", "Exhibitions", "Floral", "Decorations", "Planners", "Tent House"]
};
const areas = ["DHA Phase 1", "DHA Phase 3", "DHA Phase 5", "DHA Phase 6", "DHA Phase 8", "Gulberg I", "Gulberg II", "Gulberg III", "Johar Town", "Model Town", "Bahria Town", "Garden Town", "Cantt", "Samanabad", "Iqbal Town", "Faisal Town", "Wapda Town", "Valencia", "Lake City", "Raiwind Road"];
const images = {
    shadi_halls: [
        "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1505236858219-8359eb29e329?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80&w=800"
    ],
    catering: [
        "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1530103043960-ef38714abb15?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?auto=format&fit=crop&q=80&w=800"
    ],
    decor_tents: [
        "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1478147427282-58a87a120781?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1544253164-839f996d93da?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&q=80&w=800"
    ]
};

const generateBusinesses = (category, count, startId) => {
    const list = [];
    for (let i = 0; i < count; i++) {
        const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
        const suffix = suffixes[category][Math.floor(Math.random() * suffixes[category].length)];
        const area = areas[Math.floor(Math.random() * areas.length)];
        const rating = (4 + Math.random() * 1).toFixed(1);
        const reviews = Math.floor(Math.random() * 2000) + 50;
        const imgList = images[category];
        const image = imgList[Math.floor(Math.random() * imgList.length)];
        
        list.push({
            id: startId + i,
            name: `${prefix} ${suffix} ${startId + i}`,
            category: category,
            rating: parseFloat(rating),
            reviewsCount: reviews,
            address: `${area}, Lahore`,
            phone: `+92 42 ${Math.floor(1000000 + Math.random() * 9000000)}`,
            locationUrl: "https://goo.gl/maps/example",
            image: image,
            topRated: rating >= 4.8,
            description: `A premier choice for ${category.replace('_', ' ')} in the heart of ${area}. Experience luxury and professionalism.`
        });
    }
    return list;
};

// Initial manually curated data
const initialData = [
    {
        id: 1,
        name: "Pearl Continental (PC) Hotel",
        category: "shadi_halls",
        rating: 4.8,
        reviewsCount: 1250,
        address: "Shahrah-e-Quaid-e-Azam, Lahore",
        phone: "+92 42 111 505 505",
        locationUrl: "https://goo.gl/maps/example1",
        image: "https://www.pchotels.com/assets/images/Banquet_Hall_5.png",
        topRated: true,
        description: "The gold standard of luxury weddings in Lahore. Iconic architecture and impeccable service."
    },
    {
        id: 2,
        name: "Royal Palm Golf & Country Club",
        category: "shadi_halls",
        rating: 4.7,
        reviewsCount: 980,
        address: "Canal Bank Rd, Lahore",
        phone: "+92 42 111 602 602",
        locationUrl: "https://goo.gl/maps/example2",
        image: "https://d10gxw1e8w7mt0.cloudfront.net/undefined/lahore/Royal-Palm-Golf-and-Country-Club/1741437156042-media",
        topRated: true,
        description: "Elite versatile indoor and outdoor options with breathtaking views of the golf course."
    },
    {
        id: 9,
        name: "Qasr-e-Noor Banquet Hall",
        category: "shadi_halls",
        rating: 4.6,
        reviewsCount: 1100,
        address: "Model Town, Lahore",
        phone: "+92 42 111 123 456",
        locationUrl: "https://goo.gl/maps/example9",
        image: "https://images.weddified.com/images/00.89137778869888562022-10-08.jpg",
        topRated: true,
        description: "Elegant halls with sophisticated lighting and a reputation for excellence in Model Town."
    },
    {
        id: 3,
        name: "Wasabi Catering Co.",
        category: "catering",
        rating: 4.9,
        reviewsCount: 450,
        address: "Lake City, Lahore",
        phone: "0311-1116868",
        locationUrl: "https://goo.gl/maps/example3",
        image: "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&q=80&w=800",
        topRated: true,
        description: "Modern gourmet catering with an emphasis on hygiene and artistic presentation."
    },
    {
        id: 4,
        name: "A2Z Events Solutions",
        category: "decor_tents",
        rating: 4.6,
        reviewsCount: 620,
        address: "Siddiq Center, Gulberg III, Lahore",
        phone: "0321-4268177",
        locationUrl: "https://goo.gl/maps/example4",
        image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=800",
        topRated: true,
        description: "Full-service event management known for grand stage decor and innovative themes."
    }
];

// Combine all data
export const businesses = [
    ...initialData,
    ...generateBusinesses("shadi_halls", 200, 100),
    ...generateBusinesses("catering", 200, 400),
    ...generateBusinesses("decor_tents", 200, 700)
];
