from pptx import Presentation

from rag.insights import generate_insights
from rag.citations import extract_citations


def generate_presentation(paper):

    insights = generate_insights(paper)

    citations = extract_citations(paper)

    prs = Presentation()

    # Title Slide
    slide = prs.slides.add_slide(
        prs.slide_layouts[0]
    )

    slide.shapes.title.text = citations["title"]

    slide.placeholders[1].text = (
        citations["authors"]
    )

    # Objective
    slide = prs.slides.add_slide(
        prs.slide_layouts[1]
    )

    slide.shapes.title.text = "Objective"

    slide.placeholders[1].text = (
        insights["objective"]
    )

    # Dataset
    slide = prs.slides.add_slide(
        prs.slide_layouts[1]
    )

    slide.shapes.title.text = "Dataset"

    slide.placeholders[1].text = (
        insights["dataset"]
    )

    # Methodology
    slide = prs.slides.add_slide(
        prs.slide_layouts[1]
    )

    slide.shapes.title.text = "Methodology"

    slide.placeholders[1].text = (
        insights["methodology"]
    )

    # Results
    slide = prs.slides.add_slide(
        prs.slide_layouts[1]
    )

    slide.shapes.title.text = "Results"

    slide.placeholders[1].text = (
        insights["results"]
    )

    # Limitations
    slide = prs.slides.add_slide(
        prs.slide_layouts[1]
    )

    slide.shapes.title.text = "Limitations"

    slide.placeholders[1].text = (
        insights["limitations"]
    )

    # Future Work
    slide = prs.slides.add_slide(
        prs.slide_layouts[1]
    )

    slide.shapes.title.text = "Future Work"

    slide.placeholders[1].text = (
        insights["future_work"]
    )

    filename = (
        f"presentations/{paper}.pptx"
    )

    prs.save(filename)

    return filename