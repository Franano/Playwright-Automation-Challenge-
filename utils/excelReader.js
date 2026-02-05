const ExcelJS = require('exceljs');

async function readExcelData() {
  const workbook = new ExcelJS.Workbook();
  await workbook.xlsx.readFile('data.xlsx');

  // Get the first worksheet
  const worksheet = workbook.getWorksheet(1); 
  const data = [];

  // Iterate through each row in the worksheet and extract data
  worksheet.eachRow((row, rowNumber) => {
    if (rowNumber === 1) return;
    data.push({
      ein: row.getCell(1).value,
      companyName: row.getCell(2).value,
      sector: row.getCell(3).value,
      adress: row.getCell(4).value,
      automationTool: row.getCell(5).value,
      anualSavings: row.getCell(6).value,
      date: row.getCell(7).value,
    });
  });

  return data;
}

module.exports = { readExcelData };
