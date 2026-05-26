// Chart.js data
const modelData = {
    models: ['DNN_Baseline', 'CNN_Baseline', 'CNN_Adam_0001', 'CNN_SGD', 'CNN_AUG', 'MobileNetV2', 'ResNet50'],
    accuracy: [42.3, 68.5, 71.2, 69.8, 73.5, 92.1, 95.6],
    precision: [0.44, 0.71, 0.74, 0.72, 0.76, 0.93, 0.96],
    recall: [0.42, 0.69, 0.72, 0.70, 0.74, 0.92, 0.96],
    f1: [0.40, 0.67, 0.71, 0.69, 0.73, 0.92, 0.96]
};

let chart = null;

// Initialize chart
function initChart() {
    const ctx = document.getElementById('performanceChart');
    if (!ctx) return;
    
    chart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: modelData.models,
            datasets: [{
                label: 'Accuracy (%)',
                data: modelData.accuracy,
                backgroundColor: [
                    '#3498db', '#3498db', '#3498db', '#3498db', '#3498db',
                    '#2ecc71', '#e74c3c'
                ],
                borderColor: '#2c3e50',
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        callback: function(value) {
                            return value + '%';
                        }
                    }
                }
            },
            plugins: {
                legend: {
                    display: true,
                    position: 'top'
                },
                title: {
                    display: true,
                    text: 'Model Performance Comparison - Accuracy'
                }
            }
        }
    });
}

// Update chart based on selected metric
function updateChart(metric) {
    if (!chart) return;
    
    const metricNames = {
        'accuracy': 'Accuracy (%)',
        'precision': 'Precision',
        'recall': 'Recall',
        'f1': 'F1-Score'
    };
    
    const metricData = modelData[metric];
    const maxValue = metric === 'accuracy' ? 100 : 1;
    
    chart.data.datasets[0].label = metricNames[metric];
    chart.data.datasets[0].data = metricData;
    chart.options.scales.y.max = maxValue;
    
    if (metric === 'accuracy') {
        chart.options.scales.y.ticks.callback = function(value) {
            return value + '%';
        };
    } else {
        chart.options.scales.y.ticks.callback = function(value) {
            return value.toFixed(2);
        };
    }
    
    chart.options.plugins.title.text = `Model Performance Comparison - ${metricNames[metric]}`;
    chart.update();
}

// Event listeners for chart buttons
document.addEventListener('DOMContentLoaded', function() {
    // Initialize chart
    initChart();
    
    // Add click handlers to metric buttons
    const buttons = document.querySelectorAll('.results-controls .btn');
    buttons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            buttons.forEach(btn => btn.classList.remove('btn-active'));
            // Add active class to clicked button
            this.classList.add('btn-active');
            
            // Update chart
            const metric = this.getAttribute('data-chart');
            updateChart(metric);
        });
    });
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Add animation on scroll
    observeElements();
});

// Intersection Observer for scroll animations
function observeElements() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1
    });
    
    document.querySelectorAll('.card, .step, .model-card, .finding-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Scroll to top functionality
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
    }
});
