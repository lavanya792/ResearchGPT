from fastapi import HTTPException
from database.mongodb import papers_collection


def verify_paper_owner(
    paper,
    email
):

    paper_doc = papers_collection.find_one({
        "paper_name": paper,
        "uploaded_by": email
    })

    if not paper_doc:

        raise HTTPException(
            status_code=403,
            detail="Access denied"
        )

    return paper_doc