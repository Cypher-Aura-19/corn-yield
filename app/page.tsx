'use client'

import Link from 'next/link'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ScatterChart, Scatter, LineChart, Line } from 'recharts'
import { TrendingUp, Cloud, Droplets, Thermometer, Leaf, BarChart3, Shield, Zap, Users, Award, CheckCircle, ArrowRight, Mail, Phone, MapPin, Brain, Database, Target } from 'lucide-react'
import FeatureCard from '@/components/FeatureCard'

// Placeholder data
const rainfallData = [
  { rainfall: 50, yield: 65 }, { rainfall: 75, yield: 70 }, { rainfall: 100, yield: 75 },
  { rainfall: 125, yield: 80 }, { rainfall: 150, yield: 85 }, { rainfall: 175, yield: 82 },
  { rainfall: 200, yield: 78 }, { rainfall: 225, yield: 72 },
]

const temperatureData = [
  { temp: 'Jan', yield: 45 }, { temp: 'Feb', yield: 52 }, { temp: 'Mar', yield: 68 },
  { temp: 'Apr', yield: 75 }, { temp: 'May', yield: 82 }, { temp: 'Jun', yield: 78 },
  { temp: 'Jul', yield: 70 }, { temp: 'Aug', yield: 65 }, { temp: 'Sep', yield: 58 }, { temp: 'Oct', yield: 52 },
]

const yieldTrendData = [
  { year: '2018', yield: 145 }, { year: '2019', yield: 158 }, { year: '2020', yield: 162 },
  { year: '2021', yield: 171 }, { year: '2022', yield: 178 }, { year: '2023', yield: 185 },
]

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, rgb(0 0 0 / 0.15) 1px, transparent 0)',
            backgroundSize: '40px 40px'
          }}></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 relative">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                <Award className="w-4 h-4" />
                <span>AI-Powered Agricultural Intelligence</span>
              </div>
              
              <h1 className="text-6xl font-bold text-gray-900 leading-tight">
                Predict Corn Yields with
                <span className="text-green-700"> Precision</span>
              </h1>
              
              <p className="text-xl text-gray-600 leading-relaxed">
                Harness the power of machine learning and real-time data analytics to forecast corn yields accurately. Make data-driven decisions for optimal crop management.
              </p>
              
              <div className="grid grid-cols-3 gap-6 py-4">
                <div>
                  <div className="text-3xl font-bold text-green-700">94%</div>
                  <div className="text-sm text-gray-600">Accuracy</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-green-700">10K+</div>
                  <div className="text-sm text-gray-600">Predictions</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-green-700">500+</div>
                  <div className="text-sm text-gray-600">Farms</div>
                </div>
              </div>
              
              <div className="flex gap-4">
                <Link href="/predict" className="group px-8 py-4 bg-green-700 text-white rounded-xl font-semibold hover:bg-green-800 transition-all shadow-lg hover:shadow-xl flex items-center gap-2">
                  Start Prediction
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <button className="px-8 py-4 bg-white text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition-all border-2 border-gray-200 hover:border-green-700">
                  View Demo
                </button>
              </div>
            </div>
            
            <div className="relative h-96 bg-gradient-to-br from-green-600 to-emerald-500 rounded-3xl shadow-2xl p-8 flex items-center justify-center">
              <div className="text-center text-white space-y-4">
                <div className="text-7xl font-bold">185</div>
                <div className="text-xl">Bu/Acre Average Yield</div>
                <div className="flex justify-center gap-2 mt-6">
                  <div className="w-3 h-3 bg-white rounded-full"></div>
                  <div className="w-3 h-3 bg-white/60 rounded-full"></div>
                  <div className="w-3 h-3 bg-white/30 rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Powerful Features</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Advanced AI technology combined with comprehensive data analysis for accurate yield predictions
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard
              icon={Brain}
              title="AI & Machine Learning"
              description="Advanced Random Forest and LSTM models trained on extensive agricultural data for precise predictions."
              color="green"
            />
            <FeatureCard
              icon={Database}
              title="Real-Time Data"
              description="Integration with weather APIs and soil sensors for up-to-date environmental conditions."
              color="blue"
            />
            <FeatureCard
              icon={BarChart3}
              title="Advanced Analytics"
              description="Comprehensive data visualization and trend analysis to understand yield patterns."
              color="purple"
            />
            <FeatureCard
              icon={Cloud}
              title="Weather Integration"
              description="Accurate weather forecasting and historical climate data analysis for better predictions."
              color="blue"
            />
            <FeatureCard
              icon={Shield}
              title="Data Security"
              description="Enterprise-grade security ensuring your agricultural data remains private and protected."
              color="green"
            />
            <FeatureCard
              icon={Zap}
              title="Fast Processing"
              description="Get instant predictions with our optimized algorithms and cloud infrastructure."
              color="amber"
            />
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">How It Works</h2>
            <p className="text-xl text-gray-600">Simple process, powerful results</p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Input Data', desc: 'Enter your farm location and environmental parameters', icon: Target },
              { step: '02', title: 'AI Analysis', desc: 'Our models process data using advanced algorithms', icon: Brain },
              { step: '03', title: 'Get Predictions', desc: 'Receive accurate yield forecasts with confidence scores', icon: TrendingUp },
              { step: '04', title: 'Make Decisions', desc: 'Use insights to optimize your crop management', icon: CheckCircle },
            ].map((item, idx) => (
              <div key={idx} className="relative">
                <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
                  <div className="w-12 h-12 bg-green-100 text-green-700 rounded-xl flex items-center justify-center mb-4">
                    <item.icon className="w-6 h-6" />
                  </div>
                  <div className="text-4xl font-bold text-green-700 mb-2">{item.step}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.desc}</p>
                </div>
                {idx < 3 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <ArrowRight className="w-8 h-8 text-green-300" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Data Insights */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Data-Driven Insights</h2>
            <p className="text-xl text-gray-600">Visualize trends and patterns in corn yield data</p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-8 mb-8">
            <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <Droplets className="w-6 h-6 text-blue-600" />
                Rainfall Impact Analysis
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="rainfall" name="Rainfall (mm)" stroke="#6b7280" />
                  <YAxis dataKey="yield" name="Yield" stroke="#6b7280" />
                  <Tooltip contentStyle={{ backgroundColor: 'white', border: '1px solid #e5e7eb', borderRadius: '8px' }} />
                  <Scatter data={rainfallData} fill="#22c55e" />
                </ScatterChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <Thermometer className="w-6 h-6 text-red-600" />
                Temperature Correlation
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={temperatureData} margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="temp" stroke="#6b7280" />
                  <YAxis stroke="#6b7280" />
                  <Tooltip contentStyle={{ backgroundColor: 'white', border: '1px solid #e5e7eb', borderRadius: '8px' }} />
                  <Bar dataKey="yield" fill="#22c55e" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl shadow-xl p-8 border border-green-100">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
              <TrendingUp className="w-6 h-6 text-green-600" />
              Historical Yield Trends (2018-2023)
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={yieldTrendData} margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#d1d5db" />
                <XAxis dataKey="year" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip contentStyle={{ backgroundColor: 'white', border: '1px solid #e5e7eb', borderRadius: '8px' }} />
                <Line type="monotone" dataKey="yield" stroke="#15803d" strokeWidth={3} dot={{ fill: '#15803d', r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-green-700 to-emerald-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Optimize Your Corn Yields?
          </h2>
          <p className="text-xl text-green-50 mb-8">
            Join hundreds of farmers using AI-powered predictions to maximize their harvest
          </p>
          <Link href="/predict" className="inline-flex items-center gap-2 px-10 py-5 bg-white text-green-700 rounded-xl font-bold text-lg hover:bg-gray-50 transition-all shadow-xl hover:shadow-2xl">
            Get Started Now
            <ArrowRight className="w-6 h-6" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                <span className="text-2xl font-bold text-white">Corn Yield Prediction</span>
              </div>
              <p className="text-gray-400 mb-6">
                AI-driven forecasting for smarter agriculture. Helping farmers make data-driven decisions for optimal crop management.
              </p>
              <div className="flex gap-4">
                <div className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-green-700 transition-colors cursor-pointer">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-green-700 transition-colors cursor-pointer">
                  <Phone className="w-5 h-5" />
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-white font-bold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li><Link href="/" className="hover:text-green-500 transition-colors">Home</Link></li>
                <li><Link href="/predict" className="hover:text-green-500 transition-colors">Predictions</Link></li>
                <li><a href="#" className="hover:text-green-500 transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-green-500 transition-colors">Contact</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-white font-bold mb-4">Resources</h3>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-green-500 transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-green-500 transition-colors">API Access</a></li>
                <li><a href="#" className="hover:text-green-500 transition-colors">Support</a></li>
                <li><a href="#" className="hover:text-green-500 transition-colors">Privacy Policy</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8 text-center text-gray-500">
            <p>&copy; 2024 Corn Yield Prediction System. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  )
}
