import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Detail from './pages/Detail'
import Schedule from './pages/Schedule'

function App() {
  return (
    <div className="w-full max-w-[375px] mx-auto">
      <div className="bg-white rounded-[32px] shadow-2xl overflow-hidden" style={{ height: '812px' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/detail" element={<Detail />} />
          <Route path="/schedule" element={<Schedule />} />
        </Routes>
      </div>
    </div>
  )
}

export default App
