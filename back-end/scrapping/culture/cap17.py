import requests
from bs4 import BeautifulSoup
import mysql.connector
from mysql.connector import Error

# Liste des URLs à scraper
urlsCul = [
    'https://www.culturequizz.com/quiz/quiz-culture-generale-moyen-17/',
    'https://www.culturequizz.com/quiz/quiz-culture-generale-moyen-19/',
    'https://www.culturequizz.com/quiz/quiz-culture-generale-moyen-26/',
    'https://www.culturequizz.com/quiz/quiz-culture-generale-moyen-24/',
    'https://www.culturequizz.com/quiz/quiz-culture-generale-moyen-18/'
]

def create_connection():
    connection = None
    try:
        connection = mysql.connector.connect(
            host="localhost",
            user="root",
            password="",
            database="quizprojet"
        )
        if connection.is_connected():
            print("Connection to MySQL DB successful")
    except Error as e:
        print(f"The error '{e}' occurred")
    return connection

def insert_question(connection, question, reponses, correct, theme):
    cursor = connection.cursor()
    query = "INSERT INTO questions (question, reponse, correct, theme) VALUES (%s, %s, %s, %s)"
    values = (question, reponses, correct, theme)

    print(f"Executing query: {query}")
    print(f"With values: {values}")

    try:
        cursor.execute(query, values)
        connection.commit()
        print(f"Question '{question}' inserted successfully")
    except Error as e:
        print(f"The error '{e}' occurred")
    cursor.close()

def scrape_and_insert(url):
    response = requests.get(url)

    if response.status_code == 200:
        soup = BeautifulSoup(response.content, 'html.parser')
        
        # Extraire les questions
        questions = soup.find_all('h2', class_='culturequizz__slide__question')

        if not questions:
            print("Aucune question trouvée. Vérifiez le sélecteur HTML.")

        connection = create_connection()

        if connection:
            for index, question in enumerate(questions, start=1):
                question_text = question.text.strip()
                print(f"Question {index}: {question_text}")
                
                # Extraire les réponses associées à la question
                ul_element = question.find_next('ul')
                if not ul_element:
                    print(f"Pas de liste trouvée pour la question {index}.")
                    continue
                
                reponses = ul_element.find_all('li')
                reponse_texts = []
                correct_answer = None
                theme = "culture"

                for i, reponse in enumerate(reponses, start=1):
                    reponse_label = reponse.find('label')
                    if reponse_label:
                        reponse_text = reponse_label.text.strip()
                        classes = reponse_label.get('class', [])
                        print(f"Classes pour la réponse {i}: {classes}")
                        
                        # Adapté pour les classes spécifiques
                        if 'response-4' in classes:  # Changez cette classe selon la réponse correcte
                            correct_answer = reponse_text
                            print(f"Réponse correcte détectée: {reponse_text}")
                        reponse_texts.append(reponse_text)
                        print(f"  Réponse {i}: {reponse_text}")

                # Convertir les réponses en une seule chaîne pour l'insertion
                reponses_combined = ',/ '.join(reponse_texts)
                
                # Insérer les données dans la base de données
                insert_question(connection, question_text, reponses_combined, correct_answer, theme)

            connection.close()
    else:
        print(f"Échec de la requête. Code de statut: {response.status_code}")

# Boucle sur chaque URL dans la liste
for url in urlsCul:
    scrape_and_insert(url)
