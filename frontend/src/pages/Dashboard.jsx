import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Calculator, Loader2 } from 'lucide-react'
import { optimizeDiet } from '../services/api'

const Dashboard = ({ setOptimizationData }) => {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    budget: 500,
    calories: 2000,
    goal: 'muscle',
    vegOnly: false
  })
  const [error, setError] = useState('')

  const goals = [
    { value: 'muscle', label: 'Muscle Gain 💪', description: 'Build muscle mass with higher protein' },
    { value: 'fat_loss', label: 'Fat Loss 🔥', description: 'Lose fat while preserving muscle' },
    { value: 'maintenance', label: 'Maintenance ⚖️', description: 'Maintain current weight and health' }
  ]

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target
    let processedValue = type === 'checkbox' ? checked : value
    
    // Convert numeric inputs to numbers
    if (name === 'budget' || name === 'calories') {
      processedValue = Number(value)
      // Validate that it's a positive number
      if (isNaN(processedValue) || processedValue <= 0) {
        setError(`${name.charAt(0).toUpperCase() + name.slice(1)} must be a positive number`)
        return
      }
    }
    
    setFormData(prev => ({
      ...prev,
      [name]: processedValue
    }))
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const result = await optimizeDiet(formData)
      setOptimizationData(result)
      navigate('/results')
    } catch (err) {
      setError(err.message || 'Failed to optimize diet. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate('/')}
            className="flex items-center space-x-2 text-gray-600 hover:text-primary-600 transition-colors mb-4"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </button>
          
          <div className="text-center">
            <Calculator className="h-12 w-12 text-primary-600 mx-auto mb-4" />
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Nutrition Optimizer
            </h1>
            <p className="text-lg text-gray-600">
              Customize your diet plan based on your goals and constraints
            </p>
          </div>
        </div>

        {/* Form */}
        <div className="card">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Budget Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Daily Budget (₹)
              </label>
              <div className="flex items-center space-x-4">
                <input
                  type="range"
                  name="budget"
                  min="100"
                  max="2000"
                  step="50"
                  value={formData.budget}
                  onChange={handleInputChange}
                  className="flex-1"
                />
                <input
                  type="number"
                  name="budget"
                  min="100"
                  max="2000"
                  value={formData.budget}
                  onChange={handleInputChange}
                  className="w-24 input-field text-center"
                />
              </div>
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>₹100</span>
                <span>₹2000</span>
              </div>
            </div>

            {/* Calories Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Daily Calories
              </label>
              <div className="flex items-center space-x-4">
                <input
                  type="range"
                  name="calories"
                  min="1000"
                  max="4000"
                  step="100"
                  value={formData.calories}
                  onChange={handleInputChange}
                  className="flex-1"
                />
                <input
                  type="number"
                  name="calories"
                  min="1000"
                  max="4000"
                  value={formData.calories}
                  onChange={handleInputChange}
                  className="w-24 input-field text-center"
                />
              </div>
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>1000</span>
                <span>4000</span>
              </div>
            </div>

            {/* Goal Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-4">
                Fitness Goal
              </label>
              <div className="space-y-3">
                {goals.map(goal => (
                  <label
                    key={goal.value}
                    className={`block p-4 border rounded-lg cursor-pointer transition-all ${
                      formData.goal === goal.value
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-gray-300 hover:border-gray-400'
                    }`}
                  >
                    <div className="flex items-center">
                      <input
                        type="radio"
                        name="goal"
                        value={goal.value}
                        checked={formData.goal === goal.value}
                        onChange={handleInputChange}
                        className="mr-3"
                      />
                      <div>
                        <div className="font-medium text-gray-900">{goal.label}</div>
                        <div className="text-sm text-gray-600">{goal.description}</div>
                      </div>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Vegetarian Toggle */}
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <div className="font-medium text-gray-900">Vegetarian Only</div>
                <div className="text-sm text-gray-600">Show only vegetarian food options</div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  name="vegOnly"
                  checked={formData.vegOnly}
                  onChange={handleInputChange}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
              </label>
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                {error}
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
            >
              {loading ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  <span>Optimizing...</span>
                </>
              ) : (
                <>
                  <Calculator className="h-5 w-5" />
                  <span>Optimize Diet</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Info Cards */}
        <div className="grid md:grid-cols-3 gap-6 mt-8">
          <div className="card text-center">
            <div className="text-2xl font-bold text-primary-600 mb-2">100+</div>
            <div className="text-sm text-gray-600">Food Items Analyzed</div>
          </div>
          <div className="card text-center">
            <div className="text-2xl font-bold text-secondary-600 mb-2">0/1</div>
            <div className="text-sm text-gray-600">Knapsack Algorithm</div>
          </div>
          <div className="card text-center">
            <div className="text-2xl font-bold text-green-600 mb-2">&lt;1s</div>
            <div className="text-sm text-gray-600">Optimization Time</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
