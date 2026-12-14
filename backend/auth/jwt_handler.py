from jose import jwt, JWTError
from datetime import datetime, timedelta
from config import SECRET_KEY
ALGORITHM = "HS256"

def create_access_token(data):

    payload = data.copy()

    expire = datetime.utcnow() + timedelta(days=1)

    payload.update(
        {"exp": expire}
    )

    return jwt.encode(
        payload,
        SECRET_KEY,
        algorithm=ALGORITHM
    )


def verify_token(token):

    try:
        payload = jwt.decode(
            token,
            SECRET_KEY,
            algorithms=[ALGORITHM]
        )

        return payload

    except JWTError:
        return None