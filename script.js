const ctx = document.getElementById('skillsChart');

new Chart(ctx, {
    type: 'radar',
    data: {
        labels: [
            'C',
            'DSA',
            'Video Editing',
            'Communication',
            'Problem Solving'
        ],
        datasets: [{
            label: 'Skill Level',
            data: [80,70,85,75,78],
            borderWidth: 2
        }]
    },
    options: {
        responsive: true
    }
});