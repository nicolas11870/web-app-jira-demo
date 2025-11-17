const express = require('express');
const app = express();

// Default route
app.get('/', (req, res) => {
    res.send('Welcome to the Jira-integrated Web App!');
});

// Homepage route for WEB-123
app.get('/home', (req, res) => {
    res.send('Homepage — feature branch test!');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
