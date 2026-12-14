from fastapi import (
    FastAPI,
    UploadFile,
    File,
    Depends,
    HTTPException,
    Request
)
from fastapi.responses import FileResponse
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import OAuth2PasswordRequestForm

from slowapi import Limiter
from slowapi.util import get_remote_address

from pydantic import BaseModel

import os
import shutil

from auth.dependencies import get_current_user
from auth.auth import login_user, register_user

from database.mongodb import papers_collection, users_collection

from rag.summarizer import summarize_paper
from rag.pdf_loader import load_pdf
from rag.chunker import split_documents
from rag.vector_store import create_vector_store
from rag.retriever import get_retriever
from rag.llm import llm
from rag.qa_chain import ask_question
from database.mongodb import chat_collection
from datetime import datetime
from rag.insights import generate_insights
from rag.comparison import compare_papers
from rag.citations import extract_citations
from rag.report import generate_report
from rag.recommendation import recommend_related_papers
from fastapi.responses import FileResponse
from rag.report import export_report
from rag.reviewer import review_paper
from rag.similarity import compare_similarity
from rag.qa_chain import ask_question
from rag.semantic_scholar import (

    search_related_papers

)
from rag.classifier import classify_paper
from rag.quiz import generate_quiz
from rag.knowledge_graph import generate_graph
from rag.presentation import (
    generate_presentation
)
from fastapi import HTTPException

import os
from fastapi.responses import FileResponse
from fastapi import BackgroundTasks
from utils.paper_auth import verify_paper_owner

from rag.report import (
    generate_report,
    export_report
)

from fastapi.responses import FileResponse
app = FastAPI()
CURRENT_PDF = None
CURRENT_PAPER = None
# ==========================
# Models
# ==========================
from pydantic import BaseModel , EmailStr , Field 
class RegisterRequest(BaseModel):
    name: str = Field(
        min_length=2,
        max_length=50
    )
    email : EmailStr
    password : str = Field(
        min_length = 6
    )


# ==========================
# CORS
# ==========================

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

# ==========================
# Rate Limiter
# ==========================

limiter = Limiter(
    key_func=get_remote_address
)

app.state.limiter = limiter

# ==========================
# Globals
# ==========================



UPLOAD_DIR = "uploads"
MAX_FILE_SIZE = 20 * 1024 * 1024

os.makedirs(
    UPLOAD_DIR,
    exist_ok=True
)

# ==========================
# Helpers
# ==========================

def get_current_pdf_path():

    if CURRENT_PDF is None:
        raise HTTPException(
            status_code=404,
            detail="Paper not found"
            )

    return os.path.join(
        UPLOAD_DIR,
        CURRENT_PDF
    )
def recommend_related_papers(paper):

    topic = ask_question(

        "What is the main topic of this paper?",

        paper

    )

    papers = search_related_papers(

        topic

    )

    return papers
# ==========================
# Root
# ==========================

@app.get("/")
def root():
    return {
        "message": "ResearchGPT Backend Running"
    }

# ==========================
# Register
# ==========================

@app.post("/register")
def register(
    request: RegisterRequest
):

    return register_user(
        request.name,
        request.email,
        request.password
    )

# ==========================
# Login
# ==========================

@app.post("/login")
def login(
    form_data: OAuth2PasswordRequestForm = Depends()
):

    return login_user(
        form_data.username,
        form_data.password
    )

# ==========================
# Upload PDF
# ==========================

@app.post("/upload")
async def upload_pdf(
    file: UploadFile = File(...),
    user=Depends(get_current_user)
):

    global CURRENT_PDF
    global CURRENT_PAPER

    if file.content_type != "application/pdf":
        raise HTTPException(
            status_code=400,
            detail="Only PDF files are allowed"
        )

    contents = await file.read()

    if len(contents) > MAX_FILE_SIZE:
        raise HTTPException(
            status_code=400,
            detail="File exceeds 20MB"
        )

    file_path = os.path.join(
        UPLOAD_DIR,
        file.filename
    )

    with open(file_path, "wb") as buffer:
        buffer.write(contents)

    CURRENT_PDF = file.filename

    CURRENT_PAPER = os.path.splitext(
        file.filename
    )[0]

    return {
        "message": "PDF uploaded successfully",
        "filename": file.filename,
        "paper_name": CURRENT_PAPER
    }

# ==========================
# Read PDF
# ==========================

@app.get("/read")
def read_pdf():

    docs = load_pdf(
        get_current_pdf_path()
    )

    full_text = "\n\n".join(
        page.page_content
        for page in docs
    )

    return {

        "paper": CURRENT_PAPER,

        "pages": len(docs),

        "content": full_text

    }

# ==========================
# Chunks
# ==========================

@app.get("/chunks")
def create_chunks():

    docs = load_pdf(
        get_current_pdf_path()
    )

    chunks = split_documents(
        docs
    )

    return {
        "paper": CURRENT_PAPER,
        "total_chunks": len(chunks)
    }

# ==========================
# Index Paper
# ==========================


# ==========================
# Search
# ==========================

@app.get("/search")
def search():

    retriever = get_retriever(
        CURRENT_PAPER
    )

    docs = retriever.invoke(
        "What is the main topic of this paper?"
    )

    return {
        "paper": CURRENT_PAPER,
        "results": [
            doc.page_content[:500]
            for doc in docs
        ]
    }

# ==========================
# Ask Question
# ==========================

@app.get("/ask")
@limiter.limit("10/minute")
def ask(
    request: Request,
    question: str,
    paper: str,
    user=Depends(get_current_user)
):

    answer = ask_question(
        question,
        paper
    )

    chat_collection.insert_one({
        "user_email": user["email"],
        "paper": paper,
        "question": question,
        "answer": answer,
        "created_at": datetime.utcnow()
    })

    return {
        "paper": paper,
        "question": question,
        "answer": answer
    }

# ==========================
# Summarize
# ==========================

@app.get("/summarize")
def summarize(
    paper: str,
    user=Depends(get_current_user)
):

    summary = summarize_paper(
        paper
    )

    return {
        "paper": paper,
        "summary": summary
    }

# ==========================
# List Papers
# ==========================

@app.get("/papers")
def list_papers(
    user=Depends(get_current_user)
):

    papers = list(
        papers_collection.find(
            {
                "uploaded_by": user["email"]
            },
            {
                "_id": 0
            }
        )
    )

    return {
        "papers": papers
    }

# ==========================
# Paper Details
# ==========================


# ==========================
# Delete Paper
# ==========================

@app.delete("/paper/{paper_name}")
def delete_paper(
    paper_name: str,
    user=Depends(get_current_user)
):

    path = f"chroma_db/{paper_name}"

    if os.path.exists(path):
        shutil.rmtree(path)

    papers_collection.delete_many({
        "paper_name": paper_name
    })

    return {
        "message": "Deleted",
        "paper": paper_name
    }

# ==========================
# Test LLM
# ==========================

@app.get("/test-llm")
def test_llm():

    response = llm.invoke(
        "What is Retrieval Augmented Generation?"
    )

    return {
        "answer": str(response.content)
    }

# ==========================
# Debug
# ==========================

@app.get("/debug")
def debug():

    response = llm.invoke(
        "What is machine learning?"
    )

    return {
        "answer": str(response.content)
    }
@app.get("/history")
def history(
    user=Depends(get_current_user)
):

    chats = list(
        chat_collection.find(
            {
                "user_email":
                user["email"]
            },
            {
                "_id": 0
            }
        )
    )

    return {
        "history": chats
    }
@app.get("/history/{paper}")
def paper_history(
    paper: str,
    user=Depends(get_current_user)
):

    chats = list(
        chat_collection.find(
            {
                "user_email": user["email"],
                "paper": paper
            },
            {
                "_id": 0
            }
        )
    )

    return {
        "paper": paper,
        "history": chats
    }


@app.get("/insights")
def insights(
    paper: str,
    user=Depends(get_current_user)
):

    result = generate_insights(
        paper
    )

    return {
        "paper": paper,
        "insights": result
    }

@app.get("/compare")
def compare(
    paper1: str,
    paper2: str,
    user=Depends(get_current_user)
):

    result = compare_papers(
        paper1,
        paper2
    )

    return {
        "paper1": paper1,
        "paper2": paper2,
        "comparison": result
    }

@app.get("/citations")
def citations(
    paper: str,
    user=Depends(get_current_user)
):

    result = extract_citations(
        paper
    )

    return {
        "paper": paper,
        "citations": result
    }

@app.get("/report")
def report(
    paper: str,
    user=Depends(get_current_user)
):

    result = generate_report(
        paper
    )

    return {

        "paper": paper,

        "report": result,

    }

from fastapi.responses import FileResponse

@app.get("/export-report")
def export_report_api(
    paper: str,
    user=Depends(get_current_user)
):

    print("=" * 60)
    print("EXPORT REPORT REQUEST")
    print("PAPER:", repr(paper))
    print("USER:", repr(user.get("email")))
    print("=" * 60)

    try:

        pdf_path = export_report(
            paper
        )

        print(
            "GENERATED PDF:",
            repr(pdf_path)
        )

        if not os.path.isfile(pdf_path):

            print(
                "PDF DOES NOT EXIST:",
                repr(pdf_path)
            )

            raise HTTPException(
                status_code=500,
                detail="PDF was not created"
            )

        return FileResponse(

            path=pdf_path,

            filename=(
                f"{paper}_report.pdf"
            ),

            media_type="application/pdf"

        )

    except Exception as e:

        print(
            "EXPORT REPORT ERROR:",
            repr(e)
        )

        raise HTTPException(

            status_code=500,

            detail=str(e)

        )

@app.get("/related-papers")
def related_papers(
    paper: str,
    user=Depends(get_current_user)
):

    result = recommend_related_papers(
        paper
    )

    return {
        "paper": paper,
        "recommendations": result
    }


@app.get("/review")

def review(

    paper: str,

    user=Depends(get_current_user)

):

    return review_paper(paper)

@app.get("/dashboard")
def dashboard(user=Depends(get_current_user)):

    return {

        "total_papers": papers_collection.count_documents(
            {"uploaded_by": user["email"]}
        ),

        "total_questions": chat_collection.count_documents(
            {"user_email": user["email"]}
        ),

        "total_users": users_collection.count_documents({})
    }

@app.get("/similarity")

def similarity(

    paper1: str,

    paper2: str,

    user=Depends(get_current_user)

):

    return compare_similarity(

        paper1,

        paper2

    )
@app.get("/classify")

def classify(

    paper: str,

    user=Depends(get_current_user)

):

    return classify_paper(paper)

@app.get("/quiz")

def quiz(

    paper: str,

    user=Depends(get_current_user)

):

    return {

        "quiz":

        generate_quiz(paper)

    }

@app.get("/knowledge-graph")

def graph(

    paper: str,

    user=Depends(get_current_user)

):

    return generate_graph(paper)

@app.get("/presentation")
def presentation(
    paper: str,
    user=Depends(get_current_user)
):

    ppt_file = generate_presentation(
        paper
    )

    return FileResponse(
        ppt_file,
        media_type=
        "application/vnd.openxmlformats-officedocument.presentationml.presentation",
        filename=f"{paper}.pptx"
    )


@app.get("/me")
def get_me(user=Depends(get_current_user)):
    db_user = users_collection.find_one(
        {"email": user["email"]},
        {
            "_id": 0,
            "password": 0
        }
    )

    if not db_user:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )

    return db_user

@app.get("/view-pdf/{paper_name:path}")
def view_pdf(
    paper_name: str,
    user=Depends(get_current_user)
):

    from urllib.parse import unquote

    # ==========================================
    # NORMALIZE REQUEST
    # ==========================================

    requested_name = unquote(
        paper_name
    ).strip()

    if requested_name.lower().endswith(".pdf"):
        requested_name = requested_name[:-4].strip()

    print("REQUESTED NAME:", repr(requested_name))
    print("USER:", repr(user["email"]))

    # ==========================================
    # FIND PAPER IN MONGODB
    # ==========================================

    papers = papers_collection.find({
        "uploaded_by": user["email"]
    })

    paper = None

    for item in papers:

        stored_name = item.get(
            "paper_name",
            ""
        )

        stored_name = unquote(
            stored_name
        ).strip()

        if stored_name.lower() == requested_name.lower():

            paper = item

            break

    if not paper:

        print(
            "PAPER NOT FOUND:",
            repr(requested_name)
        )

        raise HTTPException(
            status_code=404,
            detail="Paper not found in database"
        )

    print(
        "DATABASE PAPER:",
        repr(
            paper.get("paper_name")
        )
    )

    # ==========================================
    # FIND ACTUAL PDF FILE
    # ==========================================

    filename_from_db = paper.get(
        "filename"
    )

    matching_file = None

    # First try filename stored in MongoDB
    if filename_from_db:

        possible_filename = unquote(
            filename_from_db
        ).strip()

        possible_path = os.path.join(
            UPLOAD_DIR,
            possible_filename
        )

        if os.path.isfile(possible_path):

            matching_file = possible_filename

    # ==========================================
    # IF NOT FOUND, SEARCH UPLOADS DIRECTORY
    # ==========================================

    if matching_file is None:

        for filename in os.listdir(
            UPLOAD_DIR
        ):

            # Only PDFs
            if not filename.lower().endswith(
                ".pdf"
            ):
                continue

            # Decode filename
            decoded_filename = unquote(
                filename
            ).strip()

            # Remove .pdf
            decoded_name = os.path.splitext(
                decoded_filename
            )[0].strip()

            # Compare normalized names
            if decoded_name.lower() == \
               requested_name.lower():

                matching_file = filename

                break

    # ==========================================
    # FILE NOT FOUND
    # ==========================================

    if matching_file is None:

        print(
            "PDF FILE NOT FOUND FOR:",
            repr(requested_name)
        )

        print(
            "FILES IN UPLOADS:"
        )

        print(
            os.listdir(UPLOAD_DIR)
        )

        raise HTTPException(
            status_code=404,
            detail="PDF file not found on server"
        )

    # ==========================================
    # FINAL PATH
    # ==========================================

    pdf_path = os.path.join(
        UPLOAD_DIR,
        matching_file
    )

    print(
        "MATCHED FILE:",
        repr(matching_file)
    )

    print(
        "PDF PATH:",
        repr(pdf_path)
    )

    # ==========================================
    # RETURN PDF
    # ==========================================

    return FileResponse(
        path=pdf_path,
        media_type="application/pdf",
        filename=matching_file
    )

# ==========================
# Index Paper
# ==========================

@app.get("/index")
def index_pdf(
    user=Depends(get_current_user)
):

    global CURRENT_PDF
    global CURRENT_PAPER

    # Make sure a PDF has been uploaded
    if CURRENT_PDF is None or CURRENT_PAPER is None:

        raise HTTPException(
            status_code=404,
            detail="No PDF uploaded"
        )

    # Check if already indexed
    existing = papers_collection.find_one({

        "paper_name":
            CURRENT_PAPER,

        "uploaded_by":
            user["email"]

    })

    if existing:

        raise HTTPException(
            status_code=400,
            detail="Paper already indexed"
        )

    # Load PDF
    docs = load_pdf(
        get_current_pdf_path()
    )

    # Create chunks
    chunks = split_documents(
        docs
    )

    # Create vector store
    create_vector_store(
        chunks,
        CURRENT_PAPER
    )

    # Save paper information
    papers_collection.insert_one({

        "paper_name":
            CURRENT_PAPER,

        "filename":
            CURRENT_PDF,

        "uploaded_by":
            user["email"],

        "chunks":
            len(chunks),

        "vector_path":
            f"chroma_db/{CURRENT_PAPER}"

    })

    return {

        "message":
            "Vector DB Created",

        "paper":
            CURRENT_PAPER

    }