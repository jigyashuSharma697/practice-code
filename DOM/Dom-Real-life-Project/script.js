// 5 project with Dom

// 1. Add friend Feature With same button ✅
// 2. Insta like Button
// 3. Custom cursor
// 4. Multiple Image hovering Animation
// 5. Insta story Feature


var iSstatus = document.querySelector("h5")
var addFriend = document.querySelector("#add")
var flag = 0;

addFriend.addEventListener("click", function () {
    if (flag == 0) {
        iSstatus.innerText = "Friends";
        iSstatus.style.color = "green";
        flag = 1;
        addFriend.innerText = "Remove Friend";
    } else {
        iSstatus.innerText = "Stranger";
        iSstatus.style.color = "red";
        flag = 0;
        addFriend.innerText = "Add Friend";
    }
})

