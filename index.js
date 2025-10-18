const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// เปิดใช้ไฟล์ static (css, รูป)
app.use(express.static(path.join(__dirname, 'public')));

// Route หลัก
app.get('/', async (req, res) => {
  try {
    const response = await fetch('http://api.open-notify.org/iss-now.json');
    const data = await response.json();

    const latitude = data.iss_position.latitude;
    const longitude = data.iss_position.longitude;

    res.render('index.ejs', {
      latitude,
      longitude,
      timestamp: new Date(data.timestamp * 1000).toLocaleString()
    });
  } catch (err) {
    console.error(err);
    res.render('index.ejs', { error: 'ไม่สามารถดึงข้อมูลจาก API ได้' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});