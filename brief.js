const request = document.querySelector("[data-product]");
request.addEventListener("submit", event => {
  event.preventDefault();
  const scope = request.elements.scope.selectedOptions[0].textContent;
  const subject = request.dataset.product + " · " + scope;
  const brief = request.elements.brief.value.trim();
  location.href = "mailto:info@nmclabs.dev?subject=" + encodeURIComponent(subject) +
    "&body=" + encodeURIComponent(scope + "\n\n" + brief);
});
