import { useState, useEffect } from 'react';
import { Home, MapPin, Bed, Bath, Maximize2, Settings } from 'lucide-react';
import { supabase, type Property as DBProperty } from './lib/supabase';
import Admin from './pages/Admin';

interface Property {
  id: string;
  title: string;
  price: number;
  price_unit?: string;
  type: string;
  beds: number;
  baths: number;
  area: string;
  image_url: string;
  location: string;
  description: string;
}

function App() {
  const [query, setQuery] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [propertyType, setPropertyType] = useState('Any');
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAdmin, setShowAdmin] = useState(false);

  useEffect(() => {
    fetchProperties();
  }, []);

  async function fetchProperties() {
    try {
      const { data, error } = await supabase
        .from('properties')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setProperties(data || []);
    } catch (error) {
      console.error('Error fetching properties:', error);
    } finally {
      setLoading(false);
    }
  }

  if (showAdmin) {
    return <Admin onClose={() => { setShowAdmin(false); fetchProperties(); }} />;
  }

  const filtered = properties.filter((p) => {
    const matchesQuery =
      query.trim() === '' ||
      p.title.toLowerCase().includes(query.toLowerCase()) ||
      p.location.toLowerCase().includes(query.toLowerCase());

    const matchesType = propertyType === 'Any' || p.type === propertyType;

    const price = p.price;
    const minOk = minPrice === '' || price >= Number(minPrice);
    const maxOk = maxPrice === '' || price <= Number(maxPrice);

    return matchesQuery && matchesType && minOk && maxOk;
  });

  return (
    <div className="min-h-screen bg-slate-50 text-gray-900">
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 bg-gradient-to-br from-blue-600 to-slate-700 rounded-lg flex items-center justify-center shadow-md">
              <Home className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="font-bold text-lg leading-tight text-gray-900">Harmony Homes</div>
              <div className="text-xs text-slate-500 font-medium">Rwanda</div>
            </div>
          </div>
          <nav className="hidden md:flex gap-8 text-sm items-center font-medium">
            <a href="#home" className="text-gray-700 hover:text-blue-600 transition-colors">Home</a>
            <a href="#about" className="text-gray-700 hover:text-blue-600 transition-colors">About</a>
            <a href="#properties" className="text-gray-700 hover:text-blue-600 transition-colors">Properties</a>
            <a href="#contact" className="text-gray-700 hover:text-blue-600 transition-colors">Contact</a>
            <button
              onClick={() => setShowAdmin(true)}
              className="ml-4 bg-slate-600 hover:bg-slate-700 text-white px-4 py-2.5 rounded-lg text-sm font-semibold transition-all shadow-sm hover:shadow-md flex items-center gap-2"
            >
              <Settings className="w-4 h-4" />
              Admin
            </button>
          </nav>
        </div>
      </header>

      <section id="home" className="relative bg-gradient-to-b from-white to-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 md:py-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-extrabold leading-tight text-gray-900">
                Find your dream home with <span className="text-blue-600">Harmony Homes</span>
              </h1>
              <p className="mt-6 text-lg text-slate-600 leading-relaxed">
                Listings across Rwanda — trusted agents, verified properties, and local expertise.
              </p>

              <div className="mt-10 bg-white p-6 rounded-2xl shadow-lg border border-slate-100">
                <div className="flex flex-col gap-4">
                  <input
                    aria-label="Search by location or title"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="w-full px-4 py-3.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="Location, neighbourhood or property title"
                  />

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    <input
                      value={minPrice}
                      onChange={(e) => setMinPrice(e.target.value)}
                      className="px-3 py-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Min"
                      type="number"
                    />

                    <input
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(e.target.value)}
                      className="px-3 py-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Max"
                      type="number"
                    />

                    <select
                      value={propertyType}
                      onChange={(e) => setPropertyType(e.target.value)}
                      className="px-3 py-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
                    >
                      <option>Any</option>
                      <option>For Sale</option>
                      <option>For Rent</option>
                    </select>

                    <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg font-semibold transition-all shadow-sm hover:shadow-md">
                      Search
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="hidden md:block">
              <img
                src="https://images.pexels.com/photos/1732414/pexels-photo-1732414.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Beautiful home exterior"
                className="rounded-3xl shadow-2xl w-full object-cover h-[500px]"
              />
            </div>
          </div>
        </div>
      </section>

      <main id="properties" className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-3xl font-bold text-gray-900">Featured Properties</h2>
          <p className="text-slate-600 font-medium">{filtered.length} properties</p>
        </div>

        {loading ? (
          <div className="text-center py-16">
            <p className="text-slate-500 text-lg">Loading properties...</p>
          </div>
        ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((p) => (
            <article
              key={p.id}
              className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-slate-100 cursor-pointer group"
              onClick={() => setSelectedProperty(p)}
            >
              <div className="relative overflow-hidden">
                <img
                  src={p.image_url}
                  alt={p.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute left-3 top-3 bg-white/95 backdrop-blur-sm text-xs font-semibold px-3 py-1.5 rounded-full shadow-sm">
                  {p.type}
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-lg text-gray-900 line-clamp-1 group-hover:text-blue-600 transition-colors">
                  {p.title}
                </h3>
                <div className="flex items-center gap-1 mt-2 text-sm text-slate-500">
                  <MapPin className="w-4 h-4" />
                  <span className="line-clamp-1">{p.location}</span>
                </div>

                <div className="mt-4 flex items-center gap-4 text-sm text-slate-600">
                  <div className="flex items-center gap-1">
                    <Bed className="w-4 h-4" />
                    <span>{p.beds}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Bath className="w-4 h-4" />
                    <span>{p.baths}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Maximize2 className="w-4 h-4" />
                    <span>{p.area}</span>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div className="text-2xl font-bold text-gray-900">
                    {p.price_unit === 'month' ? `$${p.price.toLocaleString()}/mo` : `$${p.price.toLocaleString()}`}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
        )}

        {!loading && filtered.length === 0 && (
          <div className="text-center py-16">
            <p className="text-slate-500 text-lg">No properties match your search criteria.</p>
          </div>
        )}
      </main>

      <section id="about" className="bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Why Choose Harmony Homes?</h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              We connect you with the best properties across Rwanda. Our platform offers verified listings,
              expert local agents, and a seamless search experience to help you find your perfect home.
            </p>
          </div>
        </div>
      </section>

      <footer id="contact" className="bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-slate-700 rounded-lg flex items-center justify-center">
                  <Home className="w-5 h-5 text-white" />
                </div>
                <div className="font-bold text-lg">Harmony Homes</div>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed">
                Your trusted partner for finding homes across Rwanda.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Quick Links</h3>
              <div className="flex flex-col gap-2 text-sm text-slate-400">
                <a href="#home" className="hover:text-white transition-colors">Home</a>
                <a href="#about" className="hover:text-white transition-colors">About Us</a>
                <a href="#properties" className="hover:text-white transition-colors">Properties</a>
                <a href="#contact" className="hover:text-white transition-colors">Contact</a>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Contact</h3>
              <div className="flex flex-col gap-2 text-sm text-slate-400">
                <p>Kigali, Rwanda</p>
                <p>info@harmonyhomes.rw</p>
                <p>+250 788 000 000</p>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-800 mt-8 pt-8 text-center text-sm text-slate-400">
            <p>&copy; 2025 Harmony Homes Rwanda. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {selectedProperty && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedProperty(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedProperty.image_url}
              alt={selectedProperty.title}
              className="w-full h-72 object-cover"
            />
            <div className="p-8">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <span className="inline-block bg-blue-100 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full mb-3">
                    {selectedProperty.type}
                  </span>
                  <h3 className="text-3xl font-bold text-gray-900">{selectedProperty.title}</h3>
                  <div className="flex items-center gap-1 mt-2 text-slate-600">
                    <MapPin className="w-5 h-5" />
                    <span>{selectedProperty.location}</span>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedProperty(null)}
                  className="text-slate-400 hover:text-slate-600 text-2xl font-light"
                >
                  &times;
                </button>
              </div>

              <div className="flex items-center gap-6 py-6 border-y border-slate-100 my-6">
                <div className="flex items-center gap-2">
                  <Bed className="w-5 h-5 text-slate-600" />
                  <span className="font-semibold">{selectedProperty.beds} Beds</span>
                </div>
                <div className="flex items-center gap-2">
                  <Bath className="w-5 h-5 text-slate-600" />
                  <span className="font-semibold">{selectedProperty.baths} Baths</span>
                </div>
                <div className="flex items-center gap-2">
                  <Maximize2 className="w-5 h-5 text-slate-600" />
                  <span className="font-semibold">{selectedProperty.area}</span>
                </div>
              </div>

              <p className="text-slate-600 leading-relaxed mb-6">{selectedProperty.description}</p>

              <div className="flex items-center justify-between pt-6 border-t border-slate-100">
                <div className="text-4xl font-bold text-gray-900">
                  {selectedProperty.price_unit === 'month'
                    ? `$${selectedProperty.price.toLocaleString()}/mo`
                    : `$${selectedProperty.price.toLocaleString()}`}
                </div>
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-all shadow-sm hover:shadow-md">
                  Contact Agent
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
