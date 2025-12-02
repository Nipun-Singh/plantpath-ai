from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from app.crew.crew_runner import PlantPathCrew
import logging

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Initialize FastAPI app
app = FastAPI(
    title="PlantPath AI",
    description="AI-powered plant recommendation system based on geographic location",
    version="1.0.0"
)

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify exact origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Request model
class LocationRequest(BaseModel):
    latitude: float = Field(..., ge=-90, le=90, description="Latitude coordinate")
    longitude: float = Field(..., ge=-180, le=180, description="Longitude coordinate")

# Response model
class PlantRecommendationResponse(BaseModel):
    status: str
    latitude: float
    longitude: float
    report: dict | str

@app.get("/")
def root():
    """Root endpoint"""
    return {
        "message": "Welcome to PlantPath AI",
        "version": "1.0.0",
        "endpoints": {
            "analyze": "/api/analyze",
            "health": "/health"
        }
    }

@app.get("/health")
def health_check():
    """Health check endpoint"""
    return {"status": "healthy"}

@app.post("/api/analyze", response_model=PlantRecommendationResponse)
async def analyze_location(request: LocationRequest):
    """
    Analyze location and return plant recommendations
    
    Args:
        request: LocationRequest containing latitude and longitude
    
    Returns:
        Plant recommendations and cultivation advice
    """
    try:
        logger.info(f"Analyzing location: {request.latitude}, {request.longitude}")
        
        # Create and run the crew
        crew = PlantPathCrew(
            latitude=request.latitude,
            longitude=request.longitude
        )
        
        result = crew.run()
        
        logger.info("Analysis completed successfully")
        return result
        
    except Exception as e:
        logger.error(f"Error during analysis: {str(e)}")
        raise HTTPException(
            status_code=500,
            detail=f"Error analyzing location: {str(e)}"
        )

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)