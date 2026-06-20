// Theme Toggle
const toggleBtn = document.getElementById("toggleTheme");
toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

// Chart Example (using Chart.js)
window.onload = function() {
  const ctx = document.getElementById('reportChart').getContext('2d');
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr'],
      datasets: [
        {
            label: 'Income',
          data: [20000, 18000, 22000, 25000],
          backgroundColor: '#00b300' // green
        },
        {
         label: 'Expenses',
         data: [12000, 8000, 15000, 10000],
         backgroundColor: '#bb2930'
        }
    ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        y: {
          beginAtZero: true
        }
      } // allows custom height
    }
  });
  
};
