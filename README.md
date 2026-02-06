## Brief Explaination

This project is a React-based CRUD (Create, Read, Update, Delete) web application developed to manage user information.
It demonstrates clean React architecture, proper state management, form validation, API integration, and a scalable design that supports future extensibility with minimal effort.

The application allows users to:
  Create new user records
  View a list of existing users
  Update user information
  Delete users from the system

A key focus of this implementation is maintainability and extensibility, ensuring that new fields can be added without major changes to UI or business logic.

## Technology used in:
   React + TypeScript + JSON Server + CSS + Git/Github

## Setup
npm install  
npm start  

Run Mock API:
npx json-server --watch db.json --port 3001

## Extensibility
To add new field:
Edit src/config/formConfig.ts and add new object.

UI + logic auto updates.

## To add new fields to the form:

   To add a new field to the form, we only need to update the form configuration file located at src/config/formConfig.ts. The application uses a configuration-driven approach, so all input fields, their labels, types, and validation rules are defined in one place. When a new field is added to this configuration, the form UI, validation logic, and data handling are automatically updated without changing any component code. This makes the application easy to extend and reduces the risk of breaking existing functionality when new requirements are introduced

## Any assumptions or design decisions
  
  The application assumes a simple REST-based backend that supports standard CRUD operations (GET, POST, PUT, DELETE) for user data. For local development and testing, JSON Server is used as a mock API.

  Styling is kept simple using plain CSS to avoid dependency on external UI libraries and to keep the project lightweight and easy to understand.