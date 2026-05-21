const https = require('https');
https.get('https://www.youtube.com/watch?v=6LwMe6M_GTA&list=RD6LwMe6M_GTA&start_radio=1', res => {
    let data = '';
    res.on('data', d => data += d);
    res.on('end', () => {
        const match = data.match(/"videoId":"([^"]+)"/);
        console.log(match ? match[1] : 'Not Found');
    });
});
