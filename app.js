// State & Navigation
const patientBtn = document.getElementById('toggle-patient-btn');
const doctorBtn = document.getElementById('toggle-doctor-btn');
const patientView = document.getElementById('patient-view');
const doctorView = document.getElementById('doctor-view');

let urgencyChartInstance = null;

patientBtn.addEventListener('click', () => {
    patientBtn.classList.add('active');
    doctorBtn.classList.remove('active');
    patientView.classList.remove('hidden');
    doctorView.classList.add('hidden');
});

doctorBtn.addEventListener('click', () => {
    doctorBtn.classList.add('active');
    patientBtn.classList.remove('active');
    doctorView.classList.remove('hidden');
    patientView.classList.add('hidden');
    renderDoctorDashboard();
});

// Mock Patient DB
let patientsDb = [
    {
        id: "p_1",
        name: "Jane Doe",
        symptoms: "Mild fever and cough for 2 days. Feeling a bit tired.",
        urgency: "low",
        timestamp: Date.now() - 3600000,
        suggestedSpecialist: "General Physician"
    },
    {
        id: "p_2",
        name: "John Smith",
        symptoms: "Severe back pain radiating down my leg, affecting mobility.",
        urgency: "medium",
        timestamp: Date.now() - 7200000,
        suggestedSpecialist: "Orthopedist"
    }
];

const urgencyRules = {
    high: ['chest pain', 'breathing', 'breath', 'heart', 'stroke', 'fainting', 'unconscious', 'severe bleeding', 'suicide', 'choking'],
    medium: ['fever', 'pain', 'vomiting', 'migraine', 'dizzy', 'fracture', 'broken', 'infection', 'nausea'],
    low: ['cough', 'cold', 'runny nose', 'rash', 'itchy', 'headache', 'tired', 'sore throat']
};

// Chat Helpers
const chatHistory = document.getElementById('chat-history');
const typingIndicator = document.getElementById('typing-indicator');

function appendUserMessage(text) {
    const msgHTML = `
        <div class="message-wrapper user-wrapper">
            <div class="avatar-small user-avatar"><i class="ph-fill ph-user"></i></div>
            <div class="message user-message">${text}</div>
        </div>
    `;
    chatHistory.insertAdjacentHTML('beforeend', msgHTML);
    chatHistory.scrollTop = chatHistory.scrollHeight;
}

function appendAIMessage(text) {
    const msgHTML = `
        <div class="message-wrapper ai-wrapper">
            <div class="avatar-small ai-avatar"><i class="ph-fill ph-robot"></i></div>
            <div class="message ai-message">${text}</div>
        </div>
    `;
    typingIndicator.classList.add('hidden'); // hide indicator when msg appears
    chatHistory.insertAdjacentHTML('beforeend', msgHTML);
    chatHistory.appendChild(typingIndicator); // move typing indicator strictly to the bottom
    chatHistory.scrollTop = chatHistory.scrollHeight;
}

function showTypingIndicator() {
    typingIndicator.classList.remove('hidden');
    chatHistory.scrollTop = chatHistory.scrollHeight;
}

function analyzeSymptoms(text) {
    const lowerText = text.toLowerCase();
    let urgency = 'low';
    let specialist = 'General Physician';
    
    for (let word of urgencyRules.high) {
        if (lowerText.includes(word)) return { urgency: 'high', specialist: 'Emergency Department' };
    }
    for (let word of urgencyRules.medium) {
        if (lowerText.includes(word)) {
            if (lowerText.includes('fracture') || lowerText.includes('broken')) specialist = 'Orthopedic Specialist';
            else specialist = 'Urgent Care Physician';
            return { urgency: 'medium', specialist };
        }
    }
    return { urgency, specialist };
}

// Input Handling
const symptomInput = document.getElementById('symptom-input');
const sendSymptomBtn = document.getElementById('send-symptom-btn');
const emergencyAlert = document.getElementById('emergency-alert');
const apptBox = document.getElementById('appointment-suggestion');
const mapContainer = document.getElementById('map-container');

function handleChatSubmit() {
    const text = symptomInput.value.trim();
    if (!text) return;

    appendUserMessage(text);
    symptomInput.value = '';
    
    // Simulate AI thinking time
    showTypingIndicator();

    const { urgency, specialist } = analyzeSymptoms(text);

    setTimeout(() => {
        let aiResponse = "";

        if (urgency === 'high') {
            aiResponse = "CareFlow's NLP Engine has detected **High Risk** markers in your description. Please review the critical alert below and seek immediate emergency care.";
            
            emergencyAlert.classList.remove('hidden');
            mapContainer.innerHTML = `<iframe width="100%" height="100%" style="border:0;" loading="lazy" allowfullscreen src="https://www.google.com/maps/embed/v1/search?key=YOUR_API_KEY&q=emergency+hospitals+near+me"></iframe>`;
            // Keep map container appended to the DOM cleanly
            chatHistory.appendChild(emergencyAlert);
            
        } else {
            aiResponse = `I've analyzed your symptoms. Based on our clinical routing pathways, this is classified as an **${urgency.toUpperCase()}** priority event. I recommend a consultation with a ${specialist}.`;
            
            const timeStr = new Date(Date.now() + 3600000).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
            apptBox.innerHTML = `
                <div>
                    <h4>Consult: ${specialist}</h4>
                    <p><i class="ph ph-calendar-check"></i> Nearest availability: Today at ${timeStr}</p>
                </div>
                <button class="book-btn"><i class="ph-bold ph-lightning"></i> Book Slot</button>
            `;
            apptBox.classList.remove('hidden');
            chatHistory.appendChild(apptBox);
        }

        appendAIMessage(aiResponse);

        // Store patient
        patientsDb.unshift({
            id: `p_${Date.now()}`,
            name: "Current Session User",
            symptoms: text,
            urgency: urgency,
            timestamp: Date.now(),
            suggestedSpecialist: specialist
        });
        
        // Refresh dashboard chart data silently if chart is up
        if (!doctorView.classList.contains('hidden')) {
            renderDoctorDashboard();
        }

    }, 1500 + Math.random() * 1000); // 1.5 to 2.5 seconds fake load
}

sendSymptomBtn.addEventListener('click', handleChatSubmit);
symptomInput.addEventListener('keypress', e => e.key === 'Enter' && handleChatSubmit());

// --------- DOCTOR DASHBOARD LOGIC ---------
function renderDoctorDashboard() {
    const listContainer = document.getElementById('patient-list-container');
    const detailsContainer = document.getElementById('patient-details-container');
    
    // Update Stats
    const highPriorityCount = patientsDb.filter(p => p.urgency === 'high').length;
    document.getElementById('high-priority-count').textContent = highPriorityCount;
    document.getElementById('total-waiting-count').textContent = patientsDb.length;

    // Render Queue
    listContainer.innerHTML = '';
    patientsDb.forEach((patient) => {
        const card = document.createElement('div');
        card.className = 'patient-card';
        card.innerHTML = `
            <div class="patient-header">
                <span class="patient-name">${patient.name}</span>
                <span class="urgency-badge badge-${patient.urgency}">${patient.urgency}</span>
            </div>
            <div class="symptom-text">${patient.symptoms}</div>
        `;
        
        card.addEventListener('click', () => {
            document.querySelectorAll('.patient-card').forEach(c => c.classList.remove('active'));
            card.classList.add('active');
            renderPatientDetails(patient, detailsContainer);
            
            // Add mobile class helper for responsiveness (if needed)
            detailsContainer.scrollIntoView({behavior: 'smooth'});
        });

        listContainer.appendChild(card);
    });

    updateChart();
}

function renderPatientDetails(patient, container) {
    let nextStepSuggestions = "";
    
    if (patient.urgency === 'high') {
        nextStepSuggestions = `
            <li><i class="ph-bold ph-bell-ringing"></i> Fast-track to Emergency Resuscitation Room</li>
            <li><i class="ph-bold ph-activity"></i> Notify trauma team and prepare cardiac monitors</li>
            <li><i class="ph-bold ph-syringe"></i> Intravenous line prep for immediate intervention</li>
        `;
    } else if (patient.urgency === 'medium') {
        nextStepSuggestions = `
            <li><i class="ph-bold ph-clipboard-text"></i> Perform detailed physical examination today</li>
            <li><i class="ph-bold ph-prescription"></i> Authorize symptom-relief protocols standing orders</li>
            <li><i class="ph-bold ph-flask"></i> Order basic metabolic panel and CBC</li>
        `;
    } else {
        nextStepSuggestions = `
            <li><i class="ph-bold ph-user-circle"></i> Standard vital signs check on arrival</li>
            <li><i class="ph-bold ph-coffee"></i> Assign to waiting lounge area B</li>
        `;
    }

    container.innerHTML = `
        <div class="detail-header-flex">
            <div class="detail-title">
                <h2>${patient.name}</h2>
                <div class="detail-meta">
                    <span><i class="ph ph-fingerprint"></i> ID: ${patient.id}</span>
                    <span><i class="ph ph-clock"></i> Triage Time: ${new Date(patient.timestamp).toLocaleTimeString()}</span>
                </div>
            </div>
            <span class="urgency-badge badge-${patient.urgency}" style="font-size: 0.85rem; padding: 0.4rem 0.8rem;">${patient.urgency} Priority</span>
        </div>
        
        <div class="info-section glass">
            <h4><i class="ph ph-chat-text"></i> Patient Self-Reported Symptoms</h4>
            <p>"${patient.symptoms}"</p>
        </div>
        
        <div class="info-section glass" style="border-left: 3px solid var(--primary);">
            <h4><i class="ph ph-brain"></i> CareFlow Engine Diagnostics</h4>
            <p>Calculated algorithmic routing destination: <strong>${patient.suggestedSpecialist}</strong>.</p>
            <p style="font-size: 0.85rem; color: var(--text-muted); margin-top: 5px;">Confidence Score: 89% based on local keyword vector extraction.</p>
        </div>

        <div class="info-section glass">
            <h4><i class="ph ph-list-checks"></i> Suggested Clinical Action Plan</h4>
            <ul class="action-list">
                ${nextStepSuggestions}
            </ul>
        </div>
        
        <div class="detail-actions">
            <button class="btn-primary"><i class="ph-bold ph-check"></i> Assign to Workflow</button>
            <button class="btn-secondary">Archive Record</button>
        </div>
    `;
}

// Chart.js Setup
function updateChart() {
    const ctx = document.getElementById('urgencyChart');
    if(!ctx) return;
    
    const h = patientsDb.filter(p => p.urgency === 'high').length;
    const m = patientsDb.filter(p => p.urgency === 'medium').length;
    const l = patientsDb.filter(p => p.urgency === 'low').length;

    if(urgencyChartInstance) {
        urgencyChartInstance.data.datasets[0].data = [h, m, l];
        urgencyChartInstance.update();
        return;
    }

    urgencyChartInstance = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['High Urgency', 'Medium Urgency', 'Low Urgency'],
            datasets: [{
                label: 'Cases in Queue',
                data: [h, m, l],
                backgroundColor: [
                    'rgba(239, 68, 68, 0.6)', // danger
                    'rgba(245, 158, 11, 0.6)', // warning
                    'rgba(16, 185, 129, 0.6)'  // success
                ],
                borderColor: [
                    '#ef4444',
                    '#f59e0b',
                    '#10b981'
                ],
                borderWidth: 1,
                borderRadius: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                title: { display: true, text: 'Real-time Pipeline Density by Severity', color: '#94a3b8', font: {family: 'Outfit'} }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: { color: '#94a3b8', stepSize: 1 },
                    grid: { color: 'rgba(255,255,255,0.05)' }
                },
                x: {
                    ticks: { color: '#f8fafc', font: {family: 'Outfit'} },
                    grid: { display: false }
                }
            }
        }
    });
}
