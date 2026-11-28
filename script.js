let page = 1;

const statusText = document.getElementById("status");
const results = document.getElementById("results");
const pageLabel = document.getElementById("page-label");
const prevButton = document.getElementById("prev-btn");
const nextButton = document.getElementById("next-btn");

async function loadPage () {
    try {
        const url = `https://rickandmortyapi.com/api/character?page=${page}`;
        results.textContent = "";
        statusText.textContent = "Loading...";

        const response = await fetch(url);
       
        if (!response.ok) {
            statusText.textContent = `Something went wrong (status ${response.status}). Try again.`;
            return;
        }

        const data = await response.json();
        console.log(data);
        statusText.textContent = "";

        const totalPages = Math.ceil(data.info.count / 20);
        pageLabel.textContent = `Page ${page} of ${totalPages}`;
        prevButton.disabled = page === 1;
        nextButton.disabled = page === totalPages;

        showCards(data.results);
    } catch (error) {
        console.log(error);
        statusText.textContent = "Can't reach the Rick and Morty server. Check your internet and try again.";
    }
}

loadPage();

function showCards (characters) {
    characters.forEach(function (character) {
        // column div
        const column = document.createElement("div");
        column.className = "col-6 col-md-4 col-lg-3";

        // the card div
        const card = document.createElement("div");
        card.className = "card h-100 p-2";

        // the picture element
        const picture = document.createElement("img");
        picture.src = character.image;
        picture.alt = character.name;
        picture.className = "img-fluid rounded mb-2";
        card.appendChild(picture);

        // the name element
        const name = document.createElement("h3");
        name.className = "h6";
        name.textContent = character.name;
        card.appendChild(name);
    
        // the info element
        const info = document.createElement("p");
        info.className = "small mb-0";
        info.textContent = `${character.species} · ${character.status}`;
        card.appendChild(info);

       
        // "Dead" class if the character is dead
        if (character.status === "Dead") {
          card.classList.add("dead");
        }
    
        // append the card to the column
        column.appendChild(card);
        // append the column to the results container
        results.appendChild(column);
      });
    }

    function nextPage() {
        page = page + 1;
        loadPage ();
    }

    nextButton.addEventListener("click", nextPage);
    
    function prevPage() {
        page = page - 1;
        loadPage();
    
    }

    prevButton.addEventListener("click", prevPage);
    

