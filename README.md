
# How to Run the Project

## 1. Clone or Download the Project

Open the project folder.


karo-pitch


---

# 2. Run the Frontend

Open terminal in the main project folder.

Install dependencies:


npm install


Start the frontend server:


npm run dev


Open in browser:


http://localhost:5173


---

# 3. Run the Backend

Open a new terminal and go to the backend folder:


cd backend


Install backend dependencies:


npm install


Start the server:


node server.js


You should see:


Server running on port 5000


---

# 4. Test the Application Form

1. Open the website  
2. Fill the **Apply to Pitch** form  
3. Click **Submit Application**

The backend will receive the data and display it in the terminal.

Example output:


New Application:
{
name: "Amit Yadav",
startup: "Karo Pitch",
email: "example@email.com
",
category: "D2C"
}


---

# Ports Used

Frontend:


http://localhost:5173


Backend:


http://localhost:5000