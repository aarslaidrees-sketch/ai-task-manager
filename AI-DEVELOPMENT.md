# AI-Assisted Development

## Overview

This project was developed with AI used as a development assistant. AI was used to help plan features, implement React functionality, improve styling, debug issues, and review the application during development.

All generated suggestions were reviewed, tested, and adjusted before being included in the final project.

## Prompts Used

### 1. Project Setup

> Help me build a simple React task manager application for a frontend AI engineering assignment. Keep the application simple, clean, responsive, and suitable for a beginner-level React project.

### 2. Task Management Features

> Help implement task management functionality in React including adding, editing, completing, and deleting tasks. Use React state and keep the implementation simple and understandable.

### 3. Local Storage

> Add localStorage persistence to the React task manager so tasks remain available after refreshing the browser. Explain the implementation clearly.

### 4. Filtering

> Add All, Active, and Completed filters to the task manager. Make sure filtering works correctly with the existing task state.

### 5. Search

> Add a search field to the React task manager so users can search tasks by title. Make search work together with the existing task filters.

### 6. Responsive Design

> Improve the task manager CSS so the application works well on both desktop and mobile screen sizes.

### 7. Accessibility

> Suggest simple accessibility improvements for the task manager, including keyboard focus states and appropriate button types.

### 8. Testing and Build

> Help me check the React application for common issues and verify that it can successfully build for production.

## How AI Assisted

AI assisted throughout the implementation by providing suggestions for:

- React component and state structure
- Task CRUD functionality
- localStorage implementation
- Filtering and search logic
- CSS styling and responsive layouts
- Accessibility improvements
- Debugging and testing guidance
- Project documentation

AI was used as an assistant rather than blindly copying generated code. The implementation was manually reviewed and tested in the browser.

## Manual Improvements and Corrections

Several changes were reviewed and applied manually after evaluating the generated implementation.

### Button Behavior

Explicit `type="button"` attributes were added to task action buttons to prevent unintended form submission behavior.

### Accessibility

Keyboard focus styles were added using `:focus-visible` so interactive elements are easier to identify when navigating with a keyboard.

### Responsive Layout

The mobile layout was manually adjusted so task actions stack vertically on smaller screens and remain usable without overflowing.

### Search and Filtering

Search and filtering were tested together to ensure that both conditions are applied correctly rather than operating independently.

### Persistence Testing

The application was manually tested by refreshing the browser to verify that tasks persisted through localStorage.

### Production Build

The project was verified using:

    npm run build

The production build completed successfully.

## Reflection

AI significantly reduced the time required for implementation by providing development suggestions and troubleshooting guidance. Manual testing and review were still necessary to ensure that the final application behaved correctly and met the assignment requirements.