import one from '../assets/spet/d1.jpg'
import two from '../assets/spet/d3.jpg'
import three from '../assets/spet/p1.jpg'
import four from '../assets/spet/p4.jpg'

const breeds = [
  {
    name: "Golden Retriever",
    trait: "Friendly & Intelligent",
    age: "8 Weeks",
    image: one
  },
  {
    name: "French Bulldog",
    trait: "Playful & Adaptable",
    age: "10 Weeks",
    image: three
  },
  {
    name: "German Shepherd",
    trait: "Loyal & Confident",
    age: "9 Weeks",
    image: two
  },
  {
    name: "Beagle",
    trait: "Curious & Merry",
    age: "12 Weeks",
    image: four
  }
];

export const BreedSection = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl font-bold text-gray-800 mb-2">Available Breeds</h2>
            <p className="text-gray-500">Find the perfect match for your lifestyle and home.</p>
          </div>
        </div>

        {/* Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {breeds.map((breed, index) => (
            <div key={index} className="group bg-orange-50 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-orange-100">
              {/* Image Container */}
              <div className="h-64 overflow-hidden relative">
                <img
                  src={breed.image}
                  alt={breed.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-orange-600">
                  {breed.age}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-1">{breed.name}</h3>
                <p className="text-sm text-gray-500 mb-4">{breed.trait}</p>

              </div>
            </div>
          ))}
        </div>

        {/* Mobile-only button */}
        <button className="w-full mt-10 md:hidden bg-gray-100 text-gray-800 py-3 rounded-xl font-medium">
          Contact us
        </button>
      </div>
    </section>
  );
};