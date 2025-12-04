function getUserDetails(userId, callback) {
    console.log("getting user details by userId", userId);
    // return a roll number string
    callback("1201");
}
function getUserRollNumber(userRoll, callback) {
    console.log("getting user roll number by userRoll", userRoll);
    // return a subject id string
    callback("maths");
}
function getUserMarks(userSubId) {
    console.log("getting user marks by userSubId", userSubId);
}
getUserDetails("123", function(userRoll) {
    getUserRollNumber(userRoll, function(userSubId) {
        getUserMarks(userSubId)
    })
});