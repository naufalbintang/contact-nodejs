const fs = require("node:fs");
const arr = [];
for(let i = 0; i < 1000; i++){
    arr.push({
        nama: `Arixa ${i}`,
        noHP: `0851740710${String(i).padStart(2, '0')}`,
        email: `arixa${i}@gmail.com`,
        alamat: `Jl. Palazzo ${i}`,
        jenisKelamin: i % 2 === 0? "Perempuan" : "Laki-Laki"
    });
}
fs.writeFileSync("./data/contact.json", JSON.stringify(arr, null, 4));