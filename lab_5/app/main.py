import os
import mysql.connector
import random
import time

DB_HOST = os.getenv("DB_HOST", "localhost")
DB_NAME = os.getenv("DB_NAME", "mydatabase")
DB_USER = os.getenv("DB_USER", "myuser")
DB_PASS = os.getenv("DB_PASS", "password")

# Ждём MySQL
for i in range(10):
    try:
        conn = mysql.connector.connect(
            host=DB_HOST,
            user=DB_USER,
            password=DB_PASS,
            database=DB_NAME
        )
        print("Connected!")
        break
    except mysql.connector.Error as e:
        print(f"Waiting for MySQL... ({i+1}/10), error: {e}")
        time.sleep(3)
else:
    raise Exception("Cannot connect to MySQL after 10 tries")

try:
    cur = conn.cursor()

    cur.execute("""
    CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        first_name VARCHAR(50) NOT NULL,
        last_name VARCHAR(50) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    """)

    first_names = ["Bohdan", "Olena", "Ivan", "Kateryna"]
    last_names = ["Bakun", "Shevchenko", "Petrenko", "Kovalenko"]

    for _ in range(2):
        first_name = random.choice(first_names)
        last_name = random.choice(last_names)
        cur.execute(
            "INSERT INTO users (first_name, last_name) VALUES (%s, %s);",
            (first_name, last_name)
        )

    conn.commit()

    cur.execute("SELECT * FROM users;")
    rows = cur.fetchall()
    print("Current data in table:")
    for row in rows:
        print(row)

finally:
    if 'cur' in locals():
        cur.close()
    if 'conn' in locals() and conn.is_connected():
        conn.close()
