const https = require('https');
const fs = require('fs');

https.get('https://api.github.com/repos/DavidHDev/react-bits/git/trees/main?recursive=1', {
    headers: { 'User-Agent': 'NodeJS' }
}, (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => {
        try {
            const tree = JSON.parse(data).tree;
            const silkFiles = tree.filter(f => f.path.includes('Silk'));
            console.log(JSON.stringify(silkFiles, null, 2));
            fs.writeFileSync('silk-files.json', JSON.stringify(silkFiles, null, 2));
        } catch (e) {
            console.error(e);
        }
    });
}).on('error', err => console.error(err));
