import { useNavigate } from 'react-router-dom'
import { MapPin, Search, Star, Heart, Calendar, Clock, User } from 'lucide-react'

const categories = [
  { id: 1, name: 'All', active: true },
  { id: 2, name: 'Popular', active: false },
  { id: 3, name: 'Nearby', active: false },
  { id: 4, name: 'Luxury', active: false },
]

const nearbyHotels = [
  {
    id: 1,
    name: 'The Ritz-Carlton',
    location: 'New York, USA',
    price: 299,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=300&fit=crop',
    distance: '0.5 km'
  },
  {
    id: 2,
    name: 'Four Seasons',
    location: 'Los Angeles, USA',
    price: 349,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=400&h=300&fit=crop',
    distance: '1.2 km'
  },
]

const popularHotels = [
  {
    id: 3,
    name: 'Marriott Hotel',
    location: 'Miami, USA',
    price: 199,
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400&h=300&fit=crop',
  },
  {
    id: 4,
    name: 'Hilton Resort',
    location: 'Hawaii, USA',
    price: 259,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&h=300&fit=crop',
  },
]

function Home() {
  const navigate = useNavigate()

  return (
    <div className="h-full overflow-y-auto bg-white">
      {/* Status Bar */}
      <div className="h-11 bg-white"></div>
      
      {/* Header */}
      <div className="px-6 pb-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-gray-500 text-sm">Location</p>
            <div className="flex items-center gap-1">
              <MapPin size={16} className="text-primary" />
              <span className="font-urbanist font-semibold text-black">New York, USA</span>
            </div>
          </div>
          <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
            <User size={20} className="text-gray-600" />
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search hotel..."
            className="w-full pl-12 pr-4 py-3.5 bg-gray-50 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>
      </div>

      {/* Categories */}
      <div className="px-6 mb-6">
        <div className="flex gap-3 overflow-x-auto scrollbar-hide">
          {categories.map((cat) => (
            <button
              key={cat.id}
              className={`px-5 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                cat.active
                  ? 'bg-primary text-white'
                  : 'bg-gray-100 text-gray-600'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Near Location */}
      <div className="px-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-urbanist font-semibold text-lg text-black">Near Location</h2>
          <button className="text-primary text-sm font-medium">See all</button>
        </div>
        <div className="flex gap-4 overflow-x-auto scrollbar-hide pb-2">
          {nearbyHotels.map((hotel) => (
            <div
              key={hotel.id}
              onClick={() => navigate('/detail')}
              className="min-w-[280px] bg-white rounded-2xl overflow-hidden shadow-lg cursor-pointer hover:shadow-xl transition-shadow"
            >
              <div className="relative">
                <img
                  src={hotel.image}
                  alt={hotel.name}
                  className="w-full h-40 object-cover"
                />
                <button className="absolute top-3 right-3 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center">
                  <Heart size={16} className="text-gray-600" />
                </button>
                <div className="absolute bottom-3 left-3 flex items-center gap-1 bg-white/90 px-2 py-1 rounded-lg">
                  <MapPin size={12} className="text-primary" />
                  <span className="text-xs font-medium">{hotel.distance}</span>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-urbanist font-semibold text-base mb-1">{hotel.name}</h3>
                <p className="text-gray-500 text-sm mb-3">{hotel.location}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <Star size={14} className="text-yellow-400 fill-yellow-400" />
                    <span className="text-sm font-medium">{hotel.rating}</span>
                  </div>
                  <div>
                    <span className="text-primary font-semibold">${hotel.price}</span>
                    <span className="text-gray-400 text-sm">/night</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Popular Hotel */}
      <div className="px-6 pb-24">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-urbanist font-semibold text-lg text-black">Popular Hotel</h2>
          <button className="text-primary text-sm font-medium">See all</button>
        </div>
        <div className="space-y-4">
          {popularHotels.map((hotel) => (
            <div
              key={hotel.id}
              onClick={() => navigate('/detail')}
              className="flex gap-4 bg-white rounded-2xl overflow-hidden shadow-lg cursor-pointer hover:shadow-xl transition-shadow p-3"
            >
              <img
                src={hotel.image}
                alt={hotel.name}
                className="w-24 h-24 rounded-xl object-cover"
              />
              <div className="flex-1">
                <h3 className="font-urbanist font-semibold text-base mb-1">{hotel.name}</h3>
                <p className="text-gray-500 text-sm mb-2">{hotel.location}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <Star size={14} className="text-yellow-400 fill-yellow-400" />
                    <span className="text-sm font-medium">{hotel.rating}</span>
                  </div>
                  <div>
                    <span className="text-primary font-semibold">${hotel.price}</span>
                    <span className="text-gray-400 text-sm">/night</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[375px] bg-gradient-to-t from-white via-white/90 to-transparent pt-8 pb-6 px-6">
        <div className="flex items-center justify-around bg-white rounded-2xl shadow-[0_-5px_30px_rgba(147,147,147,0.14)] py-3">
          <button className="flex flex-col items-center gap-1">
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
              <MapPin size={20} className="text-primary" />
            </div>
            <span className="text-xs font-medium text-primary">Home</span>
          </button>
          <button
            onClick={() => navigate('/schedule')}
            className="flex flex-col items-center gap-1"
          >
            <div className="w-12 h-12 rounded-xl flex items-center justify-center">
              <Calendar size={20} className="text-gray-400" />
            </div>
            <span className="text-xs font-medium text-gray-400">Schedule</span>
          </button>
          <button className="flex flex-col items-center gap-1">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center">
              <Heart size={20} className="text-gray-400" />
            </div>
            <span className="text-xs font-medium text-gray-400">Favorite</span>
          </button>
          <button className="flex flex-col items-center gap-1">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center">
              <User size={20} className="text-gray-400" />
            </div>
            <span className="text-xs font-medium text-gray-400">Profile</span>
          </button>
        </div>
      </div>
    </div>
  )
}

export default Home
