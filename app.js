(() => {
  const countEl = document.querySelector("#count");
  let count = 0;

  const update = () => {
    countEl.textContent = count;
  };

  document.querySelector("#decrease").addEventListener("click", () => {
    count -= 1;
    update();
  });

  document.querySelector("#reset").addEventListener("click", () => {
    count = 0;
    update();
  });

  document.querySelector("#increase").addEventListener("click", () => {
    count += 1;
    update();
  });

  update();
})();
