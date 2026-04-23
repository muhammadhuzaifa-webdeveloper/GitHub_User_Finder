const usernameInput = document.querySelector("#usernameInput")
const searchBtn = document.querySelector("#searchBtn")

const profileCard = document.querySelector("#profile-card")
const statusText = document.querySelector("#statusText")

const userImage = document.querySelector("#userImg")
const userName = document.querySelector("#userName")
const userBio = document.querySelector("#userBio")

const followers = document.querySelector("#followers")
const following = document.querySelector("#following")
const repo = document.querySelector("#repos")

const profileLink = document.querySelector("#profileLink")


async function getUserData() {
    const username = usernameInput.value.trim();
    if (username === "") {
        statusText.innerText = "Please Enter your User name"
        profileCard.style.display = "none ";
        return;
    }
    try {
        statusText.innerText = "Loading..."
        profileCard.style.display = "none"
        const responnse = await fetch(`https://api.github.com/users/${username}`)
        if (!responnse.ok) {
            throw new Error("User not Found")
        }
        const data = await responnse.json()
        userImage.src = data.avatar_url;
        userName.innerText = data.name ? data.name : data.login;
        userBio.innerText = data.bio ? data.bio : "No bio avaliable";

        followers.innerText = data.followers;
        following.innerText = data.following;
        repo.innerText = data.public_repos;

      profileLink.href = data.html_url;
      profileCard.style.display ="block";
      statusText.innerHTML = "User loaded Successfully!"
    }catch(error){
     statusText.innerHTML = error.message;
     profileCard.style.display = "none"
    
    
}

}
searchBtn.addEventListener("click",getUserData)
usernameInput.addEventListener("keypress", (e)=>{
if (e.key ==="Enter"){
    getUserData()
}
})