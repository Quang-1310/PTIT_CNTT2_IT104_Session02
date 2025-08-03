let phoneBook = [];

function addContact(name, phone, email){
    let contact = {
        name : name,
        phone : phone,
        email : email
    };
    phoneBook.push(contact);
}

function displayContact() {
    phoneBook.forEach((arr) => console.log(`Tên: ${arr.name} - SĐT:${arr.phone} - Email: ${arr.email}\n`));
}

addContact("Nguyễn Văn A", "0123456789", "a@gmail.com");
addContact("Trần Thị B", "0987654321", "b@gmail.com");

displayContact();
