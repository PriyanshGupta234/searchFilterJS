const users = [{
        name: "amisha rathore",
        pic: "https://images.unsplash.com/photo-1576347817797-7dc9a9007243?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        bio: "silent chaos in a loud world 🌎 🖤 | not for everyone",
    },
    {
        name: "tanya malya",
        pic: "https://media.istockphoto.com/id/182506466/photo/woman-in-darkness.webp?a=1&s=612x612&w=0&k=20&c=Bbd-veM0kK1bnmlCsN4BEuKDppWVjdvjzF1ajIT3eoM=",
        bio: "walking through the darkness, glowing anyway ✨",
    },
    {
        name: "sakshi malhotra",
        pic: "https://images.unsplash.com/photo-1716146813369-d28550a62d91?q=80&w=404&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        bio: "sunkissed soul with a messy mind ☀️🧠",
    },
    {
        name: "tanya sharma",
        pic: "https://media.istockphoto.com/id/1032038360/photo/beautiful-girl-in-long-medieval-dress-sitting-on-the-tree-near-river.webp?a=1&s=612x612&w=0&k=20&c=u5i86XbRTSh616SA7-es1tDIoUmyiXPFcItHtJUO7aY=",
        bio: "lost in stories, found in nature 🍃📖",
    },
    {
        name: "aesha kapoor",
        pic: "https://images.unsplash.com/photo-1675066097559-f8cae0f4e60a?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        bio: "soft heart, stronger mind 🌙✨",
    }
];

// DOM elements
const cardsContainer = document.querySelector(".cards");
const input = document.querySelector(".inp");

// Render users
function renderUsers(list) {
    cardsContainer.innerHTML = "";

    const fragment = document.createDocumentFragment();

    list.forEach(user => {
        const card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
      <img src="${user.pic}" class="bg-img" />
      <div class="blurred-layer" style="background-image: url('${user.pic}')"></div>
      <div class="content">
        <h3>${user.name}</h3>
        <p>${user.bio}</p>
      </div>
    `;

        fragment.appendChild(card);
    });

    cardsContainer.appendChild(fragment);
}

// Initial render
renderUsers(users);

// Debounce function
function debounce(func, delay) {
    let timer;
    return function (...args) {
        clearTimeout(timer);
        timer = setTimeout(() => func.apply(this, args), delay);
    };
}

// Search with debounce
input.addEventListener(
    "input",
    debounce(() => {
        const value = input.value.toLowerCase();

        const filtered = users.filter(user =>
            user.name.toLowerCase().startsWith(value)
        );

        renderUsers(filtered);
    }, 300)
);