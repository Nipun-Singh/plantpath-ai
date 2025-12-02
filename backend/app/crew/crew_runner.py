from crewai import Crew, Process
from app.crew.agents import create_agents
from app.crew.tasks import create_tasks
import json

class PlantPathCrew:
    """Main crew orchestrator for PlantPath AI"""
    
    def __init__(self, latitude: float, longitude: float):
        """
        Initialize the crew with location coordinates
        
        Args:
            latitude: Latitude coordinate
            longitude: Longitude coordinate
        """
        self.latitude = latitude
        self.longitude = longitude
        self.agents = create_agents()
        self.tasks = create_tasks(self.agents, latitude, longitude)
    
    def run(self) -> dict:
        """
        Execute the crew and return plant recommendations
        
        Returns:
            Dictionary containing analysis results and recommendations
        """
        # Create the crew
        crew = Crew(
            agents=list(self.agents.values()),
            tasks=self.tasks,
            process=Process.sequential,  # Execute tasks in sequence
            verbose=True
        )
        
        # Execute the crew
        result = crew.kickoff()
        
        # Parse and structure the result
        try:
            # If the result is already a dict, return it
            if isinstance(result, dict):
                return result
            
            # If it's a string, try to parse as JSON
            if isinstance(result, str):
                try:
                    return json.loads(result)
                except json.JSONDecodeError:
                    # If not JSON, wrap in a response object
                    return {
                        "status": "success",
                        "latitude": self.latitude,
                        "longitude": self.longitude,
                        "report": result
                    }
            
            # Default response
            return {
                "status": "success",
                "latitude": self.latitude,
                "longitude": self.longitude,
                "report": str(result)
            }
        except Exception as e:
            return {
                "status": "error",
                "message": f"Error processing results: {str(e)}",
                "raw_result": str(result)
            }
