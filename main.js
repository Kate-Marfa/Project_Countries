const info = document.querySelector(".infoAboutCountries");
const main = document.querySelector(".main");

const list = document.createElement("ul");
list.classList.add("list");
main.appendChild(list);

const total = document.createElement("p");
total.classList.add("total");
total.textContent = `Total Numbers of countries: ${countries_data.length}`;
info.appendChild(total);

const contain = document.createElement("p");
contain.classList.add("contain");
info.appendChild(contain);

const btnStart = document.querySelector(".start");
const btnInclude = document.querySelector(".include");
let searchMode = "start";

btnStart.addEventListener("click", () => {
  searchMode = "start";

  btnStart.classList.add("active");
  btnInclude.classList.remove("active");
});

btnInclude.addEventListener("click", () => {
  searchMode = "include";

  btnInclude.classList.add("active");
  btnStart.classList.remove("active");
});
let result;

const input = document.querySelector(".input");

input.addEventListener("input", () => {
  const value = input.value.toLowerCase();

  if (value === "") {
    list.innerHTML = "";
    contain.innerHTML = "";
    return;
  }

  if (searchMode === "start") {
    result = countries_data.filter((country) =>
      country.name.toLowerCase().startsWith(value),
    );
    list.innerHTML = "";

    result.forEach((country) => {
      const item = document.createElement("li");
      item.classList.add("item");
      item.id = `${country.name}`;
      item.textContent = `${country.name}`;
      list.appendChild(item);
    });
    contain.innerHTML = `Countries start with <span class='value'>${value}</span> are <span class='amount'>${result.length}</span>`;
  } else {
    result = countries_data.filter((country) =>
      country.name.toLowerCase().includes(value),
    );
    list.innerHTML = "";

    result.forEach((country) => {
      const item = document.createElement("li");
      item.classList.add("item");
      item.id = `${country.name}`;
      item.textContent = `${country.name}`;
      list.appendChild(item);
    });
    contain.innerHTML = `Countries containing <span class='value'>${value}</span> are <span class='amount'>${result.length}</span>`;
  }
});

const btnSort = document.querySelector(".sort");
btnSort.addEventListener("click", () => {
  btnSort.classList.toggle("active");

  if (btnSort.classList.contains("active")) {
    list.innerHTML = "";
    result
      .sort((a, b) => b.name.localeCompare(a.name))
      .forEach((country) => {
        const item = document.createElement("li");
        item.classList.add("item");
        item.id = `${country.name}`;
        item.textContent = `${country.name}`;
        list.appendChild(item);
      });
  } else {
    list.innerHTML = "";
    result
      .sort((a, b) => a.name.localeCompare(b.name))
      .forEach((country) => {
        const item = document.createElement("li");
        item.classList.add("item");
        item.id = `${country.name}`;
        item.textContent = `${country.name}`;
        list.appendChild(item);
      });
  }
});
