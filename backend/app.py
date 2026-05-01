from flask import Flask, request, jsonify
from flask_cors import CORS
import json
import os
import hashlib
import jwt
from datetime import datetime, timedelta
from knapsack import optimize_diet

app = Flask(__name__)
CORS(app)
app.config['SECRET_KEY'] = 'your-secret-key-change-in-production'

# Simple in-memory user storage (in production, use a database)
users = {}
user_id_counter = 1

def hash_password(password):
    """Hash password using SHA-256"""
    return hashlib.sha256(password.encode()).hexdigest()

def generate_token(user_id, email):
    """Generate JWT token"""
    payload = {
        'user_id': user_id,
        'email': email,
        'exp': datetime.utcnow() + timedelta(days=30)
    }
    return jwt.encode(payload, app.config['SECRET_KEY'], algorithm='HS256')
def load_foods():
    """Load food data from JSON file"""
    try:
        with open('foods.json', 'r') as f:
            foods_data = json.load(f)
        return foods_data
    except FileNotFoundError:
        return {"vegetarian": [], "non_vegetarian": []}

@app.route('/')
def home():
    """Home endpoint"""
    return jsonify({
        "message": "ZerOne Smart Gym Nutrition Optimizer API",
        "version": "1.0.0",
        "endpoints": {
            "/optimize": "POST - Optimize diet based on constraints",
            "/foods": "GET - Get available food items"
        }
    })

@app.route('/foods')
def get_foods():
    """Get all available food items"""
    foods_data = load_foods()
    return jsonify(foods_data)

@app.route('/optimize', methods=['POST'])
def optimize():
    """Optimize diet based on user constraints"""
    try:
        data = request.get_json()
    
        required_fields = ['budget', 'calories', 'goal', 'vegOnly']
        for field in required_fields:
            if field not in data:
                return jsonify({
                    "error": f"Missing required field: {field}"
                }), 400
        
        budget = data['budget']
        calories = data['calories']
        goal = data['goal']
        veg_only = data['vegOnly']
        
        if not isinstance(budget, (int, float)) or budget <= 0:
            return jsonify({
                "error": "Budget must be a positive number"
            }), 400
        
        if not isinstance(calories, (int, float)) or calories <= 0:
            return jsonify({
                "error": "Calories must be a positive number"
            }), 400
        
        if goal not in ['muscle', 'fat_loss', 'maintenance']:
            return jsonify({
                "error": "Goal must be one of: muscle, fat_loss, maintenance"
            }), 400
        
        if not isinstance(veg_only, bool):
            return jsonify({
                "error": "vegOnly must be a boolean"
            }), 400
        foods_data = load_foods()
        available_foods = []
        
        if veg_only:
            available_foods = foods_data.get('vegetarian', [])
        else:
            available_foods = foods_data.get('vegetarian', []) + foods_data.get('non_vegetarian', [])
        
        if not available_foods:
            return jsonify({
                "error": "No food items available"
            }), 400
        adjusted_calories = calories
        if goal == 'muscle':
            adjusted_calories = int(calories * 1.1)
        elif goal == 'fat_loss':
            adjusted_calories = int(calories * 0.9)
        result = optimize_diet(available_foods, budget, adjusted_calories, goal)
        result['input_params'] = {
            'budget': budget,
            'calories': calories,
            'adjusted_calories': adjusted_calories,
            'goal': goal,
            'vegOnly': veg_only,
            'total_foods_considered': len(available_foods)
        }
        
        result['recommendations'] = get_goal_recommendations(goal, result['total_protein'], calories)
        
        return jsonify(result)
        
    except Exception as e:
        return jsonify({
            "error": f"Internal server error: {str(e)}"
        }), 500

def get_goal_recommendations(goal: str, protein: float, calories: float) -> list:
    """Get goal-specific recommendations"""
    recommendations = []
    
    if goal == 'muscle':
        target_protein = calories * 0.3 / 4  
        if protein < target_protein:
            recommendations.append(f"Consider increasing protein intake to ~{target_protein:.1f}g for optimal muscle gain")
        recommendations.append("Focus on high-protein foods like chicken, eggs, paneer, and protein supplements")
        recommendations.append("Ensure adequate calorie surplus (300-500 calories above maintenance)")
    
    elif goal == 'fat_loss':
        target_protein = calories * 0.4 / 4  
        if protein < target_protein:
            recommendations.append(f"Consider increasing protein intake to ~{target_protein:.1f}g to preserve muscle mass")
        recommendations.append("Prioritize lean protein sources and minimize calorie-dense foods")
        recommendations.append("Create a moderate calorie deficit (500 calories below maintenance)")
    
    else:  
        target_protein = calories * 0.25 / 4  
        if protein < target_protein:
            recommendations.append(f"Consider increasing protein intake to ~{target_protein:.1f}g for balanced nutrition")
        recommendations.append("Maintain calorie balance with adequate protein for tissue repair")
        recommendations.append("Include a variety of protein sources for complete amino acid profile")
    
    return recommendations

@app.route('/register', methods=['POST'])
def register():
    """Register a new user"""
    global user_id_counter
    
    try:
        data = request.get_json()
        
        required_fields = ['name', 'email', 'password']
        for field in required_fields:
            if field not in data:
                return jsonify({
                    "error": f"Missing required field: {field}"
                }), 400
        
        name = data['name'].strip()
        email = data['email'].strip().lower()
        password = data['password']
        
        if not name or not email or not password:
            return jsonify({
                "error": "All fields are required"
            }), 400
        
        if len(password) < 6:
            return jsonify({
                "error": "Password must be at least 6 characters long"
            }), 400
        
        # Check if user already exists
        for user_id, user_data in users.items():
            if user_data['email'] == email:
                return jsonify({
                    "error": "Email already registered"
                }), 400
        
        # Create new user
        user_id = str(user_id_counter)
        user_id_counter += 1
        
        users[user_id] = {
            'id': user_id,
            'name': name,
            'email': email,
            'password': hash_password(password),
            'created_at': datetime.utcnow().isoformat()
        }
        
        # Generate token
        token = generate_token(user_id, email)
        
        return jsonify({
            "message": "User registered successfully",
            "user": {
                'id': user_id,
                'name': name,
                'email': email
            },
            "token": token
        })
        
    except Exception as e:
        return jsonify({
            "error": f"Registration failed: {str(e)}"
        }), 500

@app.route('/login', methods=['POST'])
def login():
    """Login user"""
    try:
        data = request.get_json()
        
        if 'email' not in data or 'password' not in data:
            return jsonify({
                "error": "Email and password are required"
            }), 400
        
        email = data['email'].strip().lower()
        password = data['password']
        
        if not email or not password:
            return jsonify({
                "error": "Email and password are required"
            }), 400
        
        # Find user
        user = None
        for user_id, user_data in users.items():
            if user_data['email'] == email:
                user = user_data
                break
        
        if not user:
            return jsonify({
                "error": "Invalid email or password"
            }), 401
        
        # Check password
        if user['password'] != hash_password(password):
            return jsonify({
                "error": "Invalid email or password"
            }), 401
        
        # Generate token
        token = generate_token(user['id'], user['email'])
        
        return jsonify({
            "message": "Login successful",
            "user": {
                'id': user['id'],
                'name': user['name'],
                'email': user['email']
            },
            "token": token
        })
        
    except Exception as e:
        return jsonify({
            "error": f"Login failed: {str(e)}"
        }), 500

@app.route('/health')
def health_check():
    """Health check endpoint"""
    return jsonify({
        "status": "healthy",
        "service": "ZerOne API",
        "version": "1.0.0"
    })

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
