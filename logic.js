function calculateAge() {

    let dateob = document.getElementById("dob").value;
    console.log(dob);


    let birthDate = new Date(dateob);
    let today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();


    if (dateob === "") {
        document.getElementById("result").innerText = "please select your birth date";
        return;
    }

    if (today.getFullYear() < birthDate.getFullYear()) {
        document.getElementById("result").innerText = "please select correct birth date";
        return;
    }

    let monthDiff = today.getMonth() - birthDate.getMonth();

    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }


    document.getElementById("result").innerText =
        `Your Age is ${age} years`;



}

document.querySelector(".calculatebtn").addEventListener("click", () => {
    calculateAge()
}
)