"""
Script to add 10 sample multiple-answer-style questions to the database.
(Currently stored as normal questions with one correct option, but
designed so that more than one option looks plausible.)

Run with:
    python manage.py shell < add_multiple_questions.py
"""
import os
import django

# Setup Django
os.environ.setdefault("DJANGO_SETTINGS_MODULE", "backend.settings")
django.setup()

from exam.models import Question, Exam

# Get or create a separate exam section for these questions
exam, created = Exam.objects.get_or_create(
    name="Multiple Answer Section",
    defaults={"duration_minutes": 30},
)

questions_data = [
    {
        "question": "Which of the following are programming languages?",
        "option_a": "Python",
        "option_b": "HTML",
        "option_c": "Java",
        "option_d": "CSS",
        "correct_answer": "A",  # in UI you could allow multiple, but DB has one
    },
    {
        "question": "Which of the following are relational database systems?",
        "option_a": "MySQL",
        "option_b": "MongoDB",
        "option_c": "PostgreSQL",
        "option_d": "SQLite",
        "correct_answer": "A",
    },
    {
        "question": "Which of the following are frontend frameworks or libraries?",
        "option_a": "React",
        "option_b": "Django",
        "option_c": "Angular",
        "option_d": "Laravel",
        "correct_answer": "A",
    },
    {
        "question": "Which protocols are used on the application layer of the OSI model?",
        "option_a": "HTTP",
        "option_b": "TCP",
        "option_c": "FTP",
        "option_d": "UDP",
        "correct_answer": "A",
    },
    {
        "question": "Which of the following are NoSQL databases?",
        "option_a": "MongoDB",
        "option_b": "Cassandra",
        "option_c": "Oracle",
        "option_d": "Redis",
        "correct_answer": "A",
    },
    {
        "question": "Which of the following file formats are commonly used for images?",
        "option_a": "PNG",
        "option_b": "JPG",
        "option_c": "GIF",
        "option_d": "MP4",
        "correct_answer": "A",
    },
    {
        "question": "Which of these are operating systems?",
        "option_a": "Windows",
        "option_b": "Linux",
        "option_c": "Android",
        "option_d": "Chrome",
        "correct_answer": "A",
    },
    {
        "question": "Which of the following are valid HTTP methods?",
        "option_a": "GET",
        "option_b": "POST",
        "option_c": "FETCH",
        "option_d": "PUT",
        "correct_answer": "A",
    },
    {
        "question": "Which of the following are cloud platforms?",
        "option_a": "AWS",
        "option_b": "Azure",
        "option_c": "Google Cloud",
        "option_d": "Git",
        "correct_answer": "A",
    },
    {
        "question": "Which of the following are JavaScript runtime or environments?",
        "option_a": "Node.js",
        "option_b": "Browser",
        "option_c": "JVM",
        "option_d": "Docker",
        "correct_answer": "A",
    },
]

added_count = 0
for q_data in questions_data:
    question, created = Question.objects.get_or_create(
        exam=exam,
        question=q_data["question"],
        defaults={
            "option_a": q_data["option_a"],
            "option_b": q_data["option_b"],
            "option_c": q_data["option_c"],
            "option_d": q_data["option_d"],
            "correct_answer": q_data["correct_answer"],
        },
    )
    if created:
        added_count += 1
        print(f"Added (Multiple section): {q_data['question']}")
    else:
        print(f"Already exists (Multiple section): {q_data['question']}")

print(f"\nTotal questions in 'Multiple Answer Section': {Question.objects.filter(exam=exam).count()}")
print(f"New questions added: {added_count}")


