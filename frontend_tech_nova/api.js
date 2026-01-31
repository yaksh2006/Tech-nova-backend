// API connection utilities for ShikshaSaathi
const API_BASE_URL = 'http://localhost:5000/api';

class ShikshaSaathiAPI {
    constructor() {
        this.userId = localStorage.getItem('userId') || 'user_' + Math.random().toString(36).substr(2, 9);
        this.language = localStorage.getItem('language') || 'english';
    }

    // Sync user progress with backend
    async syncProgress(progressData) {
        try {
            const response = await fetch(`${API_BASE_URL}/sync`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    userId: this.userId,
                    progressData: progressData,
                    deviceId: 'web',
                    isOnline: navigator.onLine
                })
            });

            const data = await response.json();
            
            if (data.success) {
                console.log('Progress synced successfully:', data);
                // Update UI with new data
                this.updateUI(data);
                return data;
            } else {
                console.error('Sync failed:', data.message);
                // Save data locally for later sync
                this.saveLocalData(progressData);
                return { success: false, message: 'Saved locally for offline sync' };
            }
        } catch (error) {
            console.error('Sync error:', error);
            this.saveLocalData(progressData);
            return { success: false, message: 'Network error - saved locally' };
        }
    }

    // Get user badges
    async getBadges() {
        try {
            const response = await fetch(`${API_BASE_URL}/gamification/badges`);
            return await response.json();
        } catch (error) {
            console.error('Failed to fetch badges:', error);
            // Return mock data for offline use
            return {
                success: true,
                badges: [
                    { id: 'math-master', name: 'Math Wizard', icon: '⭐', description: 'Master of mathematics' },
                    { id: 'quick-learner', name: 'Quick Learner', icon: '⚡', description: 'Fast learner award' },
                    { id: 'odia-scholar', name: 'Odia Scholar', icon: '📚', description: 'Odia language expert' }
                ]
            };
        }
    }

    // Get content in selected language
    async getContent(subject, language = this.language) {
        try {
            const response = await fetch(`${API_BASE_URL}/language/content?subject=${subject}&language=${language}`);
            return await response.json();
        } catch (error) {
            console.error('Failed to fetch content:', error);
            // Return mock data for offline use
            return this.getMockContent(subject, language);
        }
    }

    // Get leaderboard data
    async getLeaderboard() {
        try {
            const response = await fetch(`${API_BASE_URL}/gamification/leaderboard`);
            return await response.json();
        } catch (error) {
            console.error('Failed to fetch leaderboard:', error);
            // Return mock data for offline use
            return {
                success: true,
                leaderboard: [
                    { rank: 1, name: 'Rahul Sharma', score: 2150, avatar: 'RS' },
                    { rank: 2, name: 'Amit Kumar', score: 1890, avatar: 'AK' },
                    { rank: 3, name: 'Sneha Kar', score: 1720, avatar: 'SK' },
                    { rank: 4, name: 'You', score: 1540, avatar: 'PS' }
                ]
            };
        }
    }

    // Save data locally for offline use
    saveLocalData(data) {
        const localData = JSON.parse(localStorage.getItem('localProgress') || '[]');
        localData.push({
            ...data,
            timestamp: new Date().toISOString(),
            synced: false
        });
        localStorage.setItem('localProgress', JSON.stringify(localData));
        console.log('Data saved locally:', data);
    }

    // Try to sync local data when online
    async syncLocalData() {
        if (!navigator.onLine) return;
        
        const localData = JSON.parse(localStorage.getItem('localProgress') || '[]');
        const unsyncedData = localData.filter(item => !item.synced);
        
        for (const item of unsyncedData) {
            const result = await this.syncProgress(item);
            if (result.success) {
                item.synced = true;
            }
        }
        
        localStorage.setItem('localProgress', JSON.stringify(localData.filter(item => !item.synced)));
    }

    // Update UI with new data
    updateUI(data) {
        // Update points display
        if (data.user && data.user.points) {
            const pointsElement = document.querySelector('.stat-card:nth-child(1) .stat-value');
            if (pointsElement) pointsElement.textContent = data.user.points;
        }

        // Update badges display
        if (data.badges) {
            this.displayBadges(data.badges);
        }

        // Update progress bars
        if (data.progress) {
            this.updateProgressBars(data.progress);
        }
    }

    // Mock content for offline use
    getMockContent(subject, language) {
        const content = {
            mathematics: {
                english: [
                    { id: 'math-1', title: 'Introduction to Algebra', content: 'Algebra is a branch of mathematics...' },
                    { id: 'math-2', title: 'Linear Equations', content: 'Linear equations describe relationships...' }
                ],
                hindi: [
                    { id: 'math-1', title: 'बीजगणित का परिचय', content: 'बीजगणित गणित की एक शाखा है...' },
                    { id: 'math-2', title: 'रैखिक समीकरण', content: 'रैखिक समीकरण संबंधों का वर्णन करते हैं...' }
                ],
                odia: [
                    { id: 'math-1', title: 'ବୀଜଗଣିତ ପରିଚୟ', content: 'ବୀଜଗଣିତ ହେଉଛି ଗଣିତର ଏକ ଶାଖା...' },
                    { id: 'math-2', title: 'ରৈଖିକ ସମୀକରଣ', content: 'ରৈଖିକ ସମୀକରଣ ସମ୍ପର୍କ ବର୍ଣ୍ଣନା କରେ...' }
                ]
            },
            science: {
                english: [
                    { id: 'sci-1', title: 'Basic Physics', content: 'Physics is the study of matter and energy...' }
                ],
                hindi: [
                    { id: 'sci-1', title: 'मूल भौतिकी', content: 'भौतिकी पदार्थ और ऊर्जा का अध्ययन है...' }
                ],
                odia: [
                    { id: 'sci-1', title: 'ମୌଳିକ ଭୌତିକ ବିଜ୍ଞାନ', content: 'ଭୌତିକ ବିଜ୍ଞାନ ହେଉଛି ପଦାର୍ଥ ଏବଂ ଶକ୍ତିର ଅଧ୍ୟୟନ...' }
                ]
            }
        };

        return {
            success: true,
            content: content[subject]?.[language] || content[subject]?.english || []
        };
    }

    // Change language preference
    setLanguage(lang) {
        this.language = lang;
        localStorage.setItem('language', lang);
        // Refresh content with new language
        this.refreshContent();
    }

    // Refresh content with current language
    async refreshContent() {
        // This would reload content in the new language
        console.log('Refreshing content in', this.language);
        // Implementation would depend on your specific UI structure
    }
}

// Initialize the API
const api = new ShikshaSaathiAPI();

// Export for use in other scripts
window.ShikshaSaathiAPI = api;