// ===== WEB3 INTEGRATION =====
let web3;
let userAccount;
let votingContract;
let votingTokenContract;

const VOTING_CONTRACT_ABI = [
    {
        "stateMutability": "nonpayable",
        "type": "function",
        "name": "createPoll",
        "inputs": [
            { "name": "_title", "type": "string" },
            { "name": "_description", "type": "string" },
            { "name": "_startTime", "type": "uint256" },
            { "name": "_endTime", "type": "uint256" },
            { "name": "_isPublic", "type": "bool" },
            { "name": "_requiresNFT", "type": "bool" },
            { "name": "_nftAddress", "type": "address" }
        ]
    },
    {
        "stateMutability": "nonpayable",
        "type": "function",
        "name": "vote",
        "inputs": [
            { "name": "_pollId", "type": "uint256" },
            { "name": "_optionId", "type": "uint256" }
        ]
    },
    {
        "stateMutability": "view",
        "type": "function",
        "name": "polls",
        "inputs": [{ "name": "_pollId", "type": "uint256" }],
        "outputs": [
            { "name": "id", "type": "uint256" },
            { "name": "title", "type": "string" },
            { "name": "description", "type": "string" },
            { "name": "creator", "type": "address" },
            { "name": "startTime", "type": "uint256" },
            { "name": "endTime", "type": "uint256" },
            { "name": "finalized", "type": "bool" },
            { "name": "totalVotes", "type": "uint256" }
        ]
    }
];

// Connect wallet
async function connectWallet() {
    if (typeof window.ethereum !== 'undefined') {
        try {
            const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
            userAccount = accounts[0];
            web3 = new Web3(window.ethereum);
            
            // Initialize contracts
            const contractAddress = localStorage.getItem('VOTING_CONTRACT_ADDRESS') || '0x...';
            votingContract = new web3.eth.Contract(VOTING_CONTRACT_ABI, contractAddress);
            
            updateWalletStatus();
            loadDashboardData();
            
            console.log('Connected to account:', userAccount);
        } catch (error) {
            console.error('Connection failed:', error);
            alert('Failed to connect wallet');
        }
    } else {
        alert('Please install MetaMask or another Web3 wallet');
    }
}

// Update wallet status display
function updateWalletStatus() {
    const statusEl = document.getElementById('walletStatus');
    if (userAccount) {
        statusEl.textContent = `Connected: ${userAccount.substring(0, 6)}...${userAccount.substring(38)}`;
        statusEl.style.color = '#28a745';
    } else {
        statusEl.textContent = 'Disconnected';
        statusEl.style.color = '#dc3545';
    }
}

// Setup wallet connect button
document.addEventListener('DOMContentLoaded', () => {
    const connectBtn = document.getElementById('connectWalletBtn');
    connectBtn.addEventListener('click', connectWallet);
});
