const fs = require("node:fs");
const readLine = require("node:readline");
const {stdin: input, stdout: output} = require("node:process");
const rl = readLine.createInterface({input, output});
const filePath = "data/contact.json";

const isEmpty = (array) => array.length === 0 ? true : false;

const readKontak = () => {
    const stringFile = fs.readFileSync(filePath, "utf-8");
    const arrayFile = JSON.parse(stringFile);
    return arrayFile;
}

const tambahKontak = (showMenu) => {
    const arrayFile = readKontak();
    rl.question("Masukkan nama: ", (nama) => {
        rl.question("Masukkan no HP: ", (noHP) => {
            rl.question("Masukkan email: ", (email) => {
                rl.question("Masukkan alamat: ", (alamat) => {
                    rl.question("Masukkan Jenis Kelamin: ", (jenisKelamin) => {
                        const newData = {nama, noHP, email, alamat, jenisKelamin};
                        arrayFile.push(newData);
                        const newStringFile = JSON.stringify(arrayFile, null, 4);
                        fs.writeFileSync(filePath, newStringFile);
                        console.log("Data berhasil ditambahkan.");
                        showMenu();
                    });
                });
            });
        })
    });
}

const lihatKontak = (showMenu) => {
    const arrayFile = readKontak();
    if(isEmpty(arrayFile)){
        console.log("Tidak ada data yang tersimpan");
        showMenu();
        return;
    }

    arrayFile.forEach((data) => {
        console.log("\n=========================================================");
        console.log(`Nama          :  ${data.nama}`);
        console.log(`No HP         :  ${data.noHP}`);
        console.log(`Email         :  ${data.email}`);
        console.log(`Alamat        :  ${data.alamat}`);
        console.log(`Jenis Kelamin :  ${data.jenisKelamin}`);
        console.log("=========================================================\n");
    });
    showMenu();
}

const cariKontak = (showMenu) => {
    const arrayFile = readKontak();
    let isFound = false;

    if(isEmpty(arrayFile)){
        console.log("Tidak ada data yang tersimpan");
        showMenu();
        return;
    }
    
    rl.question("Masukkan nama lengkap: ", (nama) => {
        arrayFile.forEach((data) => {
            if(data.nama === nama){
                isFound = true;
                console.log("\n=========================================================");
                console.log(`Nama          :  ${data.nama}`);
                console.log(`No HP         :  ${data.noHP}`);
                console.log(`Email         :  ${data.email}`);
                console.log(`Alamat        :  ${data.alamat}`);
                console.log(`Jenis Kelamin :  ${data.jenisKelamin}`);
                console.log("=========================================================\n");
            }
        });
        if(isFound === false){
            console.log("Maaf, data tidak ditemukan");
        }
        showMenu();
    });
}

const editKontak = (showMenu) => {
    const arrayFile = readKontak();
    let newStringFile = "";
    let isFound = false;

    if(isEmpty(arrayFile)){
        console.log("Tidak ada data yang tersimpan");
        showMenu();
        return;
    }

    rl.question("Masukkan nama lengkap: ", (nama) => {
        arrayFile.forEach((data) => {
            isFound = data.nama === nama ? true : false;
            if(isFound){
                console.log("\n1. Nama");
                console.log("2. No HP");
                console.log("3. Email");
                console.log("4. Alamat");
                console.log("5. Jenis Kelamin");
                console.log("0. Keluar")
                rl.question("Masukkan pilihan yang ingin diubah: ", (pilihan) => {
                    switch(pilihan){
                        case "0":
                            showMenu();
                            break;
                        case "1":
                            rl.question("Masukkan nama: ", (nama) => {
                                data.nama = nama;
                                newStringFile = JSON.stringify(arrayFile, null, 4);
                                fs.writeFileSync(filePath, newStringFile);
                                console.log("Nama berhasil diubah");
                                showMenu();
                            });
                            break;
                        case "2":
                            rl.question("Masukkan No HP: ", (noHP) => {
                                data.noHP = noHP;
                                newStringFile = JSON.stringify(arrayFile, null, 4);
                                fs.writeFileSync(filePath, newStringFile);
                                console.log("No HP berhasil diubah");
                                showMenu();
                            });
                            break;
                        case "3":
                            rl.question("Masukkan Email: ", (email) => {
                                data.email = email;
                                newStringFile = JSON.stringify(arrayFile, null, 4);
                                fs.writeFileSync(filePath, newStringFile);
                                console.log("Email berhasil diubah");
                                showMenu();
                            });
                            break;
                        case "4":
                            rl.question("Masukkan Alamat: ", (alamat) => {
                                data.alamat = alamat;
                                newStringFile = JSON.stringify(arrayFile, null, 4);
                                fs.writeFileSync(filePath, newStringFile);
                                console.log("Alamat berhasil diubah");
                                showMenu();
                            });
                            break;
                        case "5":
                            rl.question("Masukkan Jenis Kelamin: ", (jenisKelamin) => {
                                data.jenisKelamin = jenisKelamin;
                                newStringFile = JSON.stringify(arrayFile, null, 4);
                                fs.writeFileSync(filePath, newStringFile);
                                console.log("Jenis Kelamin berhasil diubah");
                                showMenu();
                            });
                            break;
                        default:
                            console.log("Pilihan tidak valid");
                            break;
                    }
                });
            }else{
                console.log("Maaf, data tidak ditemukan");
            }
        });
    });
}

const showMenu = () => {
    console.log("===================");
    console.log("  APLIKASI KONTAK");
    console.log("===================");
    console.log("1. Tambah Kontak");
    console.log("2. Lihat Semua Kontak");
    console.log("3. Cari Kontak");
    console.log("4. Edit Kontak");
    console.log("0. Keluar");
    rl.question("Masukkan pilihan: ", (pilihan) => {
        switch(pilihan){
            case "0":
                console.log("Keluar dari program, terima kasih.");
                rl.close();
                break;
            case "1":
                tambahKontak(showMenu);
                break;
            case "2":
                lihatKontak(showMenu);
                break;
            case "3":
                cariKontak(showMenu);
                break;
            case "4":
                editKontak(showMenu);
                break;
            default:
                console.log("Pilihan tidak valid");
                showMenu();
                break;
        }
    });
}

showMenu();


