import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Star, MapPin, Wifi, Car, Coffee, Dumbbell, Heart, Share2, Calendar, Clock } from 'lucide-react'

const benefits = [
  { icon: Wifi, label: 'Free WiFi' },
  { icon: Car, label: 'Parking' },
  { icon: Coffee, label: 'Breakfast' },
  { icon: Dumbbell, label: 'Gym' },
]

function Detail() {
  const navigate = useNavigate()

  return (
    <div className="h-full overflow-y-auto bg-white">
      {/* Status Bar */}
      <div className="h-11 bg-white"></div>
      
      {/* Top Navigation */}
      <div className="absolute top-11 left-0 right-0 z-10 px-6 py-4 flex items-center justify-between">
        <button
          onClick={() => navigate('/')}
          className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg"
        >
          <ArrowLeft size={20} className="text-black" />
        </button>
        <div className="flex gap-3">
          <button className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg">
            <Share2 size={18} className="text-black" />
          </button>
          <button className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg">
            <Heart size={18} className="text-black" />
          </button>
        </div>
      </div>

      {/* Hero Image */}
      <div className="relative h-72">
        <img
          src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&h=400&fit=crop"
          alt="Hotel"
          className="w-full h-full object-cover"
        />
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent"></div>
      </div>

      {/* Content */}
      <div className="px-6 -mt-8 relative z-10">
        {/* Hotel Name & Rating */}
        <div className="mb-4">
          <h1 className="font-urbanist font-bold text-2xl text-black mb-2">The Ritz-Carlton</h1>
          <div className="flex items-center gap-2">
            <MapPin size={16} className="text-primary" />
            <span className="text-gray-500 text-sm">New York, USA</span>
            <div className="flex items-center gap-1 ml-auto">
              <Star size={16} className="text-yellow-400 fill-yellow-400" />
              <span className="font-semibold text-black">4.9</span>
              <span className="text-gray-400 text-sm">(2.5k reviews)</span>
            </div>
          </div>
        </div>

        {/* Benefits */}
        <div className="mb-6">
          <h2 className="font-urbanist font-semibold text-base text-black mb-3">Benefits</h2>
          <div className="grid grid-cols-4 gap-3">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex flex-col items-center gap-2 p-3 bg-gray-50 rounded-xl">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <benefit.icon size={20} className="text-primary" />
                </div>
                <span className="text-xs text-gray-600 text-center">{benefit.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Description */}
        <div className="mb-6">
          <h2 className="font-urbanist font-semibold text-base text-black mb-3">Description</h2>
          <p className="text-gray-500 text-sm leading-relaxed">
            Experience luxury at its finest in the heart of Manhattan. The Ritz-Carlton New York offers 
            unparalleled service and breathtaking views of Central Park. Each room is elegantly appointed 
            with premium amenities and modern comforts.
          </p>
        </div>

        {/* Room Preview */}
        <div className="mb-24">
          <h2 className="font-urbanist font-semibold text-base text-black mb-3">Room Preview</h2>
          <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className="min-w-[200px] rounded-xl overflow-hidden">
                <img
                  src={`https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&h=300&fit=crop&random=${i}`}
                  alt={`Room ${i}`}
                  className="w-full h-32 object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[375px] bg-white border-t border-gray-100 px-6 py-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <span className="text-gray-400 text-sm">Price per night</span>
            <div className="flex items-baseline gap-1">
              <span className="text-primary font-bold text-2xl">$299</span>
              <span className="text-gray-400 text-sm">/night</span>
            </div>
          </div>
          <div className="flex items-center gap-2 text-gray-500">
            <Calendar size={18} />
            <span className="text-sm">Sep 15 - 18</span>
          </div>
        </div>
        <button
          onClick={() => navigate('/schedule')}
          className="w-full bg-primary text-white font-semibold py-4 rounded-xl hover:bg-primary/90 transition-colors"
        >
          Book Now
        </button>
      </div>
    </div>
  )
}

export default Detail
