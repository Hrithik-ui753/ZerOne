import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Download, TrendingUp, Clock, Target, DollarSign } from 'lucide-react'
import FoodCard from '../components/FoodCard'
import Charts from '../components/Charts'

const Results = ({ optimizationData }) => {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('overview')

  if (!optimizationData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">No Results Available</h2>
          <p className="text-gray-600 mb-6">Please optimize your diet first</p>
          <button
            onClick={() => navigate('/dashboard')}
            className="btn-primary"
          >
            Go to Dashboard
          </button>
        </div>
      </div>
    )
  }

  const { selected_foods, total_protein, total_calories, total_cost, dp_time, brute_time, input_params, recommendations } = optimizationData

  const getGoalIcon = (goal) => {
    switch (goal) {
      case 'muscle':
        return '💪'
      case 'fat_loss':
        return '🔥'
      case 'maintenance':
        return '⚖️'
      default:
        return '🎯'
    }
  }

  const getProgressPercentage = (current, target) => {
    return Math.min((current / target) * 100, 100)
  }

  const exportToPDF = () => {
    // Simple text export for now
    const content = `
ZerOne Diet Plan
================

Input Parameters:
- Budget: ₹${input_params.budget}
- Calories: ${input_params.calories}
- Goal: ${input_params.goal} ${getGoalIcon(input_params.goal)}
- Vegetarian: ${input_params.vegOnly ? 'Yes' : 'No'}

Optimized Diet Plan:
${selected_foods.map((food, index) => 
  `${index + 1}. ${food.name} - Protein: ${food.protein}g, Calories: ${food.calories}, Cost: ₹${food.cost}`
).join('\n')}

Totals:
- Total Protein: ${total_protein}g
- Total Calories: ${total_calories}
- Total Cost: ₹${total_cost}

Algorithm Performance:
- DP Time: ${dp_time}s
- Brute Force Time: ${brute_time}s

Recommendations:
${recommendations.map(rec => `- ${rec}`).join('\n')}
    `
    
    const blob = new Blob([content], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'zerone-diet-plan.txt'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={() => navigate('/dashboard')}
              className="flex items-center space-x-2 text-gray-600 hover:text-primary-600 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Dashboard</span>
            </button>
            
            <button
              onClick={exportToPDF}
              className="flex items-center space-x-2 text-gray-600 hover:text-primary-600 transition-colors"
            >
              <Download className="h-4 w-4" />
              <span>Export Plan</span>
            </button>
          </div>
          
          <div className="text-center">
            <Target className="h-12 w-12 text-primary-600 mx-auto mb-4" />
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Your Optimized Diet Plan
            </h1>
            <p className="text-lg text-gray-600">
              Personalized nutrition plan based on your {input_params.goal} goal {getGoalIcon(input_params.goal)}
            </p>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="card">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-500">Total Protein</span>
              <TrendingUp className="h-4 w-4 text-green-600" />
            </div>
            <div className="text-2xl font-bold text-gray-900">{total_protein}g</div>
            <div className="text-xs text-gray-500">Daily target achieved</div>
          </div>
          
          <div className="card">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-500">Total Calories</span>
              <Target className="h-4 w-4 text-blue-600" />
            </div>
            <div className="text-2xl font-bold text-gray-900">{total_calories}</div>
            <div className="text-xs text-gray-500">Within limit</div>
          </div>
          
          <div className="card">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-500">Total Cost</span>
              <DollarSign className="h-4 w-4 text-yellow-600" />
            </div>
            <div className="text-2xl font-bold text-gray-900">₹{total_cost}</div>
            <div className="text-xs text-gray-500">Budget used</div>
          </div>
          
          <div className="card">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-500">Optimization Time</span>
              <Clock className="h-4 w-4 text-purple-600" />
            </div>
            <div className="text-2xl font-bold text-gray-900">{dp_time}s</div>
            <div className="text-xs text-gray-500">DP algorithm</div>
          </div>
        </div>

        {/* Progress Bars */}
        <div className="card mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Progress Towards Goals</h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">Budget Usage</span>
                <span className="font-medium">₹{total_cost} / ₹{input_params.budget}</span>
              </div>
              <div className="progress-bar">
                <div 
                  className="progress-fill bg-yellow-500"
                  style={{ width: `${getProgressPercentage(total_cost, input_params.budget)}%` }}
                ></div>
              </div>
            </div>
            
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">Calorie Usage</span>
                <span className="font-medium">{total_calories} / {input_params.calories}</span>
              </div>
              <div className="progress-bar">
                <div 
                  className="progress-fill bg-blue-500"
                  style={{ width: `${getProgressPercentage(total_calories, input_params.calories)}%` }}
                ></div>
              </div>
            </div>
            
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">Protein Target</span>
                <span className="font-medium">{total_protein}g / {Math.round(input_params.calories * 0.25 / 4)}g</span>
              </div>
              <div className="progress-bar">
                <div 
                  className="progress-fill bg-green-500"
                  style={{ width: `${getProgressPercentage(total_protein, input_params.calories * 0.25 / 4)}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200 mb-8">
          <nav className="-mb-px flex space-x-8">
            <button
              onClick={() => setActiveTab('overview')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'overview'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveTab('foods')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'foods'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Food Items ({selected_foods.length})
            </button>
            <button
              onClick={() => setActiveTab('charts')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'charts'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Analytics
            </button>
            <button
              onClick={() => setActiveTab('recommendations')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'recommendations'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Recommendations
            </button>
          </nav>
        </div>

        {/* Tab Content */}
        <div className="min-h-[400px]">
          {activeTab === 'overview' && (
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Optimization Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between py-2 border-b">
                    <span className="text-gray-600">Foods Selected</span>
                    <span className="font-medium">{selected_foods.length} items</span>
                  </div>
                  <div className="flex justify-between py-2 border-b">
                    <span className="text-gray-600">Algorithm Used</span>
                    <span className="font-medium">Dynamic Programming</span>
                  </div>
                  <div className="flex justify-between py-2 border-b">
                    <span className="text-gray-600">Processing Time</span>
                    <span className="font-medium">{dp_time}s</span>
                  </div>
                  <div className="flex justify-between py-2 border-b">
                    <span className="text-gray-600">Brute Force Time</span>
                    <span className="font-medium">{brute_time}s</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-gray-600">Efficiency Gain</span>
                    <span className="font-medium text-green-600">
                      {parseFloat(brute_time) > 0 ? `${(parseFloat(brute_time) / parseFloat(dp_time)).toFixed(1)}x faster` : 'N/A'}
                    </span>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Protein Sources</h3>
                <div className="space-y-2">
                  {selected_foods
                    .sort((a, b) => b.protein - a.protein)
                    .slice(0, 5)
                    .map((food, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <span className="font-medium text-gray-900">{food.name}</span>
                        <span className="text-primary-600 font-semibold">{food.protein}g</span>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'foods' && (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {selected_foods.map((food, index) => (
                <FoodCard key={index} food={food} />
              ))}
            </div>
          )}

          {activeTab === 'charts' && (
            <Charts data={optimizationData} />
          )}

          {activeTab === 'recommendations' && (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Personalized Recommendations</h3>
              <div className="space-y-3">
                {recommendations.map((rec, index) => (
                  <div key={index} className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <div className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold mt-0.5">
                        {index + 1}
                      </div>
                      <p className="text-gray-700">{rec}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Results
