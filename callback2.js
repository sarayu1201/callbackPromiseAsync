function getUserEmail(email,callback){
    console.log("User email is ",email);
    callback({uname:"sarayu"})
}
function getUserName(name,callback){
    console.log("User Name is ",name);
    callback({lstatus:"success"})
}
function showLoginStatus(status){
    console.log("Login Status is",status);
}
getUserEmail("allampallisarayu64@gmail.com",function(name){
    getUserName(name,function(status){
        showLoginStatus(status)
    })
});