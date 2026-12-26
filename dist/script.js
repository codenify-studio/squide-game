const body = document.querySelector("#body");
const toggle = document.querySelector("#toggle");
const wrapper = document.querySelector(".page-wrapper");

toggle.addEventListener("click", () => {
  const isOpen = body.classList.contains("active");

  // Read the position BEFORE the layout changes
  const scrollPosition = isOpen ? wrapper.scrollTop : window.scrollY;

  body.classList.toggle("active");

  if (isOpen) {
    // Menu closed: the page scrolls again
    window.scrollTo({ top: scrollPosition, behavior: "instant" });
  } else {
    // Menu opened: the wrapper scrolls now
    wrapper.scrollTop = scrollPosition;
  }
});
