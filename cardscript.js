// HTML for this dynamic card here 
//  <div id="main">
//         <form action="">
//             <input type="text" placeholder="profile pic">
//             <input type="text" placeholder="name">
//             <input type="text" placeholder="occupation">
//             <input type="text" placeholder="info">
//             <input type="submit">
//         </form>
//     </div>

let form = document.querySelector("form");
let inputs = document.querySelectorAll("input");
let main = document.querySelector("#main");

form.addEventListener("submit", function (dets) {
    dets.preventDefault();

    let card = document.createElement("div");
    card.classList.add("card");

    let profile = document.createElement("div");
    profile.classList.add("profile");

    card.appendChild(profile);
    console.log(card);

    let img = document.createElement("img");
    img.setAttribute("src", inputs[0].value);

    let h3 = document.createElement("h3");;
    h3.textContent = inputs[1].value;

    let h5 = document.createElement("h5");
    h5.textContent = inputs[2].value;

    let p = document.createElement("p");
    p.textContent = inputs[3].value;

    profile.appendChild(img);
    card.appendChild(profile);

    card.appendChild(h3);
    card.appendChild(h5);
    card.appendChild(p);

    main.appendChild(card);

    inputs.forEach(function (inp) {
        if (inp.type !== "submit") {
            inp.value = "";
        }
    });
});