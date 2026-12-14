import os

from reportlab.platypus import (
    SimpleDocTemplate,
    Paragraph,
    Spacer,
)

from reportlab.lib.styles import getSampleStyleSheet

from rag.insights import generate_insights
from rag.citations import extract_citations


def generate_report(paper):

    insights = generate_insights(paper)

    citations = extract_citations(paper)

    report = {

        "title":
            citations.get("title", ""),

        "authors":
            citations.get("authors", ""),

        "year":
            citations.get("year", ""),

        "doi":
            citations.get("doi", ""),

        "objective":
            insights.get("objective", ""),

        "dataset":
            insights.get("dataset", ""),

        "methodology":
            insights.get("methodology", ""),

        "results":
            insights.get("results", ""),

        "limitations":
            insights.get("limitations", ""),

        "future_work":
            insights.get("future_work", ""),

        "keywords":
            citations.get("keywords", ""),

        "references":
            citations.get("references", ""),

    }

    return report


def export_report(paper):

    os.makedirs(
        "reports",
        exist_ok=True,
    )

    report = generate_report(paper)

    filename = (
        f"reports/{paper}_report.pdf"
    )

    doc = SimpleDocTemplate(
        filename
    )

    styles = getSampleStyleSheet()

    elements = []

    elements.append(

        Paragraph(

            f"Research Report : {paper}",

            styles["Title"],

        )

    )

    elements.append(
        Spacer(1, 20)
    )

    section_names = {

        "title": "Title",

        "authors": "Authors",

        "year": "Publication Year",

        "doi": "DOI",

        "objective": "Research Objective",

        "dataset": "Dataset",

        "methodology": "Methodology",

        "results": "Results",

        "limitations": "Limitations",

        "future_work": "Future Work",

        "keywords": "Keywords",

        "references": "References",

    }

    for key, value in report.items():

        if not value:
            continue

        elements.append(

            Paragraph(

                section_names[key],

                styles["Heading2"],

            )

        )

        elements.append(

            Paragraph(

                str(value),

                styles["BodyText"],

            )

        )

        elements.append(

            Spacer(1, 12)

        )

    doc.build(elements)

    return filename