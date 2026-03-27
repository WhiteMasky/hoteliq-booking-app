import { useNavigate } from 'react-router-dom'
import { ArrowLeft, MapPin, Star, Clock, Calendar as CalendarIcon } from 'lucide-react'

const bookings = [
  {
    id: 1,
    hotel: 'The Ritz-Carlton',
    location: 'New York, USA',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=300&fit=crop',
    checkIn: 'Sep 15, 2024',
    checkOut: 'Sep 18, 2024',
    nights: 3,
    price: 299,
    status: 'upcoming'
  },
  {
    id: 2,
    hotel: 'Four Seasons',
    location: 'Los Angeles, USA',
    image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=400&h=300&fit=crop',
    checkIn: 'Oct 5, 2024',
    checkOut: 'Oct 8, 2024',
    nights: 3,
    price: 349,
    status: 'upcoming'
  }
]

function Schedule() {
  const navigate = useNavigate()

  return (
    <div className="h-full overflow-y-auto bg-white">
      {/* Status Bar */}
      <div className="h-11 bg-white"></div>
      
      {/* Top Navigation */}
      <div className="px-6 py-4">
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => navigate('/')}
            className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center"
          >
            <ArrowLeft size={20} className="text-black" />
          </button>
          <h1 className="font-urbanist font-semibold text-lg text-black">My Schedule</h1>
          <div className="w-10"></div>
        </div>

        {/* Calendar */}
        <div className="bg-gray-50 rounded-xl p-4 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-urbanist font-semibold text-base text-black">September 2024</h2>
            <div className="flex gap-2">
              <button className="w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow-sm">
                <span className="text-gray-600 text-sm">‹</span>
              </button>
              <button className="w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow-sm">
                <span className="text-gray-600 text-sm">›</span>
              </button>
            </div>
          </div>
          <div className="grid grid-cols-7 gap-2 text-center">
            {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((day) => (
              <div key={day} className="text-xs text-gray-400 font-medium py-2">
                {day}
              </div>
            ))}
            {Array.from({ length: 30 }, (_, i) => i + 1).map((date) => {
              const isToday = date === 15
              const isInRange = date >= 15 && date <= 18
              const isStart = date === 15
              const isEnd = date === 18
              
              return (
                <div
                  key={date}
                  className={`py-2 text-sm rounded-lg transition-all ${
                    isStart || isEnd
                      ? 'bg-primary text-white font-semibold'
                      : isInRange
                      ? 'bg-primary/20 text-primary font-medium'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  {date}
                </div>
              )
            })}
          </div>
        </div>

        {/* Upcoming Bookings */}
        <div>
          <h2 className="font-urbanist font-semibold text-base text-black mb-4">Upcoming Bookings</h2>
          <div className="space-y-4 pb-24">
            {bookings.map((booking) => (
              <div
                key={booking.id}
                className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100"
              >
                <div className="flex gap-4 p-4">
                  <img
                    src={booking.image}
                    alt={booking.hotel}
                    className="w-24 h-24 rounded-xl object-cover"
                  />
                  <div className="flex-1">
                    <h3 className="font-urbanist font-semibold text-base mb-1">{booking.hotel}</h3>
                    <div className="flex items-center gap-1 mb-2">
                      <MapPin size={14} className="text-primary" />
                      <span className="text-gray-500 text-sm">{booking.location}</span>
                    </div>
                    <div className="flex items-center gap-1 mb-2">
                      <Star size={14} className="text-yellow-400 fill-yellow-400" />
                      <span className="text-sm font-medium">4.9</span>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-gray-500">
                      <div className="flex items-center gap-1">
                        <CalendarIcon size={12} />
                        <span>{booking.nights} nights</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock size={12} />
                        <span>{booking.checkIn}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="px-4 pb-4 flex items-center justify-between">
                  <div>
                    <span className="text-primary font-bold text-lg">${booking.price}</span>
                    <span className="text-gray-400 text-sm">/night</span>
                  </div>
                  <button className="px-6 py-2 bg-primary text-white text-sm font-medium rounded-lg hover:bg-primary/90 transition-colors">
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[375px] bg-gradient-to-t from-white via-white/90 to-transparent pt-8 pb-6 px-6">
        <div className="flex items-center justify-around bg-white rounded-2xl shadow-[0_-5px_30px_rgba(147,147,147,0.14)] py-3">
          <button
            onClick={() => navigate('/')}
            className="flex flex-col items-center gap-1"
          >
            <div className="w-12 h-12 rounded-xl flex items-center justify-center">
              <MapPin size={20} className="text-gray-400" />
            </div>
            <span className="text-xs font-medium text-gray-400">Home</span>
          </button>
          <button className="flex flex-col items-center gap-1">
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
              <CalendarIcon size={20} className="text-primary" />
            </div>
            <span className="text-xs font-medium text-primary">Schedule</span>
          </button>
          <button className="flex flex-col items-center gap-1">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gray-400">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </div>
            <span className="text-xs font-medium text-gray-400">Favorite</span>
          </button>
          <button className="flex flex-col items-center gap-1">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gray-400">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
            </div>
            <span className="text-xs font-medium text-gray-400">Profile</span>
          </button>
        </div>
      </div>
    </div>
  )
}

export default Schedule
