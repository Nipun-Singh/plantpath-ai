from crewai import Agent
from app.config import Config
from app.crew.llm import get_llm
from app.crew.tools import get_current_date, calculate_season, reverse_geocode

def create_agents():
    """
    Create all agents based on YAML configuration
    
    Returns:
        Dictionary of agent instances
    """
    agents_config = Config.get_agents_config()
    llm = get_llm()
    
    # Common tools available to all agents
    common_tools = [get_current_date, calculate_season, reverse_geocode]
    
    agents = {}
    
    # Location Analyst Agent
    config = agents_config['location_analyst']
    agents['location_analyst'] = Agent(
        role=config['role'],
        goal=config['goal'],
        backstory=config['backstory'],
        llm=llm,
        tools=common_tools,
        verbose=config.get('verbose', True),
        allow_delegation=config.get('allow_delegation', False)
    )
    
    # Climate Researcher Agent
    config = agents_config['climate_researcher']
    agents['climate_researcher'] = Agent(
        role=config['role'],
        goal=config['goal'],
        backstory=config['backstory'],
        llm=llm,
        verbose=config.get('verbose', True),
        allow_delegation=config.get('allow_delegation', False)
    )
    
    # Agricultural Expert Agent
    config = agents_config['agricultural_expert']
    agents['agricultural_expert'] = Agent(
        role=config['role'],
        goal=config['goal'],
        backstory=config['backstory'],
        llm=llm,
        verbose=config.get('verbose', True),
        allow_delegation=config.get('allow_delegation', False)
    )
    
    # Local Farming Advisor Agent
    config = agents_config['local_farming_advisor']
    agents['local_farming_advisor'] = Agent(
        role=config['role'],
        goal=config['goal'],
        backstory=config['backstory'],
        llm=llm,
        verbose=config.get('verbose', True),
        allow_delegation=config.get('allow_delegation', False)
    )
    
    # Report Compiler Agent
    config = agents_config['report_compiler']
    agents['report_compiler'] = Agent(
        role=config['role'],
        goal=config['goal'],
        backstory=config['backstory'],
        llm=llm,
        verbose=config.get('verbose', True),
        allow_delegation=config.get('allow_delegation', False)
    )
    
    return agents

