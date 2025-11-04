'use client'

import { useState } from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts'
import { TrendingUp, Droplets, Thermometer, Wind, Sun, CloudRain, Leaf, Download, Share2, History, AlertCircle, CheckCircle2, Info } from 'lucide-react'

// Placeholder data
const historicalData = [
  { year: '2018', value: 145 },
  { year: '2019', value: 158 },
  { year: '2020', value: 162 },
  { year: '2021', value: 171 },
  { year: '2022', value: 178 },
  { year: '2023', value: 185 },
]

const weatherForecast = [
  { day: 'Mon', temp: 72, rain: 20 },
  { day: 'Tue', temp: 75, rain: 10 },
  { day: 'Wed', temp: 78, rain: 5 },
  { day: 'Thu', temp: 76, rain: 30 },
  { day: 'Fri', temp: 74, rain: 40 },
  { day: 'Sat', temp: 73, rain: 25 },
  { day: 'Sun', temp: 75, rain: 15 },
]

const soilAnalysis = [
  { factor: 'Nitrogen', value: 85, fullMark: 100 },
  { factor: 'Phosphorus', value: 72, fullMark: 100 },
  { factor: 'Potassium', value: 68, fullMark: 100 },
  { factor: 'pH Level', value: 90, fullMark: 100 },
  { factor: 'Moisture', value: 78, fullMark: 100 },
]

export default function PredictPage() {
  const [formData, setFormData] = useState({
    region: '',
    temperature: '72',
    rainfall: '30',
    soilMoisture: '65',
    fertilizerUse: '150',
    soilPH: '6.5',
    windSpeed: '8',
  })

  const [prediction, setPrediction] = useState({
    yield: 182.5,
    confidence: 89,
    unit: 'Bu/Acre',
    range: { min: 175, max: 190 }
  })

  const [showResults, setShowResults] = useState(true)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handlePredict = () => {
    const baseYield = 180
    const variation = (Math.random() - 0.5) * 10
    const newYield = baseYield + variation
    
    setPrediction({
      yield: newYield,
      confidence: 85 + Math.random() * 10,
      unit: 'Bu/Acre',
      range: { min: newYield - 7, max: newYield + 8 }
    })
    setShowResults(true)
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Header Section */}
      <section className="bg-gradient-to-r from-green-700 to-emerald-600 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold mb-2">Yield Prediction</h1>
              <p className="text-green-100">Enter your farm data to get accurate yield forecasts</p>
            </div>
            <div className="hidden md:flex gap-3">
              <button className="px-6 py-3 bg-white/20 hover:bg-white/30 rounded-xl font-semibold transition-all flex items-center gap-2">
                <History className="w-5 h-5" />
                History
              </button>
              <button className="px-6 py-3 bg-white/20 hover:bg-white/30 rounded-xl font-semibold transition-all flex items-center gap-2">
                <Share2 className="w-5 h-5" />
                Share
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Input Form */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                  <Leaf className="w-5 h-5 text-green-700" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">Farm Data Input</h2>
              </div>

              <div className="space-y-5">
                {/* Region */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Region / State / County
                  </label>
                  <select
                    name="region"
                    value={formData.region}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-green-600 focus:border-transparent outline-none transition-all"
                  >
                    <option value="">Select region...</option>
                    <option value="iowa">Iowa - Corn Belt</option>
                    <option value="illinois">Illinois - Central</option>
                    <option value="nebraska">Nebraska - Eastern</option>
                    <option value="indiana">Indiana - Northern</option>
                    <option value="minnesota">Minnesota - Southern</option>
                  </select>
                </div>

                {/* Temperature */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                    <Thermometer className="w-4 h-4 text-red-600" />
                    Average Temperature (°F)
                  </label>
                  <input
                    type="number"
                    name="temperature"
                    value={formData.temperature}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-green-600 focus:border-transparent outline-none transition-all"
                    placeholder="72"
                  />
                </div>

                {/* Rainfall */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                    <Droplets className="w-4 h-4 text-blue-600" />
                    Rainfall (inches)
                  </label>
                  <input
                    type="number"
                    name="rainfall"
                    value={formData.rainfall}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-green-600 focus:border-transparent outline-none transition-all"
                    placeholder="30"
                  />
                </div>

                {/* Soil Moisture */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                    <CloudRain className="w-4 h-4 text-cyan-600" />
                    Soil Moisture (%)
                  </label>
                  <input
                    type="number"
                    name="soilMoisture"
                    value={formData.soilMoisture}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-green-600 focus:border-transparent outline-none transition-all"
                    placeholder="65"
                  />
                  <div className="mt-2">
                    <input type="range" min="0" max="100" value={formData.soilMoisture} onChange={handleInputChange} name="soilMoisture" className="w-full" />
                  </div>
                </div>

                {/* Soil pH */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Soil pH Level
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    name="soilPH"
                    value={formData.soilPH}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-green-600 focus:border-transparent outline-none transition-all"
                    placeholder="6.5"
                  />
                </div>

                {/* Fertilizer */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Fertilizer Use (lbs/acre)
                  </label>
                  <input
                    type="number"
                    name="fertilizerUse"
                    value={formData.fertilizerUse}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-green-600 focus:border-transparent outline-none transition-all"
                    placeholder="150"
                  />
                </div>

                {/* Wind Speed */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                    <Wind className="w-4 h-4 text-gray-600" />
                    Wind Speed (mph)
                  </label>
                  <input
                    type="number"
                    name="windSpeed"
                    value={formData.windSpeed}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-green-600 focus:border-transparent outline-none transition-all"
                    placeholder="8"
                  />
                </div>

                {/* Predict Button */}
                <button
                  onClick={handlePredict}
                  className="w-full py-4 bg-gradient-to-r from-green-700 to-emerald-600 text-white rounded-xl font-bold text-lg hover:from-green-800 hover:to-emerald-700 transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
                >
                  <TrendingUp className="w-5 h-5" />
                  Generate Prediction
                </button>
              </div>
            </div>

            {/* Quick Tips */}
            <div className="bg-blue-50 rounded-2xl p-6 border border-blue-100">
              <div className="flex items-start gap-3">
                <Info className="w-5 h-5 text-blue-600 mt-1" />
                <div>
                  <h3 className="font-bold text-blue-900 mb-2">Pro Tips</h3>
                  <ul className="text-sm text-blue-800 space-y-1">
                    <li>• More accurate data = better predictions</li>
                    <li>• Update regularly for best results</li>
                    <li>• Consider seasonal variations</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Results & Visualizations */}
          <div className="lg:col-span-2 space-y-6">
            {/* Prediction Result Card */}
            {showResults && (
              <div className="bg-gradient-to-br from-green-600 to-emerald-500 rounded-2xl shadow-2xl p-8 text-white">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold">Predicted Yield</h2>
                  <div className="flex gap-2">
                    <button className="p-2 bg-white/20 hover:bg-white/30 rounded-lg transition-all">
                      <Download className="w-5 h-5" />
                    </button>
                    <button className="p-2 bg-white/20 hover:bg-white/30 rounded-lg transition-all">
                      <Share2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
                
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <div className="text-7xl font-bold mb-2">{prediction.yield.toFixed(1)}</div>
                    <div className="text-2xl text-green-100 mb-6">{prediction.unit}</div>
                    
                    <div className="bg-white/20 rounded-xl p-4 mb-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-green-100">Confidence Level</span>
                        <span className="font-bold text-xl">{prediction.confidence.toFixed(0)}%</span>
                      </div>
                      <div className="w-full bg-white/20 rounded-full h-3">
                        <div 
                          className="bg-white h-3 rounded-full transition-all duration-500" 
                          style={{ width: `${prediction.confidence}%` }}
                        ></div>
                      </div>
                    </div>

                    <div className="bg-white/20 rounded-xl p-4">
                      <div className="text-green-100 text-sm mb-2">Expected Range</div>
                      <div className="text-2xl font-bold">
                        {prediction.range.min.toFixed(1)} - {prediction.range.max.toFixed(1)} {prediction.unit}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="bg-white/20 rounded-xl p-4 flex items-center gap-4">
                      <div className="w-12 h-12 bg-white/30 rounded-xl flex items-center justify-center">
                        <CheckCircle2 className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="text-green-100 text-sm">Status</div>
                        <div className="font-bold text-lg">Optimal Conditions</div>
                      </div>
                    </div>

                    <div className="bg-white/20 rounded-xl p-4 flex items-center gap-4">
                      <div className="w-12 h-12 bg-white/30 rounded-xl flex items-center justify-center">
                        <Sun className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="text-green-100 text-sm">Weather Score</div>
                        <div className="font-bold text-lg">Excellent (92/100)</div>
                      </div>
                    </div>

                    <div className="bg-white/20 rounded-xl p-4 flex items-center gap-4">
                      <div className="w-12 h-12 bg-white/30 rounded-xl flex items-center justify-center">
                        <TrendingUp className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="text-green-100 text-sm">vs. Average</div>
                        <div className="font-bold text-lg">+8.5% Above</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Charts Grid */}
            <div className="grid md:grid-cols-2 gap-6">
              {/* Historical Trend */}
              <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <History className="w-5 h-5 text-green-600" />
                  Historical Trends
                </h3>
                <ResponsiveContainer width="100%" height={250}>
                  <AreaChart data={historicalData}>
                    <defs>
                      <linearGradient id="colorYield" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="year" stroke="#6b7280" />
                    <YAxis stroke="#6b7280" />
                    <Tooltip contentStyle={{ backgroundColor: 'white', border: '1px solid #e5e7eb', borderRadius: '8px' }} />
                    <Area type="monotone" dataKey="value" stroke="#22c55e" fillOpacity={1} fill="url(#colorYield)" strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              {/* Weather Forecast */}
              <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <CloudRain className="w-5 h-5 text-blue-600" />
                  7-Day Forecast
                </h3>
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={weatherForecast}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="day" stroke="#6b7280" />
                    <YAxis stroke="#6b7280" />
                    <Tooltip contentStyle={{ backgroundColor: 'white', border: '1px solid #e5e7eb', borderRadius: '8px' }} />
                    <Line type="monotone" dataKey="temp" stroke="#ef4444" strokeWidth={2} name="Temp (°F)" />
                    <Line type="monotone" dataKey="rain" stroke="#3b82f6" strokeWidth={2} name="Rain (%)" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Soil Analysis Radar */}
            <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Leaf className="w-5 h-5 text-green-600" />
                Soil Health Analysis
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <RadarChart data={soilAnalysis}>
                  <PolarGrid stroke="#e5e7eb" />
                  <PolarAngleAxis dataKey="factor" stroke="#6b7280" />
                  <PolarRadiusAxis stroke="#6b7280" />
                  <Radar name="Current" dataKey="value" stroke="#22c55e" fill="#22c55e" fillOpacity={0.6} />
                </RadarChart>
              </ResponsiveContainer>
            </div>

            {/* Recommendations */}
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-6 border border-amber-100">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-amber-600" />
                Recommendations
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-white rounded-xl p-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-600 mt-1" />
                    <div>
                      <h4 className="font-bold text-gray-900 mb-1">Optimal Irrigation</h4>
                      <p className="text-sm text-gray-600">Current moisture levels are ideal. Maintain consistent watering schedule.</p>
                    </div>
                  </div>
                </div>
                <div className="bg-white rounded-xl p-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-600 mt-1" />
                    <div>
                      <h4 className="font-bold text-gray-900 mb-1">Fertilizer Timing</h4>
                      <p className="text-sm text-gray-600">Consider additional nitrogen application in 2-3 weeks for maximum yield.</p>
                    </div>
                  </div>
                </div>
                <div className="bg-white rounded-xl p-4">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-amber-600 mt-1" />
                    <div>
                      <h4 className="font-bold text-gray-900 mb-1">Weather Alert</h4>
                      <p className="text-sm text-gray-600">Heavy rain expected Thursday. Ensure proper drainage systems are clear.</p>
                    </div>
                  </div>
                </div>
                <div className="bg-white rounded-xl p-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-600 mt-1" />
                    <div>
                      <h4 className="font-bold text-gray-900 mb-1">Pest Management</h4>
                      <p className="text-sm text-gray-600">Current conditions are favorable. Monitor for corn borers in coming weeks.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
