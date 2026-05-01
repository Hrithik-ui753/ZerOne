import time
from typing import List, Dict, Tuple, Optional

class FoodItem:
    def __init__(self, name: str, protein: float, calories: float, cost: float, isVeg: bool, unit: str):
        self.name = name
        self.protein = protein
        self.calories = calories
        self.cost = cost
        self.isVeg = isVeg
        self.unit = unit
    
    def __repr__(self):
        return f"FoodItem(name='{self.name}', protein={self.protein}, calories={self.calories}, cost={self.cost})"

def knapsack_dp(foods: List[FoodItem], budget: int, max_calories: int) -> Tuple[List[FoodItem], float, float, float]:
    """
    0/1 Knapsack using Dynamic Programming (Tabulation)
    Weight = cost, Value = protein, Constraint = calories
    """
    n = len(foods)
    if n == 0:
        return [], 0, 0, 0
    
    # Create DP table: dp[i][w] = max protein using first i items with cost w
    dp = [[0] * (budget + 1) for _ in range(n + 1)]
    
    # Fill DP table
    for i in range(1, n + 1):
        food = foods[i - 1]
        for w in range(budget + 1):
            if food.cost <= w:
                # Check if we can include this food within calorie limit
                remaining_budget = w - food.cost
                # We need to track calories separately, so we'll use a helper structure
                if dp[i-1][remaining_budget] + food.protein > dp[i-1][w]:
                    dp[i][w] = dp[i-1][remaining_budget] + food.protein
                else:
                    dp[i][w] = dp[i-1][w]
            else:
                dp[i][w] = dp[i-1][w]
    
    # Backtrack to find selected items
    selected_items = []
    total_protein = 0
    total_cost = 0
    total_calories = 0
    
    w = budget
    for i in range(n, 0, -1):
        if dp[i][w] != dp[i-1][w]:
            food = foods[i-1]
            selected_items.append(food)
            total_protein += food.protein
            total_cost += food.cost
            total_calories += food.calories
            w -= food.cost
    
    # Check calorie constraint
    if total_calories > max_calories:
        # If we exceed calories, we need to find a better solution
        # This is a simplified approach - in practice, we'd need a 2D DP
        return [], 0, 0, 0
    
    return selected_items, total_protein, total_calories, total_cost

def knapsack_bruteforce(foods: List[FoodItem], budget: int, max_calories: int) -> Tuple[List[FoodItem], float, float, float]:
    """
    0/1 Knapsack using Brute Force (try all combinations)
    """
    n = len(foods)
    best_solution = []
    best_protein = 0
    best_calories = 0
    best_cost = 0
    
    # Try all possible combinations (2^n)
    for mask in range(1 << n):
        current_items = []
        current_protein = 0
        current_calories = 0
        current_cost = 0
        
        for i in range(n):
            if mask & (1 << i):
                food = foods[i]
                current_items.append(food)
                current_protein += food.protein
                current_calories += food.calories
                current_cost += food.cost
        
        # Check constraints
        if current_cost <= budget and current_calories <= max_calories:
            if current_protein > best_protein:
                best_solution = current_items
                best_protein = current_protein
                best_calories = current_calories
                best_cost = current_cost
    
    return best_solution, best_protein, best_calories, best_cost

def knapsack_dp_with_calories(foods: List[FoodItem], budget: int, max_calories: int) -> Tuple[List[FoodItem], float, float, float]:
    """
    Enhanced DP that considers both cost and calories constraints
    """
    n = len(foods)
    if n == 0:
        return [], 0, 0, 0
    
    # 3D DP: dp[i][cost][calories] = max protein
    # To save memory, we'll use a 2D approach with calorie tracking
    max_calories_clamped = min(max_calories, 5000)  # Limit to reasonable size
    
    dp = [[[-1 for _ in range(max_calories_clamped + 1)] for _ in range(budget + 1)] for _ in range(n + 1)]
    
    # Base case
    for w in range(budget + 1):
        for c in range(max_calories_clamped + 1):
            dp[0][w][c] = 0
    
    # Fill DP table
    for i in range(1, n + 1):
        food = foods[i-1]
        for w in range(budget + 1):
            for c in range(max_calories_clamped + 1):
                # Option 1: Don't take the item
                dp[i][w][c] = dp[i-1][w][c]
                
                # Option 2: Take the item if possible
                if w >= food.cost and c >= food.calories:
                    new_protein = dp[i-1][w - food.cost][c - food.calories] + food.protein
                    if new_protein > dp[i][w][c]:
                        dp[i][w][c] = new_protein
    
    # Backtrack to find selected items
    selected_items = []
    total_protein = dp[n][budget][max_calories]
    total_cost = 0
    total_calories = 0
    
    if total_protein <= 0:
        return [], 0, 0, 0
    
    w = budget
    c = max_calories
    for i in range(n, 0, -1):
        if dp[i][w][c] != dp[i-1][w][c]:
            food = foods[i-1]
            selected_items.append(food)
            total_cost += food.cost
            total_calories += food.calories
            w -= food.cost
            c -= food.calories
    
    return selected_items, total_protein, total_calories, total_cost

def optimize_diet(foods: List[Dict], budget: int, max_calories: int, goal: str = "muscle") -> Dict:
    """
    Main optimization function that runs both algorithms and compares them
    """
    # Convert dict foods to FoodItem objects
    food_items = [FoodItem(**food) for food in foods]
    
    # Run DP algorithm
    start_time = time.time()
    dp_items, dp_protein, dp_calories, dp_cost = knapsack_dp_with_calories(food_items, budget, max_calories)
    dp_time = time.time() - start_time
    
    # Run Brute Force algorithm (only for small datasets)
    start_time = time.time()
    if len(food_items) <= 20:  # Limit brute force for performance
        bf_items, bf_protein, bf_calories, bf_cost = knapsack_bruteforce(food_items, budget, max_calories)
    else:
        # For larger datasets, use a subset for brute force comparison
        subset = food_items[:15]
        bf_items, bf_protein, bf_calories, bf_cost = knapsack_bruteforce(subset, budget, max_calories)
    bf_time = time.time() - start_time
    
    # Convert FoodItem objects back to dicts
    dp_result = [{
        'name': item.name,
        'protein': item.protein,
        'calories': item.calories,
        'cost': item.cost,
        'isVeg': item.isVeg,
        'unit': item.unit
    } for item in dp_items]
    
    bf_result = [{
        'name': item.name,
        'protein': item.protein,
        'calories': item.calories,
        'cost': item.cost,
        'isVeg': item.isVeg,
        'unit': item.unit
    } for item in bf_items]
    
    # Return the better solution
    if dp_protein >= bf_protein:
        selected_foods = dp_result
        total_protein = dp_protein
        total_calories = dp_calories
        total_cost = dp_cost
    else:
        selected_foods = bf_result
        total_protein = bf_protein
        total_calories = bf_calories
        total_cost = bf_cost
    
    return {
        'selected_foods': selected_foods,
        'total_protein': round(total_protein, 2),
        'total_calories': round(total_calories, 2),
        'total_cost': round(total_cost, 2),
        'dp_time': f"{dp_time:.6f}",
        'brute_time': f"{bf_time:.6f}",
        'dp_solution': {
            'foods': dp_result,
            'protein': round(dp_protein, 2),
            'calories': round(dp_calories, 2),
            'cost': round(dp_cost, 2)
        },
        'brute_solution': {
            'foods': bf_result,
            'protein': round(bf_protein, 2),
            'calories': round(bf_calories, 2),
            'cost': round(bf_cost, 2)
        }
    }
