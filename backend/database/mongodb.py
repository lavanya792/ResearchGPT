from pymongo import MongoClient

client = MongoClient(
    "mongodb://localhost:27017"
)

db = client["researchgpt"]

users_collection = db["users"]
papers_collection = db["papers"]
chat_collection = db["chat_history"]