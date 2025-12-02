from langchain_google_genai import ChatGoogleGenerativeAI
from app.config import Config

def get_llm(model: str = "gemini-1.5-flash", temperature: float = 0.7):
    """
    Initialize and return a Gemini LLM instance
    
    Args:
        model: Google Gemini model name (gemini-1.5-pro or gemini-1.5-flash)
        temperature: Sampling temperature (0.0 to 1.0)
    
    Returns:
        ChatGoogleGenerativeAI instance configured with API key
    """
    return ChatGoogleGenerativeAI(
        model=model,
        temperature=temperature,
        google_api_key=Config.GOOGLE_API_KEY,
        convert_system_message_to_human=True  # Required for Gemini compatibility
    )
