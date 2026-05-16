// Initialize the Chart
const ctx = document.getElementById('marketChart').getContext('2d');
let marketChart = new Chart(ctx, {
    type: 'line',
    data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May'], 
        datasets: [{
            label: 'Micro-Market Value ($)',
            data: [0],
            borderColor: '#10b981', 
            backgroundColor: 'rgba(16, 185, 129, 0.2)',
            fill: true,
            tension: 0.4
        }]
    },
    options: {
        responsive: true,
        plugins: { legend: { display: false } },
        scales: {
            y: { grid: { color: '#334155' }, ticks: { color: '#94a3b8' } },
            x: { grid: { color: '#334155' }, ticks: { color: '#94a3b8' } }
        }
    }
});

// Logic to add a market
document.getElementById('addBtn').addEventListener('click', () => {
    const name = document.getElementById('marketName').value;
    const price = document.getElementById('marketPrice').value;
    const vibeText = document.getElementById('vibeCheck');

    if (name && price) {
        // Update Chart Data (Mocking a trend)
        const mockTrend = [price * 0.8, price * 0.9, price * 1.1, price * 1.0, price];
        marketChart.data.datasets[0].data = mockTrend;
        marketChart.data.datasets[0].label = name;
        marketChart.update();

        // Vibe Check Logic
        const goldPrice = 2340;
        if (price > goldPrice * 0.5) {
            vibeText.innerText = "High-Value Niche: Outpacing general assets!";
            vibeText.classList.add('text-emerald-400');
        } else {
            vibeText.innerText = "Entry-Level Niche: Stable growth predicted.";
            vibeText.classList.add('text-sky-400');
        }
        
      // 5. Update the Portfolio List visually
    const list = document.getElementById('portfolioList');
    
    // Remove the "No assets" message if it's the first item
    if (list.innerText.includes("No assets")) {
        list.innerHTML = '';
    }

    const listItem = document.createElement('li');
    listItem.className = "flex justify-between p-3 bg-slate-800 rounded border border-slate-700 mb-2";
    listItem.innerHTML = `
        <span class="font-medium">${nameInput}</span>
        <span class="text-emerald-400 font-mono">$${priceInput}</span>
    `;
    
    list.appendChild(listItem);

        alert(`Successfully tracking ${name}!`);
    } else {
        alert("Please enter both a name and a price!");
    }
});