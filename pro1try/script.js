document.addEventListener("DOMContentLoaded", () => {
  const leftSide = document.getElementById("leftSide");
  const rightSide = document.getElementById("rightSide");
  const leftPicker = document.getElementById("leftPicker");
  const rightPicker = document.getElementById("rightPicker");

  leftPicker.addEventListener("input", () => {
      leftSide.style.backgroundColor = leftPicker.value;
      console.log(`leftpicker clicked ${leftPicker.value}`);
  });

  rightPicker.addEventListener("input", () => {
      rightSide.style.backgroundColor = rightPicker.value;
      console.log(`rightpicker clicked ${rightPicker.value}`);
  });
});
