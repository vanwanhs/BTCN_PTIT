const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const PORT = 3000;


app.use(express.static(__dirname));
app.use(express.json());
app.use('/output', express.static(path.join(__dirname, 'output')));

app.post('/save', (req, res) => {
  const { maSv, hoTen, dienThoai, email, lop, donVi } = req.body;

  const content = 
`Mã SV: ${maSv}
Họ tên: ${hoTen}
Điện thoại: ${dienThoai}
Email: ${email}
Lớp: ${lop}
Đơn vị công tác: ${donVi}`;

  const timestamp = Date.now(); 
  const fileName = `${maSv}_${hoTen.replace(/\s+/g, "_")}_${timestamp}.txt`;
  const filePath = path.join(__dirname, 'output', fileName);

  fs.writeFile(filePath, content, (err) => {
    if (err) {
      console.error(" Lỗi ghi file:", err);
      return res.json({ success: false });
    }

    console.log(" Đã ghi file:", fileName);
    res.json({ success: true, url: `/output/${fileName}` });
  });
});

// Khởi động server
app.listen(PORT, () => {
  console.log(` http://localhost:${PORT}`);
});
