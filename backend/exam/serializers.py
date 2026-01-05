from rest_framework import serializers
from .models import Question, Result, UserProfile


class QuestionSerializer(serializers.ModelSerializer):
    class Meta:
        model = Question
        # Do not expose correct_answer / correct_answers to the frontend
        fields = [
            'id',
            'question',
            'option_a',
            'option_b',
            'option_c',
            'option_d',
            'is_multiple',
        ]


class ResultSerializer(serializers.ModelSerializer):
    class Meta:
        model = Result
        fields = ['id', 'score', 'total_questions', 'percentage', 'created_at']


class UserProfileSerializer(serializers.ModelSerializer):
    username = serializers.CharField(source='user.username', read_only=True)

    class Meta:
        model = UserProfile
        fields = [
            'username',
            'full_name',
            'email',
            'phone_number',
            'id_card_front',
            'id_card_back',
        ]
