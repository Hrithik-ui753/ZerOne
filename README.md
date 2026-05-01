# ZerOne - Smart Gym Nutrition Optimizer

A full-stack web application that generates optimal gym diet plans using the 0/1 Knapsack Algorithm implemented in Python.

## 🎯 Project Overview

ZerOne helps users maximize protein intake while staying within budget and calorie limits through advanced algorithmic optimization. The system demonstrates practical applications of Dynamic Programming and provides a professional, user-friendly interface for nutrition planning.

## 🧩 Tech Stack

### Frontend
- **React.js** (Vite) - Modern UI framework
- **Tailwind CSS** - Utility-first CSS framework
- **Recharts** - Data visualization library
- **Lucide React** - Icon library
- **React Router** - Client-side routing

### Backend
- **Python** (Flask) - RESTful API server
- **Flask-CORS** - Cross-origin resource sharing
- **0/1 Knapsack Algorithm** - Core optimization logic

## 🧠 Core Algorithm

### Implementation Details
- **0/1 Knapsack Problem** with Dynamic Programming (Tabulation)
- **Brute Force Method** for algorithm comparison
- **Multi-constraint Optimization**: Cost (weight), Protein (value), Calories (constraint)
- **Backtracking** for item selection reconstruction

### Algorithm Mapping
- Weight → Cost (primary constraint)
- Value → Protein (maximization goal)
- Constraint → Calories (secondary constraint)

## 📊 Dataset

Comprehensive food database with 100+ items including:
- **50 Vegetarian Items**: Soya chunks, Paneer, Dals, Nuts, Grains, Vegetables
- **50 Non-Vegetarian Items**: Chicken, Fish, Eggs, Meat varieties

Each item includes:
- Name, Protein (g), Calories, Cost (₹), Vegetarian status, Unit

## 🚀 Features

### Core Features
- ✅ Knapsack-based diet optimization
- ✅ Real-time result generation
- ✅ Clean, modern UI dashboard
- ✅ Goal-based recommendations (Muscle/Fat Loss/Maintenance)
- ✅ Vegetarian/Vegan filtering options

### Advanced Features
- ✅ Algorithm comparison (DP vs Brute Force)
- ✅ Performance metrics and timing analysis
- ✅ Interactive data visualizations
- ✅ Progress tracking and analytics
- ✅ Export functionality

### UX Features
- ✅ Responsive design (Mobile + Desktop)
- ✅ Loading states and smooth animations
- ✅ Error handling and validation
- ✅ Intuitive navigation and user flow

## 📁 Project Structure

```
ZO/
├── backend/
│   ├── app.py              # Flask API server
│   ├── knapsack.py         # Algorithm implementation
│   ├── foods.json          # Food dataset
│   └── requirements.txt    # Python dependencies
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── FoodCard.jsx
│   │   │   └── Charts.jsx
│   │   ├── pages/
│   │   │   ├── Landing.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   └── Results.jsx
│   │   ├── services/
│   │   │   └── api.js      # API client
│   │   ├── App.jsx         # Main app component
│   │   └── main.jsx        # App entry point
│   ├── package.json        # Node.js dependencies
│   └── vite.config.js      # Vite configuration
└── README.md               # This file
```

## 🛠️ Setup & Installation

### Prerequisites
- Node.js 16+ and npm
- Python 3.8+
- Git

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Create virtual environment:
```bash
python -m venv venv
```

3. Activate virtual environment:
```bash
# Windows
venv\Scripts\activate
# macOS/Linux
source venv/bin/activate
```

4. Install dependencies:
```bash
pip install -r requirements.txt
```

5. Start the Flask server:
```bash
python app.py
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:5173`

## 📡 API Endpoints

### POST `/optimize`
Optimize diet based on user constraints.

**Request Body:**
```json
{
  "budget": 500,
  "calories": 2000,
  "goal": "muscle",
  "vegOnly": false
}
```

**Response:**
```json
{
  "selected_foods": [...],
  "total_protein": 45.2,
  "total_calories": 1950,
  "total_cost": 480,
  "dp_time": "0.001234",
  "brute_time": "0.045678",
  "recommendations": [...]
}
```

### GET `/foods`
Get all available food items.

### GET `/health`
Health check endpoint.

## 🎨 UI/UX Design

- **Modern, clean interface** with card-based layouts
- **Responsive design** for all screen sizes
- **Smooth animations** and micro-interactions
- **Professional color scheme** (Primary: Blue, Secondary: Yellow)
- **Intuitive navigation** with clear user flow

## 🧪 Testing Scenarios

The application handles various edge cases:
- Low budget constraints
- High calorie limits
- Vegetarian-only mode
- No valid solutions
- Invalid input validation

## 📈 Algorithm Performance

- **Dynamic Programming**: O(n × W) time complexity
- **Brute Force**: O(2^n) time complexity (for comparison)
- **Memory Optimization**: Efficient DP table management
- **Scalability**: Handles 100+ food items efficiently

## 🎯 Learning Outcomes

This project demonstrates:
- **Algorithm Design & Analysis**: Knapsack problem implementation
- **Full-Stack Development**: React + Flask integration
- **Data Structures**: Efficient DP table usage
- **API Design**: RESTful endpoint creation
- **Frontend Development**: Modern React patterns
- **UI/UX Principles**: User-centered design

## 🚀 Future Enhancements

- [ ] Dark/Light mode toggle
- [ ] PDF export functionality
- [ ] AI-powered recommendations
- [ ] User authentication and profiles
- [ ] Meal planning calendar
- [ ] Nutritional goal tracking
- [ ] Mobile app development

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

For any questions or issues, please open an issue on the GitHub repository.

---

**Built with ❤️ using React, Python, and Advanced Algorithms**
