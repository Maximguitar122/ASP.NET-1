const titleInput = document.getElementById("title");
const button = document.getElementById("button");
const status = document.getElementById("status");
const card = document.getElementById("card");

const setText = (id, text) => document.getElementById(id).textContent = text ?? ""
button.addEventListener("click", search);
titleInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") search()
});

async function search() {
    const title = titleInput.value.trim();
    card.hidden = true;
    status.textContent = "";

    if (!title) {
        status.textContent = "Введіть назву фільмі";
        return;
    }
    status.textContent = "Шукаю";
    try {
        const res = await fetch(`/api/movie?title=${encodeURIComponent(title)}`);
        const data = await res.json();

        if (data.Response == "False") {
            status.textContent = "Не знайдено";
            return;
        }

        setText("Title", data.Title);
        setText("Year", data.Year);
        setText("Rating", data..imdbRating);
        setText("RunTime", data.Runtime);
        setText("Director", data.Director);
        setText("Actors", data.Actors);
        setText("Plot", data.Plot);

        status.textContent = "";
        card.hidden = false;


    } catch {
        status.textContent = "Помилка";
    }
}
