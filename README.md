🧠 Quiz Portal Application
Java Swing Desktop Application with MySQL Integration

A desktop-based Quiz Portal Application developed using Java (Swing GUI) with MySQL database connectivity via JDBC.
The project is built and executed using Eclipse IDE and XAMPP (MySQL Server).

This application demonstrates core Java concepts, GUI programming, and database interaction.
It is designed strictly for learning and academic practice, not for production use.

📌 Project Overview

The Quiz Portal allows users to:

Register into the system
Log in using valid credentials
Read quiz rules before starting
Attempt a multiple-choice quiz
View the final score after submission

🚀 Features

User Registration and Login system
Graphical User Interface using Java Swing
MySQL database integration using JDBC
Quiz rules screen before starting
Multiple-choice questions
Automatic score calculation

🛠️ Technologies Used
Programming & Tools

Java – Core programming language
Java Swing – GUI development
MySQL – Database
JDBC – Database connectivity
Eclipse IDE – Development environment
XAMPP – MySQL server

🧑‍💻 Development Environment

IDE: Eclipse
Database Server: XAMPP (MySQL)
JDK Version: JDK 8 or higher
Operating System: Windows (Recommended)

📁 Project Structure

Quiz-Portal-main/
│
├── quiz/
│ ├── src/
│ │ └── quiz/
│ │ ├── Login.java
│ │ ├── loginpage.java
│ │ ├── RegistrationForm.java
│ │ ├── Rules.java
│ │ ├── Quiz.java
│ │ ├── create_db.java
│ │ └── create_table.java
│
│ └── bin/
│
└── README.md

🗄️ Database Configuration (Using XAMPP)
Step 1: Start MySQL Server

Open XAMPP Control Panel
Start MySQL

Step 2: Create Database and Tables

Run the following Java files once from Eclipse:

create_db.java – Creates the database
create_table.java – Creates required tables

Step 3: Database Credentials

Ensure MySQL credentials inside Java files match your XAMPP setup:

String url = "jdbc:mysql://localhost:3306/quiz";
String user = "root";
String password = "";


Default XAMPP configuration uses root with no password.

▶️ How to Run the Project in Eclipse

Clone the repository:

git clone https://github.com/your-username/Quiz-Portal.git


Open Eclipse
File → Import → Existing Projects into Workspace

Add MySQL Connector/J (JDBC Driver):

Right-click project → Build Path → Configure Build Path
Add mysql-connector-java.jar

Ensure XAMPP MySQL is running

Run the application by executing:

loginpage.java
or
Login.java

🧪 Application Flow

Register a new user
Log in with registered credentials
Read quiz rules
Start the quiz
Submit answers
View final score

⚠️ Known Limitations (Honest Section)

This project is intentionally simple and not production-ready.

Passwords are stored in plain text
Database credentials are hardcoded
No MVC architecture
No admin panel
Quiz questions are static
Desktop-only application

Do not use this project for real users or sensitive data.

🔧 Future Enhancements

Implement password hashing using BCrypt
Apply MVC architecture
Store quiz questions dynamically in the database
Add timer-based quizzes
Create an admin panel for managing questions
Convert to a web application using Spring Boot and React

📜 License

This project is licensed under the MIT License.
Free to use for learning and academic purposes.

👤 Author

Souj
Java Developer
