from database.mongodb import users_collection
from auth.password import hash_password, verify_password
from auth.jwt_handler import create_access_token
def register_user(
    name,
    email,
    password
):

    existing_user = users_collection.find_one(
        {"email": email.strip().lower()}
    )

    if existing_user:
        return {
            "message":
            "User already exists"
        }
    email = email.strip().lower()

    users_collection.insert_one(
        {
            "name": name,
            "email": email,
            "password":
                hash_password(password)
        }
    )

    return {
        "message":
        "User Registered"
    }


def login_user(email, password):
    email = email.strip().lower()

    user = users_collection.find_one(

        {"email": email}

    )
    print("USER FOUND", user)

    if not user:

        return {

            "message": "User not found"

        }

    if not verify_password(

        password,

        user["password"]

    ):

        return {

            "message": "Invalid password"

        }

    token = create_access_token(

        {

            "email": email

        }

    )

    return {

        "access_token": token

    }