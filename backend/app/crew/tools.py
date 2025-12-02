from crewai_tools import tool
import requests
from datetime import datetime

@tool("Get Current Date")
def get_current_date() -> str:
    """Returns the current date in a readable format"""
    return datetime.now().strftime("%B %d, %Y")

@tool("Calculate Season")
def calculate_season(latitude: float) -> str:
    """
    Determines the current season based on latitude and current month.
    
    Args:
        latitude: The latitude of the location
    
    Returns:
        Current season (Spring, Summer, Fall, Winter)
    """
    month = datetime.now().month
    
    # Northern hemisphere
    if latitude >= 0:
        if month in [3, 4, 5]:
            return "Spring"
        elif month in [6, 7, 8]:
            return "Summer"
        elif month in [9, 10, 11]:
            return "Fall"
        else:
            return "Winter"
    # Southern hemisphere
    else:
        if month in [3, 4, 5]:
            return "Fall"
        elif month in [6, 7, 8]:
            return "Winter"
        elif month in [9, 10, 11]:
            return "Spring"
        else:
            return "Summer"

@tool("Reverse Geocode")
def reverse_geocode(latitude: float, longitude: float) -> str:
    """
    Converts latitude and longitude to location name using a geocoding service.
    
    Args:
        latitude: Latitude coordinate
        longitude: Longitude coordinate
    
    Returns:
        Location name or error message
    """
    try:
        # Using OpenStreetMap Nominatim API (free, no API key needed)
        url = f"https://nominatim.openstreetmap.org/reverse?lat={latitude}&lon={longitude}&format=json"
        headers = {'User-Agent': 'PlantPathAI/1.0'}
        response = requests.get(url, headers=headers, timeout=5)
        
        if response.status_code == 200:
            data = response.json()
            address = data.get('address', {})
            
            city = address.get('city') or address.get('town') or address.get('village')
            state = address.get('state')
            country = address.get('country')
            
            location_parts = [p for p in [city, state, country] if p]
            return ", ".join(location_parts)
        else:
            return f"Location at {latitude}, {longitude}"
    except Exception as e:
        return f"Location at {latitude}, {longitude}"

