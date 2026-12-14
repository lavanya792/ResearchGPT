import requests


def search_related_papers(topic):

    url = (
        "https://api.semanticscholar.org/graph/v1/paper/search"
    )

    params = {
        "query": topic,
        "limit": 5,
        "fields": "title,authors,year,url"
    }

    try:

        response = requests.get(
            url,
            params=params,
            timeout=10
        )

        if response.status_code == 429:

            return {
                "message":
                "Semantic Scholar rate limit exceeded"
            }

        return response.json()

    except Exception as e:

        return {
            "error": str(e)
        }