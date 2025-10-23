import { AuthService } from 'app/auth.service';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-quiz',
  templateUrl: './quiz.component.html',
  styleUrls: ['./quiz.component.scss']
})
export class QuizComponent implements OnInit {
  quizQuestions: any[] = [];
  userResponses: { [questionId: number]: string } = {}; // Object to store responses
  quizId: string;
  timeLeft: number = 300; // Temps en secondes (5 minutes ici)
  interval: any;
  totalScore: any;

  constructor(
    private quizService: AuthService,
    private route: ActivatedRoute // Inject ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.quizId = this.route.snapshot.paramMap.get('id');
    
       // Get the quiz ID from route params
      this.loadQuizQuestions(this.quizId);
      this.startTimer();

    };
    startTimer() {
      this.interval = setInterval(() => {
        if(this.timeLeft > 0) {
          this.timeLeft--;
        } else {
          this.submitQuiz(); // Soumettre automatiquement le quiz quand le temps est écoulé
        }
      }, 1000);
    }
  
    ngOnDestroy() {
      if (this.interval) {
        clearInterval(this.interval);
      }
    }
  

  loadQuizQuestions(quizId: string): void {
    this.quizService.getQuizQuestions(quizId).subscribe(
      (data: any) => {
        this.quizQuestions = data.questions;
      },
      error => {
        console.error('Error loading quiz questions', error);
      }
    );
  }

  onOptionChange(questionId: number, selectedOption: string): void {
    this.userResponses[questionId] = selectedOption;
  }

  submitQuiz(): void {
    console.log('User responses:', this.userResponses, 'quiz_id:', this.quizId, 'data:', this.quizQuestions);
  
    // Format des réponses pour l'envoi
    const data = {
      id_quiz: this.quizId,
      responses: this.userResponses,
      questions: this.quizQuestions
    };
    console.log('données', data);
  
    this.quizService.submitResponses(data).subscribe(
      response => {
        console.log('Responses submitted successfully', response);
        this.totalScore = response.total_score;
      },
      error => {
        console.error('Error submitting responses', error);
      }
    );
  }
  
}