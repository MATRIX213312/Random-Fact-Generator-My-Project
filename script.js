// Находим элементы на странице
const factBlock = document.getElementById("fact-block");
const newFactBtn = document.getElementById("new-fact-btn");

// Функция, которая берёт случайный факт с API
async function getFact() {
  // Плавное исчезание текста
  factBlock.style.opacity = "0";

  // Ждём немного, чтобы увидеть эффект исчезания
  setTimeout(async () => {
    try {
      // Делаем запрос к бесплатному API фактов
      const response = await fetch(
        "https://uselessfacts.jsph.pl/random.json?language=en",
      );
      const data = await response.json();

      // Записываем факт в блок
      factBlock.textContent = data.text;
    } catch (error) {
      factBlock.textContent = "Ошибка при загрузке факта 😢";
    }

    // Плавное появление текста
    factBlock.style.opacity = "1";
  }, 500);
}

// Когда кнопка нажата — вызываем функцию getFact
newFactBtn.addEventListener("click", getFact);
