# CareFlow AI

## Problem Statement
In busy healthcare environments, patients often struggle to evaluate the urgency of their symptoms, leading to either unnecessary ER visits for minor issues or delayed care for critical conditions. At the same time, doctors are overwhelmed with unstructured patient data, making prioritization and triage difficult. 

## Chosen Healthcare Vertical
**Patient-Doctor Interaction & Triage Triage**
This product focuses on the initial point of contact between a patient and the healthcare system, intelligently routing patients and organizing data to minimize friction.

## How the System Works
1. **Patient Assistant**: A chatbot allows patients to explain their symptoms naturally. The system parses these inputs to evaluate the condition's urgency (Low, Medium, High).
2. **Emergency Detection**: If high-urgency keywords (e.g., chest pain, difficulty breathing) are detected, an emergency alert is triggered, advising immediate action, and nearby hospitals are dynamically shown via a map.
3. **Smart Appointments**: For low/medium urgency, it simulates doctor availability and suggests an appointment with the appropriate specialist.
4. **Doctor Dashboard**: The doctor view acts as a centralized command center. It automatically receives the triage case, categorizing it by priority and providing AI-suggested next steps based on the symptom profile.

## Architecture
- **Frontend**: Lightweight vanilla HTML, CSS, and JS (No massive frameworks) to ensure lightning-fast load times even on poor connections.
- **Routing**: Single-page application logic via JavaScript DOM manipulation.
- **State Management**: JS arrays/objects simulating a database (with Firebase scaffolding ready).
- **Backend / DB (Google Services)**: Configured to use Firebase Firestore for health records and Auth for role management.
- **NLP Logic**: A local JS rules-engine simulating Dialogflow intent detection for fast, offline-capable triage.

## Google Services Used
- **Firebase**: Designed for Firestore and Authentication (`firebase-config.js` is mapped).
- **Google Maps API**: Map embed feature prepared for the Emergency module to find nearby hospitals.

## Assumptions
- For testing purposes without API keys, the Google Maps iframe contains a placeholder `search` query.
- The symptom analysis utilizes a simplified keyword extraction logic, which would ideally be replaced by a live Dialogflow Agent or vertex AI endpoint in production.
- Firebase integration is mocked with placeholders. Users must insert their genuine `firebaseConfig`.

## Future Improvements
- **Real LLM Integration**: Connect the backend to a true NLP engine (like Google Dialogflow or Gemini) to understand highly nuanced symptom descriptions rather than fixed keywords.
- **Electronic Health Records (EHR) Sync**: Support integration with HL7/FHIR protocols to update existing patient hospital records.
- **Telemedicine Support**: A built-in WebRTC module to easily pivot to a video consult for medium urgency patients.
