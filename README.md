# W.Study – Student Productivity Hub
![W.Study Mockup](WstudyMockup.png)

## Overview

W.Study is a web-based Student Productivity Hub designed to help students organize their academic life more effectively. The application combines task management, note-taking, grammar checking, and time management tools into a single platform, reducing the need to switch between multiple applications.

The project was developed to improve student productivity by providing essential study tools in one easy-to-use environment.

## Problem Statement

Students often struggle to stay organized while managing assignments, study schedules, and personal notes. Many rely on multiple applications for task management, note-taking, and time tracking, which can lead to distractions and reduced productivity.

The lack of a centralized productivity system makes it difficult for students to efficiently manage their academic responsibilities and maintain focus during study sessions.

## Solution

W.Study solves this problem by providing a centralized productivity platform specifically designed for students.

The application integrates multiple productivity tools into one system, including:

* Task Management (To-Do List)
* Note Taking and Editing
* Grammar Checking
* Pomodoro Study Timer
* Local Data Storage

These features help students stay organized, improve focus, and manage their study activities more efficiently.

## Technologies Used

### HTML

Used to structure the content and layout of all application pages.

### CSS

Used to create a clean, responsive, and user-friendly interface across different devices and screen sizes.

### JavaScript

Used to implement application functionality, DOM manipulation, event handling, timers, data storage, and API communication.

### API Integration

#### LanguageTool API

The LanguageTool API is integrated into the Notes section to provide grammar and writing assistance.

Features include:

* Grammar checking
* Spelling correction suggestions
* Writing improvement recommendations

API Endpoint:

https://api.languagetool.org/v2/check

### Local Storage

Local Storage is used to persist user data, ensuring tasks and notes remain available even after refreshing or closing the browser.

## Key Features

### Dynamic Content

The application dynamically updates the interface using JavaScript without requiring page reloads.

Examples include:

* Creating tasks dynamically
* Updating task status
* Managing notes in real time
* Updating Pomodoro timer sessions
* Displaying grammar-checking results

### API Integration

LanguageTool API enhances the Notes feature by analyzing written content and providing grammar and spelling suggestions.

### Local Storage

The application stores:

* User tasks
* Task completion status
* User notes

This ensures data persistence between sessions.

### To-Do List Management

Users can:

* Add tasks
* Mark tasks as completed
* Delete tasks
* Organize daily activities

### Smart Notes System

Users can:

* Create notes
* Edit notes
* Save notes automatically
* Check grammar and spelling

### Pomodoro Timer

The Pomodoro Timer helps students:

* Maintain focus
* Manage study sessions
* Balance work and break periods
* Improve time management skills

## Instructions

### How to Run

1. Download or clone the project files.
2. Extract the ZIP file if necessary.
3. Open the project folder.
4. Launch `index.html` in a modern web browser.
5. Navigate through the available modules:

   * Home Dashboard
   * To-Do List
   * Notes
   * Pomodoro Timer
6. Ensure an internet connection is available when using the Grammar Checker feature because it relies on the LanguageTool API.

### Dependencies

The project uses the following external resources:

* LanguageTool API
* Quill Rich Text Editor

No installation is required. The project runs directly in modern web browsers.

## Future Improvements

Future versions of W.Study may include:

* User authentication system
* Cloud synchronization
* Task priorities and categories
* Calendar integration
* Progress analytics dashboard
* Dark mode support
* Study reminders and notifications
* AI-powered study assistance
* Data export and backup functionality

## Project Structure

* Home Page
* To-Do List Page
* Notes Page
* Pomodoro Timer Page

Each page is designed to support a different aspect of student productivity while maintaining a consistent user experience.

## Author
Project Name: W.Study
Project Category: Student Productivity Hub
Purpose: To help students manage tasks, notes, and study sessions efficiently through a single web application.