// ===== APPLICATION LOGIC =====

// Tab switching
function switchTab(tabName) {
    // Hide all tabs
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Show selected tab
    const selectedTab = document.getElementById(tabName);
    if (selectedTab) {
        selectedTab.classList.add('active');
    }
}

// Navigation click handlers
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Update active state
            document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            
            // Switch tab
            const tabName = link.getAttribute('data-tab');
            switchTab(tabName);
        });
    });
});

// ===== POLL MANAGEMENT =====

// Add poll option
function addOption() {
    const container = document.getElementById('optionsContainer');
    const optionCount = container.querySelectorAll('.option-input-group').length + 1;
    
    const optionGroup = document.createElement('div');
    optionGroup.className = 'option-input-group';
    optionGroup.innerHTML = `
        <input type="text" class="poll-option" placeholder="Option ${optionCount}" maxlength="100">
        <button type="button" class="btn-remove" onclick="removeOption(this)">Remove</button>
    `;
    
    container.appendChild(optionGroup);
}

// Remove poll option
function removeOption(button) {
    const container = document.getElementById('optionsContainer');
    if (container.querySelectorAll('.option-input-group').length > 2) {
        button.parentElement.remove();
    } else {
        alert('A poll must have at least 2 options');
    }
}

// Create poll form submission
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('createPollForm');
    if (form) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            if (!userAccount) {
                alert('Please connect your wallet first');
                return;
            }
            
            const title = document.getElementById('pollTitle').value;
            const description = document.getElementById('pollDescription').value;
            const startTime = Math.floor(new Date(document.getElementById('startTime').value).getTime() / 1000);
            const endTime = Math.floor(new Date(document.getElementById('endTime').value).getTime() / 1000);
            const isPublic = document.getElementById('isPublic').checked;
            const requiresNFT = document.getElementById('requiresNFT').checked;
            
            const options = Array.from(document.querySelectorAll('.poll-option'))
                .map(input => input.value)
                .filter(val => val.trim() !== '');
            
            if (options.length < 2) {
                alert('Please add at least 2 options');
                return;
            }
            
            try {
                console.log('Creating poll:', { title, description, startTime, endTime, isPublic, options });
                // Contract interaction would go here
                alert('Poll created successfully!');
                form.reset();
                loadDashboardData();
            } catch (error) {
                console.error('Failed to create poll:', error);
                alert('Failed to create poll');
            }
        });
    }
});

// ===== VOTING =====

// Open vote modal
function openVoteModal(pollId, pollTitle, pollDescription, options) {
    const modal = document.getElementById('voteModal');
    document.getElementById('modalPollTitle').textContent = pollTitle;
    document.getElementById('modalPollDescription').textContent = pollDescription;
    
    const optionsRadio = document.getElementById('optionsRadio');
    optionsRadio.innerHTML = options.map((option, index) => `
        <label class="option-label">
            <input type="radio" name="pollOption" value="${index}" required>
            <span>${option.description}</span>
        </label>
    `).join('');
    
    modal.classList.remove('hidden');
    
    // Store poll ID for submission
    document.getElementById('voteForm').dataset.pollId = pollId;
}

// Close vote modal
function closeVoteModal() {
    document.getElementById('voteModal').classList.add('hidden');
}

// Vote form submission
document.addEventListener('DOMContentLoaded', () => {
    const voteForm = document.getElementById('voteForm');
    if (voteForm) {
        voteForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            if (!userAccount) {
                alert('Please connect your wallet first');
                return;
            }
            
            const pollId = voteForm.dataset.pollId;
            const optionId = document.querySelector('input[name="pollOption"]:checked').value;
            
            try {
                console.log('Casting vote:', { pollId, optionId });
                // Contract interaction would go here
                alert('Vote cast successfully!');
                closeVoteModal();
                loadActivePolls();
            } catch (error) {
                console.error('Failed to cast vote:', error);
                alert('Failed to cast vote');
            }
        });
    }
});

// ===== DATA LOADING =====

// Load dashboard data
async function loadDashboardData() {
    try {
        // Simulate API calls
        document.getElementById('totalPolls').textContent = '12';
        document.getElementById('activePolls').textContent = '5';
        document.getElementById('totalVotes').textContent = '1,234';
        document.getElementById('totalVoters').textContent = '456';
        
        loadVotingHistory();
    } catch (error) {
        console.error('Failed to load dashboard data:', error);
    }
}

// Load voting history
async function loadVotingHistory() {
    try {
        const historyBody = document.getElementById('votingHistoryBody');
        const mockHistory = [
            { title: 'Climate Action Poll', vote: 'Yes', time: '2024-01-15 10:30', status: 'Active' },
            { title: 'Budget Allocation', vote: 'Option A', time: '2024-01-14 14:20', status: 'Closed' },
            { title: 'New Feature Voting', vote: 'Feature 2', time: '2024-01-13 09:15', status: 'Closed' }
        ];
        
        historyBody.innerHTML = mockHistory.map(item => `
            <tr>
                <td>${item.title}</td>
                <td>${item.vote}</td>
                <td>${item.time}</td>
                <td><span class="badge ${item.status === 'Active' ? 'badge-active' : 'badge-closed'}">${item.status}</span></td>
            </tr>
        `).join('');
    } catch (error) {
        console.error('Failed to load voting history:', error);
    }
}

// Load active polls
async function loadActivePolls() {
    try {
        const container = document.getElementById('pollsContainer');
        const mockPolls = [
            {
                id: 1,
                title: 'Climate Action Initiative',
                description: 'Should we invest in renewable energy?',
                startTime: Date.now(),
                endTime: Date.now() + 7 * 24 * 60 * 60 * 1000,
                totalVotes: 234,
                options: [
                    { description: 'Yes', voteCount: 150 },
                    { description: 'No', voteCount: 84 }
                ]
            },
            {
                id: 2,
                title: 'Community Development Project',
                description: 'Which project should we prioritize?',
                startTime: Date.now(),
                endTime: Date.now() + 5 * 24 * 60 * 60 * 1000,
                totalVotes: 567,
                options: [
                    { description: 'Park Renovation', voteCount: 200 },
                    { description: 'Library Expansion', voteCount: 250 },
                    { description: 'Sports Complex', voteCount: 117 }
                ]
            }
        ];
        
        container.innerHTML = mockPolls.map(poll => `
            <div class="card poll-card">
                <h3>${poll.title}</h3>
                <p>${poll.description}</p>
                <div class="poll-meta">
                    <span>📊 ${poll.totalVotes} votes</span>
                    <span>⏱️ ${formatTimeRemaining(poll.endTime)}</span>
                </div>
                <div class="poll-progress">
                    ${poll.options.map((option, idx) => `
                        <div class="poll-option-result">
                            <span>${option.description}</span>
                            <div class="progress-bar">
                                <div class="progress-fill" style="width: ${(option.voteCount / poll.totalVotes * 100)}%"></div>
                            </div>
                            <span class="poll-percentage">${(option.voteCount / poll.totalVotes * 100).toFixed(1)}%</span>
                        </div>
                    `).join('')}
                </div>
                <div class="poll-actions">
                    <button class="btn btn-primary" onclick="openVoteModal(${poll.id}, '${poll.title}', '${poll.description}', ${JSON.stringify(poll.options)})">Vote</button>
                    <button class="btn btn-secondary" onclick="viewPollDetails(${poll.id})">Details</button>
                </div>
            </div>
        `).join('');
    } catch (error) {
        console.error('Failed to load polls:', error);
    }
}

// Format time remaining
function formatTimeRemaining(endTime) {
    const now = Date.now();
    const diff = endTime - now;
    
    if (diff < 0) return 'Ended';
    
    const days = Math.floor(diff / (24 * 60 * 60 * 1000));
    const hours = Math.floor((diff % (24 * 60 * 60 * 1000)) / (60 * 60 * 1000));
    
    if (days > 0) return `${days}d ${hours}h remaining`;
    return `${hours}h remaining`;
}

// View poll details
function viewPollDetails(pollId) {
    alert(`Poll ${pollId} details view would open here`);
}

// ===== SECURITY FEATURES =====

// Enable 2FA
function enable2FA() {
    const modal = document.getElementById('twoFAModal');
    // Generate mock QR code and secret
    document.getElementById('manualCode').textContent = 'JBSWY3DPEBLW64TMMQQQ6MJU';
    modal.classList.remove('hidden');
}

// Close 2FA modal
function closeTwoFAModal() {
    document.getElementById('twoFAModal').classList.add('hidden');
}

// Verify 2FA token
function verify2FA() {
    const token = document.getElementById('twoFAToken').value;
    if (token.length === 6 && /^\d+$/.test(token)) {
        alert('2FA enabled successfully!');
        closeTwoFAModal();
    } else {
        alert('Invalid token. Please enter a 6-digit code.');
    }
}

// Verify location
function verifyLocation() {
    if ('geolocation' in navigator) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const { latitude, longitude } = position.coords;
                alert(`Location verified: ${latitude.toFixed(4)}, ${longitude.toFixed(4)}`);
            },
            (error) => {
                alert('Location access denied');
            }
        );
    } else {
        alert('Geolocation not supported by your browser');
    }
}

// Enable biometric
function enableBiometric() {
    if (window.PublicKeyCredential) {
        alert('Biometric authentication setup would be configured here');
    } else {
        alert('Biometric authentication not supported');
    }
}

// View audit log
function viewAuditLog() {
    const mockLog = `
        Audit Log for ${userAccount}
        ================================
        2024-01-15 10:30 - Voted in Poll #5
        2024-01-14 14:20 - Voted in Poll #3
        2024-01-13 09:15 - Voted in Poll #2
        2024-01-12 16:45 - Account Created
    `;
    alert(mockLog);
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    loadActivePolls();
});
