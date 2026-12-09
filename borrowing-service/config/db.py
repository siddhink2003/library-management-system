from pymongo import MongoClient
import os

MONGO_HOST = os.getenv("MONGO_HOST", "localhost")
MONGO_PORT = os.getenv("MONGO_PORT", "27017")
MONGO_DB = os.getenv("MONGO_DB", "library_borrowing")

client = MongoClient(
    f"mongodb://{MONGO_HOST}:{MONGO_PORT}"
)

db = client[MONGO_DB]

borrowings_collection = db["borrowings"]