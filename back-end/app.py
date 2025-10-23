from aifc import Error
from flask import Flask, config, request, jsonify
from flask_mail import Mail, Message
from flask_mysqldb import MySQL
from flask_cors import CORS
import MySQLdb.cursors
import logging
import random
import uuid

app = Flask(__name__)
CORS(app, resources={r"/*": {"origins": "*"}})
@app.after_request
def after_request(response):
    response.headers.add('Access-Control-Allow-Origin', '*')
    response.headers.add('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS')
    response.headers.add('Access-Control-Allow-Headers', 'Content-Type')
    return response




# Flask-Mail configurations
app.config['MAIL_SERVER'] = 'smtp.gmail.com'
app.config['MAIL_PORT'] = 587
app.config['MAIL_USE_TLS'] = True
app.config['MAIL_USE_SSL'] = False
app.config['MAIL_USERNAME'] = 'sidiamaha43@gmail.com'
app.config['MAIL_PASSWORD'] = 'garp kzob aaww eteo'


mail = Mail(app)

# MySQL configurations
app.config['MYSQL_HOST'] = 'localhost'
app.config['MYSQL_USER'] = 'root'
app.config['MYSQL_PASSWORD'] = ''  # Update with your MySQL password
app.config['MYSQL_DB'] = 'quizprojet3'

mysql = MySQL(app)

# Configure logging
logging.basicConfig(level=logging.DEBUG)

@app.after_request
def after_request(response):
    response.headers['Cross-Origin-Opener-Policy'] = 'same-origin'
    response.headers['Cross-Origin-Embedder-Policy'] = 'require-corp'
    return response

@app.route('/add_user', methods=['POST'])
def add_user():
    try:
        data = request.get_json()
        name = data.get('name')
        email = data.get('email')
        picture = data.get('picture')
        theme = data.get('field')

        if not name or not email or not picture:
            return jsonify({'error': 'Missing data'}), 400

        cursor = mysql.connection.cursor(MySQLdb.cursors.DictCursor)
        cursor.execute('INSERT INTO demandes (name, email, picture, date_demande, theme) VALUES (%s, %s, %s, NOW(), %s)', (name, email, picture, theme))
        mysql.connection.commit()
        cursor.close()

        return jsonify({'message': 'User data saved successfully!'}), 200

    except Exception as e:
        logging.error(f"Error occurred: {e}")
        return jsonify({'error': 'Internal Server Error'}), 500

@app.route('/login', methods=['POST'])
def login():
    try:
        
        data = request.get_json()
        print(data)
        google_id = data.get('sub')
        name = data.get('name')
        email = data.get('email')
        picture = data.get('picture')

        if not google_id or not name or not email:
            logging.error(f"Missing data: google_id={google_id}, name={name}, email={email}")
            return jsonify({'error': 'Missing data'}), 400

        cursor = mysql.connection.cursor(MySQLdb.cursors.DictCursor)
        cursor.execute('SELECT * FROM utilisateurs WHERE google_id = %s', (google_id,))
        user = cursor.fetchone()

        if not user:
            cursor.execute('''
                INSERT INTO utilisateurs (google_id, name, email, picture, role) 
                VALUES (%s, %s, %s, %s, 'user')
            ''', (google_id, name, email, picture))
            mysql.connection.commit()
            cursor.execute('SELECT * FROM utilisateurs WHERE email = %s', (email,))
            user = cursor.fetchone()

        cursor.close()
        return jsonify({'user': user})

    except Exception as e:
        logging.error(f"Error: {str(e)}")
        return jsonify({'error': 'Internal Server Error'}), 500

@app.route('/get_demandes', methods=['GET'])
def get_demandes():
    try:
        confirmed = request.args.get('confirmed')
        query = 'SELECT * FROM demandes'
        params = ()

        if confirmed is not None:
            query += ' WHERE confirmed = %s'
            params = (confirmed,)

        cursor = mysql.connection.cursor(MySQLdb.cursors.DictCursor)
        cursor.execute(query, params)
        demandes = cursor.fetchall()
        cursor.close()

        return jsonify(demandes)  # Retourner les demandes au format JSON

    except Exception as e:
        logging.error(f"Error occurred: {e}")
        return jsonify({'error': 'Internal Server Error'}), 500

import uuid  # Importation du module pour générer des UUID

@app.route('/confirm_demande/<int:id>', methods=['POST'])
def confirm_demande(id):
    try:
        cursor = mysql.connection.cursor(MySQLdb.cursors.DictCursor)

        # Récupérer les informations de la demande
        cursor.execute('SELECT * FROM demandes WHERE id = %s', (id,))
        demande = cursor.fetchone()

        if not demande:
            return jsonify({'error': 'Demande not found'}), 404

        email = demande['email']
        theme = demande['theme']

        # Mettre à jour le statut de confirmation
        cursor.execute('UPDATE demandes SET confirmed = 1 WHERE id = %s', (id,))
        mysql.connection.commit()

        # Sélectionner des questions aléatoires pour le quiz
        cursor.execute('SELECT * FROM questions WHERE theme = %s ORDER BY RAND() LIMIT 10', (theme,))
        questions = cursor.fetchall()

        if not questions:
            return jsonify({'error': 'No questions available for this theme'}), 404

        # Générer un ID de quiz unique (auto-increment)
        cursor.execute('INSERT INTO quizes (email) VALUES (%s)', (email,))
        quiz_id = cursor.lastrowid  # Récupérer l'id_quiz auto-généré

        # Ajouter les questions au quiz
        for question in questions:
            cursor.execute('''
                INSERT INTO quizes (id_question, email, id_quiz, temp_created) 
                VALUES (%s, %s, %s, NOW())
            ''', (question['id_question'], email, quiz_id))

        mysql.connection.commit()

        # Créer un lien vers le quiz
        quiz_link = f"http://localhost:4200/#/quiz/{quiz_id}"

        # Envoyer le lien par email
        msg = Message('Your Quiz is Ready', sender='sidiamaha43@gmail.com', recipients=[email])
        msg.body = f"Your quiz has been generated. You can take it using the following link: {quiz_link}"
        mail.send(msg)

        return jsonify({'message': 'Demande confirmed and quiz generated', 'quiz_link': quiz_link}), 200

    except Exception as e:
        logging.error(f"Error confirming demande: {e}")
        return jsonify({'error': 'Internal Server Error'}), 500

        return jsonify({'message': 'Demande confirmed and quiz generated', 'quiz_link': quiz_link}), 200

    except Exception as e:
        logging.error(f"Error confirming demande: {e}")
        return jsonify({'error': 'Internal Server Error'}), 500




# @app.route('/get_quiz/<quiz_id>', methods=['GET'])
# def get_quiz(quiz_id):
#     try:
#         # Récupération des questions pour l'ID du quiz depuis la table 'quizzes'
#         cursor = mysql.connection.cursor(MySQLdb.cursors.DictCursor)
#         cursor.execute("SELECT questions FROM quizes WHERE quiz_id = %s", (quiz_id,))
#         result = cursor.fetchone()
#         cursor.close()
        
#         if result:
#             # 'questions' est déjà une liste d'objets JSON stockée sous forme de chaîne de caractères
#             return jsonify({'questions': eval(result['questions'])}), 200
#         else:
#             return jsonify({'error': 'Quiz not found'}), 404

#     except Exception as e:
#         logging.error(f"Error occurred: {e}")
#         return jsonify({'error': 'Internal Server Error'}), 500
@app.route('/get_quiz/<quiz_id>', methods=['GET'])
def get_quiz(quiz_id):
    try:
        cursor = mysql.connection.cursor(MySQLdb.cursors.DictCursor)
        
        # Sélectionner les questions associées au quiz_id
        cursor.execute('''
            SELECT q.id_question, q.question, q.reponse, q.correct
            FROM quizes AS z 
            INNER JOIN questions AS q ON z.id_question = q.id_question 
            WHERE z.id_quiz = %s
        ''', (quiz_id,))
        
        questions = cursor.fetchall()
        cursor.close()

        if not questions:
            return jsonify({'error': 'Quiz not found'}), 404

        return jsonify({'quiz_id': quiz_id, 'questions': questions}), 200

    except Exception as e:
        logging.error(f"Error occurred: {e}")
        return jsonify({'error': 'Internal Server Error'}), 500

@app.route('/submit_quiz', methods=['POST'])
def submit_quiz():
    data = request.get_json()
    print("Données reçues:", data)
    
    user_responses = data.get('userResponses', {})
    questions = user_responses.get('questions', [])
    id_quiz = user_responses.get('id_quiz', '').strip() if user_responses.get('id_quiz') else ''
    responses = {str(k).strip(): v.strip() for k, v in user_responses.get('responses', {}).items() if v}

    if not questions:
        return jsonify({'message': 'Le champ "questions" est requis'}), 400
    if not id_quiz:
        return jsonify({'message': 'L\'ID du quiz est requis'}), 400
    if not responses:
        return jsonify({'message': 'Aucune réponse fournie'}), 400

    try:
        cursor = mysql.connection.cursor(MySQLdb.cursors.DictCursor)
        data_to_insert = []
        total_score = 0
        
        for question in questions:
            id_question = question.get('id_question')
            correct_answer = question.get('correct')
            selected_answer = responses.get(str(id_question))  # Récupère la réponse sélectionnée par l'utilisateur
            if correct_answer:
                correct_answer = correct_answer.strip()
            score = 1 if selected_answer and selected_answer.strip() == correct_answer else 0
            total_score += score  # Calculer le score total
            data_to_insert.append((id_question, id_quiz, correct_answer, selected_answer, score))
        
        # Insertion des données dans la table 'scores'
        query = '''
            INSERT INTO scores (id_question, id_quiz, correct, reponse, score, date)
            VALUES (%s, %s, %s, %s, %s, NOW())
        '''
        cursor.executemany(query, data_to_insert)
        mysql.connection.commit()
        cursor.close()
        
        return jsonify({
            'message': 'Données enregistrées avec succès',
            'total_score': total_score
        }), 200

    except Exception as e:
        print(f"Erreur lors de l'enregistrement des données : {e}")
        return jsonify({'message': f'Erreur lors de l\'enregistrement des données: {e}'}), 500

    
@app.route('/historiques', methods=['GET'])
def get_historiques():
    cursor = mysql.connection.cursor(MySQLdb.cursors.DictCursor)
    
    query = """
    SELECT id_quiz, SUM(score) as total_score, MAX(date) as last_date
    FROM scores
    GROUP BY id_quiz
    """
    
    cursor.execute(query)
    result = cursor.fetchall()
    
    cursor.close()
    print("hist : ", result)
    
    return jsonify(result)

@app.route('/api/results', methods=['GET'])
def get_results():
    cursor = mysql.connection.cursor(MySQLdb.cursors.DictCursor)
    
    # Retrieve aggregated scores data
    query = """
    SELECT 
        q.email, 
        s.id_quiz, 
        SUM(s.score) as total_score, 
        MAX(s.date) as date
    FROM 
        scores s
    JOIN 
        quizes q ON q.id_quiz = s.id_quiz
    GROUP BY 
        q.email, s.id_quiz
    """
    cursor.execute(query)
    results = cursor.fetchall()
    
    # Print results for debugging
    print("Données brutes : ", results)
    
    cursor.close()
    
    # Convert to a list of dicts for JSON response
    final_results = [
        {
            'email': row['email'],
            'id_quiz': row['id_quiz'],
            'total_score': row['total_score']/10,
            'date': row['date']
        }
        for row in results
    ]
    
    return jsonify(final_results)



if __name__ == '__main__':
    app.run(debug=True)