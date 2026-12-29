"""Build the one-page CV with Python and ReportLab. Run from the repository root."""
from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfgen.canvas import Canvas
from reportlab.platypus import Paragraph

name = "Abu Hena Mostofa Kamal Joy"
github = "https://github.com/mostofa89"
accent, ink, body = "#006858", "#122635", "#263D4B"
width, height = A4
left, right = 38, width - 38
y = height - 50
canvas = Canvas("public/Abu_Hena_Mostofa_Kamal_Joy_CV.pdf", pagesize=A4)
canvas.setTitle(name + " | Machine Learning Engineer")
canvas.setAuthor(name)
canvas.setSubject("Applied machine learning, model evaluation and deployment")


def text(x, label, size, color=ink, bold=False, url=None):
    font = "Helvetica-Bold" if bold else "Helvetica"
    canvas.setFont(font, size)
    canvas.setFillColor(HexColor(color))
    canvas.drawString(x, y, label)
    end = x + canvas.stringWidth(label, font, size)
    assert end <= right + 0.01, label
    if url:
        canvas.linkURL(url, (x, y-3, end, y+size), relative=0, thickness=0)
    return end


def line(parts, size=10):
    global y
    x = left
    for i, (label, url) in enumerate(parts):
        if i:
            x = text(x, "    |    ", size, "#84959D")
        x = text(x, label, size, accent if url else body, bool(url), url)
    y -= 14


def section(label):
    global y
    y -= 14
    end = text(left, label.upper(), 10.5, accent, True)
    canvas.setStrokeColor(HexColor("#ADCBC5"))
    canvas.setLineWidth(0.7)
    canvas.line(end+10, y+3.5, right, y+3.5)
    y -= 17


def paragraph(content, bullet=False):
    global y
    style = ParagraphStyle("text", fontName="Helvetica", fontSize=11,
                           leading=14.7, textColor=HexColor(body))
    p = Paragraph(content, style)
    x = left
    if bullet:
        text(left+1, "•", 10, accent)
        x += 12
    _, h = p.wrap(right-x, 800)
    p.drawOn(canvas, x, y-h+style.leading-2.9)
    y -= h+2


def project(title, repo, *points):
    global y
    text(left, title, 11.6, ink, True)
    if repo:
        url = repo if repo.startswith("https") else github+"/"+repo
        text(right-canvas.stringWidth("GitHub", "Helvetica-Bold", 9.5), "GitHub", 9.5, accent, True, url)
    y -= 16
    for point in points:
        paragraph(point, True)
    y -= 7


text(left, name, 26, ink, True)
y -= 20
text(left, "Machine Learning Engineer", 13, accent, True)
y -= 18
line([("Dhaka, Bangladesh",None),("+880 1886 933904","tel:+8801886933904"),
      ("mostofakamaljoy89@gmail.com","mailto:mostofakamaljoy89@gmail.com")])
line([("github.com/mostofa89",github),("LinkedIn","https://www.linkedin.com/in/mostofa-kamal-joy-636b89260/"),
      ("mostofa89.github.io/Portfolio","https://mostofa89.github.io/Portfolio/")])

section("Education and research")
end = text(left, "BRAC University", 11.5, ink, True)
text(end, "   BSc in Computer Science and Engineering", 10.5, body)
text(right-92, "Jan 2023 – Present", 10, body)
y -= 16
paragraph("<b>Thesis in progress</b> &nbsp; Investigating how artificial immune systems and reinforcement learning can help intrusion detectors adapt to changing traffic patterns in IoT and fog networks.")

section("Selected projects")
project("Freight Rate Prediction", "freight-rate-prediction",
        "Blended two CatBoost models to price freight by route, cargo and market conditions. Recorded <b>4.95% mean absolute percentage error</b> on the September–October 2025 data used for tuning.",
        "Converted both models for a six-route browser demo. Verified that the JavaScript and Python implementations produced matching predictions in <b>654 test cases</b>.")
project("Online Payment Fraud Detection", "Online_Payments_Fraud_Detection",
        "Analyzed <b>6.36 million payments</b> with a 0.13% fraud rate. Used balance discrepancies to train a three-stage classifier combining logistic regression, a random forest and a neural network.",
        "Caught <b>1,338 of 1,639</b> fraudulent payments with 50 false alarms on the test set. Adding the neural network raised recall from 78.58% to 81.64% and F1 from 0.872 to <b>0.884</b>.")
project("DeadlineX  |  Academic Workload Planner", "LMS_Workload_Deadline_Planner",
        "Built a Next.js and TypeScript calendar that combines coursework across classes and highlights weeks when assignments exceed a student’s available study hours.",
        "Restricted FastAPI queries by role and course section. Added pytest coverage for API permissions with PostgreSQL and Playwright tests for role-specific workflows in Chrome.")
project("Traffic Accident Severity Classification", "TrafficCongestionRiskZones",
        "Combined weather and road data with TF-IDF features from <b>771,585 accident reports</b>. A PyTorch residual network scored <b>0.823 macro F1</b> across four severity levels on a stratified random test split.",
        "Identified a gap in recall between level 2 (98.2%) and level 4 (57.5%) crashes. Documented why post-crash features limit the model to retrospective analysis.")
project("Samsung Phone Assistant", "Chat_Assistance_Samsung",
        "Built a FastAPI service that retrieves phone specifications with FAISS and generates answers with FLAN-T5. Used SQLAlchemy to store and query product records for side-by-side comparisons.")
line([("Other projects",None),("T20 Score Prediction","https://github.com/GSAsif/t20_cricket_match_score_prediction"),
      ("Django Blog",github+"/Blog_"),("Task Manager",github+"/TaskManager")])

section("Technical skills")
paragraph("<b>Languages</b> &nbsp; Python, TypeScript, JavaScript, SQL, Java")
paragraph("<b>Machine learning</b> &nbsp; PyTorch, scikit-learn, CatBoost, XGBoost, Hugging Face Transformers, FAISS")
paragraph("<b>Data analysis</b> &nbsp; pandas, NumPy, Matplotlib, Seaborn, Jupyter, feature engineering, cross-validation")
paragraph("<b>Web and databases</b> &nbsp; React, Next.js, Django REST Framework, FastAPI, PostgreSQL, MySQL, Redis")
paragraph("<b>Testing and deployment</b> &nbsp; pytest, Playwright, GitHub Actions, Docker Compose, Linux, AWS S3")
section("Certification and languages")
line([("HackerRank Python (Basic)","https://www.hackerrank.com/certificates/33b00f551196"),
      ("Bangla (native)",None),("English (professional)",None)])
print("Bottom margin:",y+11)
assert y > 17
canvas.save()
