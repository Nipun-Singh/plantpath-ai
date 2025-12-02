from crewai import Task
from app.config import Config

def create_tasks(agents: dict, latitude: float, longitude: float):
    """
    Create all tasks based on YAML configuration and input parameters
    
    Args:
        agents: Dictionary of agent instances
        latitude: Latitude coordinate
        longitude: Longitude coordinate
    
    Returns:
        List of task instances
    """
    tasks_config = Config.get_tasks_config()
    
    # Task 1: Analyze Location
    config = tasks_config['analyze_location']
    task1 = Task(
        description=config['description'].format(
            latitude=latitude,
            longitude=longitude
        ),
        expected_output=config['expected_output'],
        agent=agents['location_analyst']
    )
    
    # Task 2: Research Climate
    config = tasks_config['research_climate']
    task2 = Task(
        description=config['description'].format(
            location_info="{location_info}"  # Will be filled by context
        ),
        expected_output=config['expected_output'],
        agent=agents['climate_researcher'],
        context=[task1]  # Depends on task1
    )
    
    # Task 3: Recommend Plants
    config = tasks_config['recommend_plants']
    task3 = Task(
        description=config['description'].format(
            location_info="{location_info}",
            climate_info="{climate_info}"
        ),
        expected_output=config['expected_output'],
        agent=agents['agricultural_expert'],
        context=[task1, task2]  # Depends on task1 and task2
    )
    
    # Task 4: Provide Local Advice
    config = tasks_config['provide_local_advice']
    task4 = Task(
        description=config['description'].format(
            location_info="{location_info}",
            plant_recommendations="{plant_recommendations}"
        ),
        expected_output=config['expected_output'],
        agent=agents['local_farming_advisor'],
        context=[task1, task3]  # Depends on task1 and task3
    )
    
    # Task 5: Compile Final Report
    config = tasks_config['compile_final_report']
    task5 = Task(
        description=config['description'],
        expected_output=config['expected_output'],
        agent=agents['report_compiler'],
        context=[task1, task2, task3, task4]  # Depends on all previous tasks
    )
    
    return [task1, task2, task3, task4, task5]

