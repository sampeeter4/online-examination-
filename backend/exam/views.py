from django.contrib.auth.models import User
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import IsAuthenticated
from .models import Question, Result, Exam, UserProfile
from .serializers import QuestionSerializer, ResultSerializer, UserProfileSerializer

@api_view(['POST'])
def signup(request):
    username = request.data.get('username')
    password = request.data.get('password')
    full_name = request.data.get('full_name')
    email = request.data.get('email')
    phone_number = request.data.get('phone_number')
    id_card_front = request.FILES.get('id_card_front')
    id_card_back = request.FILES.get('id_card_back')

    # Validate required fields
    if not username or not password:
        return Response(
            {"error": "Username and password are required"},
            status=status.HTTP_400_BAD_REQUEST
        )

    if not full_name or not email or not phone_number:
        return Response(
            {"error": "Full name, email, and phone number are required"},
            status=status.HTTP_400_BAD_REQUEST
        )

    if User.objects.filter(username=username).exists():
        return Response(
            {"error": "Username already exists"},
            status=status.HTTP_400_BAD_REQUEST
        )

    if User.objects.filter(email=email).exists():
        return Response(
            {"error": "Email already exists"},
            status=status.HTTP_400_BAD_REQUEST
        )

    # Create user
    user = User.objects.create_user(
        username=username,
        password=password,
        email=email,
        first_name=full_name.split()[0] if full_name else '',
        last_name=' '.join(full_name.split()[1:]) if len(full_name.split()) > 1 else ''
    )

    # Create user profile
    UserProfile.objects.create(
        user=user,
        full_name=full_name,
        email=email,
        phone_number=phone_number,
        id_card_front=id_card_front,
        id_card_back=id_card_back
    )

    return Response(
        {"message": "Signup successful"},
        status=status.HTTP_201_CREATED
    )

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_exam_info(request):
    """Get exam duration and question count"""
    exam = Exam.objects.first()  # Get first exam, or create default
    if not exam:
        exam = Exam.objects.create(name="Default Exam", duration_minutes=60)
    
    total_questions = Question.objects.count()
    
    return Response({
        "duration_minutes": exam.duration_minutes,
        "duration_seconds": exam.duration_minutes * 60,
        "total_questions": total_questions
    })


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_profile(request):
    """
    Get the logged-in user's profile details.
    """
    user = request.user
    profile, _ = UserProfile.objects.get_or_create(
        user=user,
        defaults={
            "full_name": user.get_full_name() or user.username,
            "email": user.email or "",
            "phone_number": "",
        },
    )

    serializer = UserProfileSerializer(profile)
    return Response(serializer.data)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_questions(request):
    questions = Question.objects.all()
    serializer = QuestionSerializer(questions, many=True)
    return Response(serializer.data)

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def submit_exam(request):
    try:
        user = request.user
        answers = request.data.get("answers")  # {question_id: "A"} or [{question_id: 1, selected_option: "A"}]
        
        if not answers:
            return Response(
                {"error": "No answers provided"},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        # Handle both formats: object or array
        if isinstance(answers, list):
            answers_dict = {
                str(item.get('question_id')): item.get('selected_option')
                for item in answers
            }
        else:
            answers_dict = answers

        score = 0
        total = Question.objects.count()
        
        if total == 0:
            return Response(
                {"error": "No questions available"},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        exam = Exam.objects.first()
        if not exam:
            exam = Exam.objects.create(name="Default Exam", duration_minutes=60)

        for qid, user_ans in answers_dict.items():
            try:
                # Convert qid to int to match database ID type
                question = Question.objects.get(id=int(qid))

                # Normalise user answer(s) to a list of upper-case options
                if isinstance(user_ans, list):
                    given = {str(a).upper().strip() for a in user_ans}
                else:
                    given = {str(user_ans).upper().strip()}

                if question.is_multiple:
                    # Multiple-answer question: compare sets
                    correct = {str(c).upper().strip() for c in question.correct_answers}
                    if given == correct and correct:
                        score += 1
                else:
                    # Single-answer question
                    if question.correct_answer.upper().strip() in given:
                        score += 1
            except (Question.DoesNotExist, ValueError, TypeError) as e:
                # Log the error but continue processing other answers
                print(f"Error processing question {qid}: {e}")
                continue

        percentage = (score / total) * 100 if total > 0 else 0

        result = Result.objects.create(
            user=user,
            exam=exam,
            score=score,
            total_questions=total,
            percentage=percentage
        )

        return Response({
            "score": score,
            "total": total,
            "percentage": round(percentage, 2),
            "result_id": result.id
        })
    except Exception as e:
        return Response(
            {"error": f"Error processing submission: {str(e)}"},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_result(request, result_id):
    """Get result details after submission"""
    try:
        result = Result.objects.get(id=result_id, user=request.user)
        serializer = ResultSerializer(result)
        return Response(serializer.data)
    except Result.DoesNotExist:
        return Response(
            {"error": "Result not found"},
            status=status.HTTP_404_NOT_FOUND
        )

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_latest_result(request):
    """Get latest result for the current user"""
    result = Result.objects.filter(user=request.user).order_by('-created_at').first()
    if result:
        serializer = ResultSerializer(result)
        return Response(serializer.data)
    return Response(
        {"error": "No result found"},
        status=status.HTTP_404_NOT_FOUND
    )