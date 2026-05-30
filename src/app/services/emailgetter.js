import * as XLSX from "xlsx";

export async function emailgetter(file){
 if (!file) return [];
 const buffer = await file.arrayBuffer()
 
 const workBook = XLSX.read(buffer,{
    type: "array",
 })
 const sheetName = workBook.SheetNames[0];
 const sheet = workBook.Sheets[sheetName];
 const rows = XLSX.utils.sheet_to_json(sheet,{
    defval : "",
 })
 const emails = [];
 
 for(let i = 0; i < rows.length; i++){
    const row = rows[i];
    const email = row['email'] || row['Email']//in case any other header name we can change later
    if(email){
        emails.push(String(email).trim().toLowerCase());
    }
 }
 return [...new Set(emails)];
}