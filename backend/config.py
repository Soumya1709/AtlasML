"""
AtlasML Configuration File
"""

import os

PROJECT_NAME = "AtlasML"
VERSION = "1.0.0"

# Base folder for everything the app writes to disk.
# Locally this is the project root; on Render it will be /var/data.
DATA_DIR = os.getenv("DATA_DIR", ".")

UPLOAD_FOLDER = os.path.join(DATA_DIR, "datasets")
ARTIFACT_DIR = os.path.join(DATA_DIR, "artifacts")

ALLOWED_EXTENSIONS = [".csv"]

MAX_FILE_SIZE_MB = 100