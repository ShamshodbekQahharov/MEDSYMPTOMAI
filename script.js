// Selected symptoms array
let selectedSymptoms = [];

// Disease database with symptoms
const diseaseDatabase = {
    'Gripp': {
        symptoms: ['Bosh og\'rig\'i', 'Isitma', 'Holsizlik', 'Yo\'tal'],
        description: 'Virusli infeksiya kasalligi, yuqori harorat va umumiy holsizlik bilan kechadi'
    },
    'Bronxit': {
        symptoms: ['Yo\'tal', 'Nafas qisilishi', 'Ko\'krak og\'rig\'i', 'Isitma'],
        description: 'Bronxlarning yallig\'lanishi, uzoq davom etuvchi yo\'tal bilan namoyon bo\'ladi'
    },
    'Pnevmoniya': {
        symptoms: ['Isitma', 'Yo\'tal', 'Nafas qisilishi', 'Ko\'krak og\'rig\'i', 'Holsizlik'],
        description: 'O\'pka to\'qimasining yallig\'lanishi, og\'ir kechuvchi infeksion kasallik'
    },
    'Migren': {
        symptoms: ['Bosh og\'rig\'i', 'Holsizlik'],
        description: 'Kuchli bosh og\'rig\'i xurujlari bilan kechuvchi nevrologik kasallik'
    },
    'Astma': {
        symptoms: ['Nafas qisilishi', 'Yo\'tal', 'Ko\'krak og\'rig\'i'],
        description: 'Nafas yo\'llarining surunkali yallig\'lanishi, nafas olish qiyinligi'
    },
    'Angina': {
        symptoms: ['Ko\'krak og\'rig\'i', 'Nafas qisilishi'],
        description: 'Yurak mushagiga qon yetishmasligi natijasida yuzaga keladigan og\'riq'
    }
};

// Add symptom to selected list
function addSymptom(symptom) {
    const button = event.target;
    
    if (selectedSymptoms.includes(symptom)) {
        // Remove symptom
        selectedSymptoms = selectedSymptoms.filter(s => s !== symptom);
        button.classList.remove('active');
    } else {
        // Add symptom
        selectedSymptoms.push(symptom);
        button.classList.add('active');
    }
    
    updateSelectedSymptoms();
}

// Update selected symptoms display
function updateSelectedSymptoms() {
    const container = document.getElementById('selected-symptoms');
    
    if (selectedSymptoms.length === 0) {
        container.innerHTML = '';
        return;
    }
    
    container.innerHTML = selectedSymptoms.map(symptom => `
        <div class="selected-symptom">
            <span>${symptom}</span>
            <button class="remove-symptom" onclick="removeSymptom('${symptom}')">×</button>
        </div>
    `).join('');
}

// Remove symptom
function removeSymptom(symptom) {
    selectedSymptoms = selectedSymptoms.filter(s => s !== symptom);
    
    // Update button state
    const buttons = document.querySelectorAll('.symptom-btn');
    buttons.forEach(button => {
        if (button.textContent === symptom) {
            button.classList.remove('active');
        }
    });
    
    updateSelectedSymptoms();
}

// Calculate match percentage
function calculateMatch(diseaseSymptoms, selectedSymptoms) {
    if (selectedSymptoms.length === 0) return 0;
    
    const matches = selectedSymptoms.filter(symptom => 
        diseaseSymptoms.includes(symptom)
    ).length;
    
    // Calculate percentage based on both selected symptoms and disease symptoms
    const selectedMatch = (matches / selectedSymptoms.length) * 100;
    const diseaseMatch = (matches / diseaseSymptoms.length) * 100;
    
    // Average of both percentages
    return Math.round((selectedMatch + diseaseMatch) / 2);
}

// Analyze symptoms
function analyzeSymptoms() {
    const resultsContainer = document.getElementById('results');
    
    if (selectedSymptoms.length === 0) {
        resultsContainer.innerHTML = '<p class="placeholder-text">Iltimos, kamida bitta simptom tanlang</p>';
        return;
    }
    
    // Calculate matches for all diseases
    const results = [];
    
    for (const [disease, data] of Object.entries(diseaseDatabase)) {
        const matchPercentage = calculateMatch(data.symptoms, selectedSymptoms);
        
        if (matchPercentage > 0) {
            results.push({
                disease,
                percentage: matchPercentage,
                description: data.description
            });
        }
    }
    
    // Sort by percentage (highest first)
    results.sort((a, b) => b.percentage - a.percentage);
    
    // Display results
    if (results.length === 0) {
        resultsContainer.innerHTML = '<p class="placeholder-text">Hech qanday mos kasallik topilmadi</p>';
        return;
    }
    
    resultsContainer.innerHTML = results.map(result => `
        <div class="result-card">
            <div class="result-header">
                <span class="result-disease">${result.disease}</span>
                <span class="result-probability">${result.percentage}%</span>
            </div>
            <p class="result-description">${result.description}</p>
        </div>
    `).join('');
}

// Smooth scroll for navigation links
document.addEventListener('DOMContentLoaded', function() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

// Add animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', function() {
    const animatedElements = document.querySelectorAll('.feature-card, .step, .tech-card, .audience-card');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(el);
    });
});
