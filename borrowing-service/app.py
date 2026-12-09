from flask import Flask, request, jsonify
from dotenv import load_dotenv
from config.db import borrowings_collection
import os

load_dotenv()

app = Flask(__name__)


@app.get("/borrowings")
def get_borrowings():
    records = list(borrowings_collection.find())

    for record in records:
        record["_id"] = str(record["_id"])

    return jsonify(records)


@app.post("/borrowings")
def create_borrowing():
    data = request.get_json()

    borrowing = {
        "book_id": data["book_id"],
        "patron_name": data["patron_name"],
        "status": "borrowed"
    }

    result = borrowings_collection.insert_one(borrowing)

    borrowing["_id"] = str(result.inserted_id)

    return jsonify(borrowing), 201


@app.put("/borrowings/<borrowing_id>/return")
def return_book(borrowing_id):

    from bson.objectid import ObjectId

    try:
        result = borrowings_collection.update_one(
            {"_id": ObjectId(borrowing_id)},
            {"$set": {"status": "returned"}}
        )

        if result.matched_count == 0:
            return jsonify({
                "error": "Borrowing record not found"
            }), 404

        record = borrowings_collection.find_one(
            {"_id": ObjectId(borrowing_id)}
        )

        record["_id"] = str(record["_id"])

        return jsonify(record)

    except Exception:
        return jsonify({
            "error": "Invalid borrowing ID"
        }), 400


@app.get("/health")
def health():
    return jsonify({
        "service": "Borrowing Service",
        "status": "running"
    })


@app.get("/db-test")
def db_test():
    try:
        borrowings_collection.find_one()

        return jsonify({
            "database": "MongoDB",
            "status": "connected",
            "database_name": os.getenv(
                "MONGO_DB",
                "library_borrowing"
            )
        })

    except Exception as error:
        return jsonify({
            "database": "MongoDB",
            "status": "connection failed",
            "error": str(error)
        }), 500


if __name__ == "__main__":
    app.run(
        host="0.0.0.0",
        port=int(os.getenv("PORT", 5002)),
        debug=True
    )

