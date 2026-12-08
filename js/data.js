const basePlants = [
  { name: "Agave Plant", category: "Outdoor", basePrice: 249, img: "images/ageva.jpg" },
  { name: "Aloe Vera", category: "Medicinal", basePrice: 179, img: "images/alovera.jpg" },
  { name: "Areca Palm", category: "Air Purifying", basePrice: 399, img: "images/areca.jpg" },
  { name: "Banyan Bonsai", category: "Outdoor", basePrice: 699, img: "images/baanyan.jpg" },
  { name: "Lucky Bamboo", category: "Indoor", basePrice: 259, img: "images/bamboo.jpg" },
  { name: "Sweet Basil (Tulsi)", category: "Medicinal", basePrice: 149, img: "images/basil.jpg" },
  { name: "Golden Cactus", category: "Indoor", basePrice: 229, img: "images/cactus.jpg" },
  { name: "Crassula Jade", category: "Indoor", basePrice: 279, img: "images/crassula.jpg" },
  { name: "Curry Leaf (Kadi Patta)", category: "Medicinal", basePrice: 169, img: "images/curry.jpg" },
  { name: "Fiddle Leaf Fig", category: "Indoor", basePrice: 549, img: "images/fiddle-leaf.jpg" },
  { name: "Giloy Medicinal Vine", category: "Medicinal", basePrice: 189, img: "images/giloy.jpg" },
  { name: "Golden Cypress", category: "Outdoor", basePrice: 349, img: "images/goldercypress.jpg" },
  { name: "Haworthia Zebra", category: "Indoor", basePrice: 269, img: "images/hawa.jpg" },
  { name: "Haworthia Succulent", category: "Indoor", basePrice: 249, img: "images/hawantil.jpg" },
  { name: "Red Hibiscus", category: "Flowering", basePrice: 219, img: "images/hibicus.jpg" },
  { name: "Lucky Jade Plant", category: "Indoor", basePrice: 239, img: "images/jade.jpg" },
  { name: "Jasmine (Mogra)", category: "Flowering", basePrice: 199, img: "images/jasmine.jpg" },
  { name: "Fragrant Lavender", category: "Flowering", basePrice: 329, img: "images/lavender.jpg" },
  { name: "Lemon Plant", category: "Outdoor", basePrice: 289, img: "images/lemon.jpg" },
  { name: "Peace Lily", category: "Air Purifying", basePrice: 349, img: "images/lily.jpg" },
  { name: "Mango Sapling", category: "Outdoor", basePrice: 299, img: "images/mango-sapling.jpg" },
  { name: "Marigold Flower", category: "Flowering", basePrice: 129, img: "images/marigold.jpg" },
  { name: "Syngonium Arrowhead", category: "Air Purifying", basePrice: 239, img: "images/syngonium.jpg" },
  { name: "ZZ Air Purifier", category: "Air Purifying", basePrice: 449, img: "images/zz.jpg" },
  { name: "Royal Mango Tree", category: "Outdoor", basePrice: 359, img: "images/mango.jpg" }
];

const varieties = ["Royal", "Hybrid", "Organic", "Dwarf", "Exotic", "Mini", "Scared", "Variegated", "Lush", "Premium"];

const pots = [
    {label: "in Ceramic Pot", extraPrice: 120},
    {label: "in Terracotta", extraPrice: 60},
    {label: "in Self-Watering Pot", extraPrice: 150},
    {label: "in Eco Jute Bag", extraPrice: 20}
];

const ALL_PLANTS = [];
let idCounter = 1;

// ye for varitey ke liye
for(let v=0; v<varieties.length; v++){

    //ye plant ke liye
    for(let p=0; p<basePlants.length; p++){

        //ye pot ke liye ye chalta rhega or or jb ye kthm hoga tb ek naya plant ayega
        for(let pot=0; pot<pots.length; pot++){
        
            const plant = basePlants[p];
            const potItem = pots[pot];

            ALL_PLANTS.push({
                id: idCounter++,
                name: `${varieties[v]} ${plant.name} ${potItem.label}`,
                category: plant.category,
                price: plant.basePrice + potItem.extraPrice,
                image: plant.img,
                description: `Healthy ${varieties[v].toLowerCase()} ${plant.name} planted ${potItem.label.toLowerCase()}. Idea for gifting or home greenery. `
            });

        }
    }
}