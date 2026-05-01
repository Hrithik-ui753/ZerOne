import { Leaf, Beef } from 'lucide-react'

const FoodCard = ({ food }) => {
  const formatUnit = (unit) => {
    if (unit === 'kg') return 'per kg'
    if (unit === 'L') return 'per liter'
    if (unit === 'egg') return 'per egg'
    if (unit === 'piece') return 'per piece'
    return unit
  }

  const getProteinColor = (protein) => {
    if (protein >= 25) return 'text-green-600 bg-green-50'
    if (protein >= 15) return 'text-blue-600 bg-blue-50'
    if (protein >= 10) return 'text-yellow-600 bg-yellow-50'
    return 'text-gray-600 bg-gray-50'
  }

  return (
    <div className="card hover:shadow-xl transition-all duration-300 group">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 mb-1 group-hover:text-primary-600 transition-colors">
            {food.name}
          </h3>
          <div className="flex items-center space-x-2">
            {food.isVeg ? (
              <div className="flex items-center space-x-1 text-green-600">
                <Leaf className="h-3 w-3" />
                <span className="text-xs font-medium">Vegetarian</span>
              </div>
            ) : (
              <div className="flex items-center space-x-1 text-red-600">
                <Beef className="h-3 w-3" />
                <span className="text-xs font-medium">Non-Veg</span>
              </div>
            )}
            <span className="text-xs text-gray-500">({formatUnit(food.unit)})</span>
          </div>
        </div>
        
        <div className={`px-2 py-1 rounded-full text-xs font-semibold ${getProteinColor(food.protein)}`}>
          {food.protein}g
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-600">Protein</span>
          <span className="font-semibold text-gray-900">{food.protein}g</span>
        </div>
        
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-600">Calories</span>
          <span className="font-semibold text-gray-900">{food.calories}</span>
        </div>
        
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-600">Cost</span>
          <span className="font-semibold text-gray-900">₹{food.cost}</span>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-gray-100">
        <div className="flex justify-between items-center text-xs">
          <span className="text-gray-500">Protein/₹</span>
          <span className="font-medium text-primary-600">
            {(food.protein / food.cost).toFixed(2)}g
          </span>
        </div>
        <div className="flex justify-between items-center text-xs mt-1">
          <span className="text-gray-500">Calories/₹</span>
          <span className="font-medium text-secondary-600">
            {(food.calories / food.cost).toFixed(0)}
          </span>
        </div>
      </div>
    </div>
  )
}

export default FoodCard
