from backend.database.database import engine, Base

# Import every model so create_all knows about all tables
from backend.models.experiment import Experiment  # noqa: F401
from backend.models.agent_execution import AgentExecution  # noqa: F401
from backend.models.artifact import Artifact  # noqa: F401

print("Creating database tables...")

Base.metadata.create_all(bind=engine)

print("Database tables created successfully!")