function getUserEmail(email){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            resolve({name:"sarayu"})
        }, 2000);   
    })
    
}
const myfun = async()=>{
    console.log("Fetching user email...");
    const result = await getUserEmail("user@example.com");
    console.log("User email fetched:", result);
};
myfun();
