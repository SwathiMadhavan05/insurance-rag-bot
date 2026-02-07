from reportlab.lib.pagesizes import letter
from reportlab.pdfgen import canvas
import os

def make_pdf():
    path = "data/knowledge.pdf"  # ✅ FIXED PATH
    os.makedirs(os.path.dirname(path), exist_ok=True)
    c = canvas.Canvas(path, pagesize=letter)
    c.drawString(100, 750, "Insurance Knowledge Base")
    c.drawString(100, 730, "Q: How do I file a claim? A: Call 1-800-INSURE")
    c.drawString(100, 710, "Q: What is deductible? A: Amount you pay first")
    c.showPage()
    c.save()
    print("✅ PDF created!")

if __name__ == "__main__":
    make_pdf()
