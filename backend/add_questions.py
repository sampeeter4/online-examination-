"""
Script to add sample questions to the database.
Run with: python manage.py shell < add_questions.py
Or: python manage.py shell, then copy-paste this code
"""
import os
import django

# Setup Django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'backend.settings')
django.setup()

from exam.models import Question, Exam

# Get or create default exam
exam, created = Exam.objects.get_or_create(
    name="Default Exam",
    defaults={'duration_minutes': 60}
)

# Sample questions
questions_data = [
    {
        "question": "What is the capital of France?",
        "option_a": "London",
        "option_b": "Berlin",
        "option_c": "Paris",
        "option_d": "Madrid",
        "correct_answer": "C"
    },
    {
        "question": "Which programming language is known as the 'language of the web'?",
        "option_a": "Python",
        "option_b": "JavaScript",
        "option_c": "Java",
        "option_d": "C++",
        "correct_answer": "B"
    },
    {
        "question": "What does HTML stand for?",
        "option_a": "HyperText Markup Language",
        "option_b": "High-Level Text Markup Language",
        "option_c": "Hyperlink and Text Markup Language",
        "option_d": "Home Tool Markup Language",
        "correct_answer": "A"
    },
    {
        "question": "Which of the following is a NoSQL database?",
        "option_a": "MySQL",
        "option_b": "PostgreSQL",
        "option_c": "MongoDB",
        "option_d": "Oracle",
        "correct_answer": "C"
    },
    {
        "question": "What is the result of 2 + 2 * 3?",
        "option_a": "8",
        "option_b": "10",
        "option_c": "12",
        "option_d": "6",
        "correct_answer": "A"
    },
    {
        "question": "Which HTTP method is used to retrieve data from a server?",
        "option_a": "POST",
        "option_b": "PUT",
        "option_c": "GET",
        "option_d": "DELETE",
        "correct_answer": "C"
    },
    {
        "question": "What is the largest planet in our solar system?",
        "option_a": "Earth",
        "option_b": "Mars",
        "option_c": "Jupiter",
        "option_d": "Saturn",
        "correct_answer": "C"
    },
    {
        "question": "Which data structure follows LIFO (Last In First Out) principle?",
        "option_a": "Queue",
        "option_b": "Stack",
        "option_c": "Array",
        "option_d": "Linked List",
        "correct_answer": "B"
    },
    {
        "question": "What does CSS stand for?",
        "option_a": "Computer Style Sheets",
        "option_b": "Cascading Style Sheets",
        "option_c": "Creative Style Sheets",
        "option_d": "Colorful Style Sheets",
        "correct_answer": "B"
    },
    {
        "question": "Which of the following is a JavaScript framework?",
        "option_a": "Django",
        "option_b": "Flask",
        "option_c": "React",
        "option_d": "Express",
        "correct_answer": "C"
    }
]

# Add questions
added_count = 0
for q_data in questions_data:
    question, created = Question.objects.get_or_create(
        question=q_data["question"],
        defaults={
            "exam": exam,
            "option_a": q_data["option_a"],
            "option_b": q_data["option_b"],
            "option_c": q_data["option_c"],
            "option_d": q_data["option_d"],
            "correct_answer": q_data["correct_answer"]
        }
    )
    if created:
        added_count += 1
        print(f"Added: {q_data['question']}")
    else:
        print(f"Already exists: {q_data['question']}")

print(f"\nTotal questions in database: {Question.objects.count()}")
print(f"New questions added: {added_count}")

