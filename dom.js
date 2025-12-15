document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("destinations-container");
  const filterButtons = document.querySelectorAll("#filters button");
  let destinationsData = [];

  fetchDestinations()
    .then(data => {
      destinationsData = data;
      displayDestinations(destinationsData);
    })
    .catch(error => {
      container.innerHTML = "<p>عذراً، لم نتمكن من تحميل قائمة الوجهات.</p>";
      console.error(error);
    });

  function displayDestinations(destinations) {
    container.innerHTML = "";
    if (destinations.length === 0) {
      container.innerHTML = "<p>لا توجد وجهات مطابقة.</p>";
      return;
    }

    destinations.forEach(dest => {
      const card = document.createElement("div");
      card.classList.add("destination-card");
      card.innerHTML = `
        <img src="${dest.image}" alt="${dest.name}">
        <div class="card-info">
          <h3>${dest.name}</h3>
          <p>${dest.description}</p>
          <span class="type">الفئة: ${dest.type}</span>
        </div>
      `;
      container.appendChild(card);
    });
  }

  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      const type = button.dataset.type;
      if (type === "All") {
        displayDestinations(destinationsData);
      } else {
        displayDestinations(
          destinationsData.filter(d => d.type === type)
        );
      }
    });
  });
});
