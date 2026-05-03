from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    app_name: str = 'Humanizer SaaS API'
    secret_key: str = 'change-me'
    algorithm: str = 'HS256'
    access_token_minutes: int = 60
    database_url: str = 'postgresql://postgres:postgres@localhost:5432/humanizer'
    openai_api_key: str = ''
    class Config: env_file = '.env'

settings = Settings()
