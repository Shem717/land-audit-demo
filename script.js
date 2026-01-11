document.addEventListener('DOMContentLoaded', () => {
    const analyzeBtn = document.getElementById('analyze-btn');
    const restartBtn = document.getElementById('restart-btn');
    const proceedBtn = document.getElementById('proceed-btn');
    const buyBtn = document.getElementById('buy-btn');
    
    const inputSection = document.getElementById('input-section');
    const loadingState = document.getElementById('loading-state');
    const resultsSection = document.getElementById('results-section');
    const scoutSection = document.getElementById('scout-section');

    const scoreMeter = document.getElementById('score-meter');
    const scoreDisplay = document.getElementById('score-display');
    const judgmentTag = document.getElementById('judgment-tag');
    
    const barAccess = document.getElementById('bar-access');
    const barZoning = document.getElementById('bar-zoning');
    const barInfra = document.getElementById('bar-infra');
    
    const valAccess = document.getElementById('val-access');
    const valZoning = document.getElementById('val-zoning');
    const valInfra = document.getElementById('val-infra');
    
    const executiveSummary = document.getElementById('executive-summary');
    const costEstimate = document.getElementById('cost-estimate');

    // Circular Gauge Helper
    const setGauge = (percent) => {
        const circumference = 2 * Math.PI * 45;
        const offset = circumference - (percent / 100) * circumference;
        scoreMeter.style.strokeDasharray = `${circumference} ${circumference}`;
        scoreMeter.style.strokeDashoffset = offset;
    };

    // Mock Data Function
    const generateMockData = (intent) => {
        // Randomly generate some realistic scores
        const access = Math.floor(Math.random() * 40) + 60; // 60-100
        const zoning = intent === 'investor' ? Math.floor(Math.random() * 30) + 70 : Math.floor(Math.random() * 50) + 40;
        const infra = Math.floor(Math.random() * 50) + 30;
        
        const weightedScore = Math.round((access * 0.35) + (zoning * 0.25) + (infra * 0.40));
        
        return { access, zoning, infra, weightedScore };
    };

    const runAnalysis = async () => {
        const url = document.getElementById('listing-url').value;
        const intent = document.getElementById('buyer-intent').value;
        
        if (!url || !url.includes('land.com')) {
            alert('Please enter a valid Land.com URL to deploy the audit.');
            return;
        }

        // 1. Transition to Loading
        inputSection.classList.add('hidden');
        loadingState.classList.remove('hidden');

        // Simulate step transitions
        for (let i = 1; i <= 4; i++) {
            const step = document.getElementById(`step-${i}`);
            step.classList.add('active');
            await new Promise(r => setTimeout(r, 800));
        }

        const data = generateMockData(intent);

        // 2. Populate Results
        valAccess.innerText = `${data.access}%`;
        valZoning.innerText = `${data.zoning}%`;
        valInfra.innerText = `${data.infra}%`;
        
        barAccess.style.width = `${data.access}%`;
        barZoning.style.width = `${data.zoning}%`;
        barInfra.style.width = `${data.infra}%`;

        scoreDisplay.innerText = `${data.weightedScore}%`;
        setGauge(data.weightedScore);

        if (data.weightedScore >= 75) {
            judgmentTag.innerText = 'PASS: HIGH CONFIDENCE';
            judgmentTag.style.color = 'var(--accent-green)';
            executiveSummary.innerHTML = `
                <p><strong>Verdict:</strong> Strategic Ground. The parcel exhibits superior utility alignment with your intent.</p>
                <p>Analysis of public records confirms legal egress via a recorded easement. Current zoning ordinances fully support your ${intent} project without variance requirements.</p>
            `;
            costEstimate.innerHTML = `
                <h4>Estimated Capex to "Ready"</h4>
                <p>Power Connection: $8,500 | Water Rig: $12,000 | Total Estimated: <strong>$20,500</strong></p>
            `;
            proceedBtn.classList.remove('hidden');
        } else {
            judgmentTag.innerText = 'CAUTION: RISKS DETECTED';
            judgmentTag.style.color = 'var(--accent-red)';
            executiveSummary.innerHTML = `
                <p><strong>Verdict:</strong> Hazardous Terrain. Significant regulatory or physical traps identified.</p>
                <p>Legal access is clouded due to unrecorded private trails. Infrastructure costs exceed median project buffers. High probability of permit denial for ${intent} use.</p>
            `;
            costEstimate.innerHTML = `
                <h4>Infrastructure Hazard</h4>
                <p>Estimated Connection Fee: <strong>$45,000+</strong> (Nearest grid point is >1,500ft)</p>
            `;
            proceedBtn.classList.add('hidden');
        }

        // 3. Show Results
        loadingState.classList.add('hidden');
        resultsSection.classList.remove('hidden');
    };

    analyzeBtn.addEventListener('click', runAnalysis);

    restartBtn.addEventListener('click', () => {
        resultsSection.classList.add('hidden');
        inputSection.classList.remove('hidden');
        document.getElementById('listing-url').value = '';
        // Reset steps
        for (let i = 1; i <= 4; i++) {
            document.getElementById(`step-${i}`).classList.remove('active');
        }
    });

    proceedBtn.addEventListener('click', () => {
        resultsSection.classList.add('hidden');
        scoutSection.classList.remove('hidden');
    });

    buyBtn.addEventListener('click', () => {
        alert('Transaction Security Layer Initialized... Redirecting to Secure Digital Close.');
    });
});
