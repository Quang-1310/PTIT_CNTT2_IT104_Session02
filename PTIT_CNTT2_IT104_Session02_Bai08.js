function displayUserInfo(user) {
    let name = user.name;
    let age = user.age;

    let city = "unknown";
    let country = "unknown";
    if (user.location) {
        if (user.location.city){
            city = user.location.city;
        } 
        if (user.location.country){
            country = user.location.country;    
        } 
    }

    let email = "unknown";
    let phone = "unknown";
    if (user.contact) {
        if (user.contact.email){
            email = user.contact.email;
        }
        if (user.contact.phone){
            phone = user.contact.phone;
        } 
    }

    let title = "unknown";
    let company = "unknown";
    if (user.job) {
        if (user.job.title){
            title = user.job.title;
        } 
        if (user.job.company){
            company = user.job.company;
        } 
    }

    let info = `${name} is ${age} years old, lives in ${city}, ${country}, works as ${title} at ${company}, and can be contacted via ${email} or ${phone}.`;
    console.log(info);
}

displayUserInfo({ name: "Anna", age: 30, location: { city: "Da Nang", country: "Vietnam" } });

displayUserInfo({ name: "John", age: 25, location: { city: "Hanoi", country: "Vietnam" }, contact: { email: "john@example.com", phone: "0123456789" }, job: { title: "Developer", company: "Tech Corp" } });