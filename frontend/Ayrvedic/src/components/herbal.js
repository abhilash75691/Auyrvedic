import React, { useState } from 'react';

const PlantItem = ({ name, image, onClick }) => (
  <li
    className="flex items-center justify-between p-2 border border-border rounded-lg hover:bg-muted cursor-pointer"
    onClick={onClick}
  >
    <div className="flex items-center">
      <img src={image} alt={name} className="w-10 h-10 rounded-full mr-2" />
      <span className="text-lg text-foreground">{name}</span>
    </div>
  </li>
);

// Main component for the herbal plant search list
const HerbalPlantSearch = () => {
  const plants = [
    {
      name: 'Cereal Crops (Grains)',
      image: 'https://th.bing.com/th/id/OIP.F6TToTc5OaIqAD06juY99wHaE8?w=247&h=180&c=7&r=0&o=5&dpr=1.3&pid=1.7',
      description: 'Wheat – A major staple food used to make bread, pasta, and flour. It is grown in temperate regions., Rice – A key staple food, especially in Asia, grown in flooded fields called paddies., Maize (Corn) – Used as food, animal feed, and for making biofuel and industrial products',
      fullImage: 'https://th.bing.com/th/id/OIP.F6TToTc5OaIqAD06juY99wHaE8?w=247&h=180&c=7&r=0&o=5&dpr=1.3&pid=1.7g',
    },
    {
      name: 'Leguminous Crops (Pulses/Beans)',
      image: 'https://th.bing.com/th/id/OIP.Qk7--u6JEXEpDMlXACX-qwHaEK?w=286&h=180&c=7&r=0&o=5&dpr=1.3&pid=1.7',
      description: 'Lentils – Protein-rich pulses used in soups and curries., Soybeans – Used for making soy products, including tofu, soy milk, and oil, Chickpeas – Used in dishes like hummus and curries; a rich source of protein., Black beans – High in protein and fiber, commonly used in Latin American cuisine.',
      fullImage: 'https://th.bing.com/th/id/OIP.Qk7--u6JEXEpDMlXACX-qwHaEK?w=286&h=180&c=7&r=0&o=5&dpr=1.3&pid=1.7',
    },
    {
      name: 'Root and Tuber Crops',
      image: 'https://th.bing.com/th/id/OIP.CJS7Uo6Jc6aFp6aevliQ7AHaFw?w=255&h=198&c=7&r=0&o=5&dpr=1.3&pid=1.7',
      description: 'Potatoes – A widely consumed tuber used in various culinary dishes., Cassava – A drought-resistant root used to make tapioca and starch., Sweet potatoes – Rich in vitamins, fiber, and antioxidants., Carrots – A nutritious root vegetable high in vitamin A.',
      fullImage: 'https://th.bing.com/th/id/OIP.CJS7Uo6Jc6aFp6aevliQ7AHaFw?w=255&h=198&c=7&r=0&o=5&dpr=1.3&pid=1.7',
    },
    {
      name: 'Oilseed Crops',
      image: 'https://th.bing.com/th/id/OIP.i5cFXtKH_s7RJi6_CGaB2QHaEb?w=315&h=188&c=7&r=0&o=5&dpr=1.3&pid=1.7',
      description: 'Sunflower – Used for sunflower oil and as an ornamental plant., Canola (Rapeseed) – Produces canola oil, commonly used in cooking., Groundnut (Peanut) – Used for peanut oil, butter, and snacks.',
      fullImage: 'https://th.bing.com/th/id/OIP.i5cFXtKH_s7RJi6_CGaB2QHaEb?w=315&h=188&c=7&r=0&o=5&dpr=1.3&pid=1.7',
    },
    {
      name: 'Fiber Crops',
      image: 'https://th.bing.com/th/id/OIP.uKFYbJF4OC39dEoypQU7YAHaDe?w=345&h=164&c=7&r=0&o=5&dpr=1.3&pid=1.7',
      description: 'Cotton – The most common fiber crop, used in clothing and fabrics., Jute – Used for making sacks, ropes, and carpets., Flax (Linen) – Produces fibers for linen fabric and flaxseed for oil.',
      fullImage: 'https://th.bing.com/th/id/OIP.uKFYbJF4OC39dEoypQU7YAHaDe?w=345&h=164&c=7&r=0&o=5&dpr=1.3&pid=1.7',
    },
    {
      name: 'Plantation Crops',
      image: 'https://th.bing.com/th/id/OIP.rdtPm1agi5R9dZzP65_dNAHaEK?w=320&h=180&c=7&r=0&o=5&dpr=1.3&pid=1.7',
      description: 'Coconut – Used for coconut oil, water, and fiber., Oil Palm – Produces palm oil, widely used in food and cosmetics., Bananas – A tropical fruit cultivated in large plantations.',
      fullImage: 'https://th.bing.com/th/id/OIP.rdtPm1agi5R9dZzP65_dNAHaEK?w=320&h=180&c=7&r=0&o=5&dpr=1.3&pid=1.7',
    },
    {
      name: ' Cash Crops (Commercial Crops)',
      image: 'https://th.bing.com/th/id/OIP._1UmEUhcKN1sO28eN32AlgHaFj?rs=1&pid=ImgDetMain',
      description: ', Tea – Used to make black, green, and herbal teas., Sugarcane – The primary source of sugar and ethanol.',
      fullImage: 'https://th.bing.com/th/id/OIP._1UmEUhcKN1sO28eN32AlgHaFj?rs=1&pid=ImgDetMain',
    },
  ];

  const [selectedPlant, setSelectedPlant] = useState(null);

  return (
    <div className="bg-background p-4">
      <h1 className="text-2xl font-bold mb-4">Search by  Crops</h1>
      <ul className="space-y-2">
        {plants.map((plant) => (
          <PlantItem
            key={plant.name}
            name={plant.name}
            image={plant.image}
            onClick={() => setSelectedPlant(plant)}
          />
        ))}
      </ul>

      {selectedPlant && (
        <div className="mt-4 p-4 border rounded-lg bg-muted">
          <h2 className="text-xl font-semibold mb-2">{selectedPlant.name}</h2>
          <p className="mb-4">{selectedPlant.description}</p>
          <img
            src={selectedPlant.fullImage}
            alt={selectedPlant.name}
            className="w-48 h-48 rounded-lg"
          />
        </div>
      )}
    </div>
  );
};

export default HerbalPlantSearch;
