import { 
  BarChart, 
  Bar, 
  PieChart, 
  Pie, 
  Cell, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer 
} from 'recharts'

const Charts = ({ data }) => {
  const { selected_foods, dp_solution, brute_solution, dp_time, brute_time } = data

  // Prepare data for protein contribution bar chart
  const proteinData = selected_foods.map(food => ({
    name: food.name.length > 15 ? food.name.substring(0, 15) + '...' : food.name,
    protein: food.protein,
    calories: food.calories,
    cost: food.cost
  })).sort((a, b) => b.protein - a.protein).slice(0, 10)

  // Prepare data for pie chart (food distribution by type)
  const vegCount = selected_foods.filter(food => food.isVeg).length
  const nonVegCount = selected_foods.filter(food => !food.isVeg).length
  
  const foodTypeData = [
    { name: 'Vegetarian', value: vegCount, color: '#10b981' },
    { name: 'Non-Vegetarian', value: nonVegCount, color: '#ef4444' }
  ]

  // Prepare data for algorithm comparison
  const algorithmData = [
    {
      name: 'Dynamic Programming',
      protein: dp_solution.protein,
      calories: dp_solution.calories,
      cost: dp_solution.cost,
      time: parseFloat(dp_time) * 1000 // Convert to milliseconds
    },
    {
      name: 'Brute Force',
      protein: brute_solution.protein,
      calories: brute_solution.calories,
      cost: brute_solution.cost,
      time: parseFloat(brute_time) * 1000 // Convert to milliseconds
    }
  ]

  // Prepare data for cost vs protein scatter
  const costProteinData = selected_foods.map(food => ({
    name: food.name.length > 12 ? food.name.substring(0, 12) + '...' : food.name,
    cost: food.cost,
    protein: food.protein,
    isVeg: food.isVeg
  }))

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899']

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
          <p className="font-semibold text-gray-900">{label}</p>
          {payload.map((entry, index) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {entry.name}: {entry.value}
            </p>
          ))}
        </div>
      )
    }
    return null
  }

  return (
    <div className="space-y-8">
      {/* Protein Contribution Chart */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Protein Sources</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={proteinData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis 
              dataKey="name" 
              angle={-45} 
              textAnchor="end" 
              height={80}
              fontSize={12}
            />
            <YAxis />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="protein" fill="#3b82f6" name="Protein (g)" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Food Type Distribution */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Food Type Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={foodTypeData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {foodTypeData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Algorithm Performance Comparison */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Algorithm Performance</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={algorithmData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" fontSize={12} />
              <YAxis />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Bar dataKey="protein" fill="#10b981" name="Protein (g)" />
              <Bar dataKey="time" fill="#f59e0b" name="Time (ms)" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Cost vs Protein Scatter Plot */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Cost vs Protein Analysis</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={costProteinData} layout="horizontal">
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis type="number" dataKey="cost" name="Cost (₹)" />
            <YAxis dataKey="name" type="category" width={100} fontSize={12} />
            <Tooltip content={<CustomTooltip />} />
            <Bar 
              dataKey="protein" 
              fill="#8b5cf6" 
              name="Protein (g)"
              shape={(props) => {
                const { x, y, width, height, payload } = props
                return (
                  <rect
                    x={x}
                    y={y}
                    width={width}
                    height={height}
                    fill={payload.isVeg ? '#10b981' : '#ef4444'}
                  />
                )
              }}
            />
          </BarChart>
        </ResponsiveContainer>
        <div className="flex items-center justify-center space-x-6 mt-4">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-green-500 rounded"></div>
            <span className="text-sm text-gray-600">Vegetarian</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-red-500 rounded"></div>
            <span className="text-sm text-gray-600">Non-Vegetarian</span>
          </div>
        </div>
      </div>

      {/* Nutritional Breakdown */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Nutritional Breakdown</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={proteinData.slice(0, 8)}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis 
              dataKey="name" 
              angle={-45} 
              textAnchor="end" 
              height={80}
              fontSize={12}
            />
            <YAxis />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <Bar dataKey="protein" fill="#3b82f6" name="Protein (g)" />
            <Bar dataKey="calories" fill="#f59e0b" name="Calories" />
            <Bar dataKey="cost" fill="#10b981" name="Cost (₹)" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default Charts
