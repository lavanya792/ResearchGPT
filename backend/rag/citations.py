from rag.qa_chain import ask_question


def extract_citations(paper):

    authors = ask_question(
        "Who are the authors of this research paper?",
        paper
    )

    title = ask_question(
        "What is the title of this research paper?",
        paper
    )

    year = ask_question(
        "What is the publication year of this paper?",
        paper
    )

    doi = ask_question(
        "What is the DOI of this research paper?",
        paper
    )

    keywords = ask_question(
        "What are the keywords of this research paper?",
        paper
    )

    references = ask_question(
        "List the important references cited in this paper.",
        paper
    )

    return {
        "title": title,
        "authors": authors,
        "year": year,
        "doi": doi,
        "keywords": keywords,
        "references": references
    }