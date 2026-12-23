const request = document.querySelector("form[data-product]");

request.addEventListener("submit", event => {
  event.preventDefault();
  const scope = request.elements.scope.selectedOptions[0].textContent;
  const subject = request.dataset.product + " · " + scope;
  const brief = request.elements.brief.value.trim().replace(/\r?\n/g, "\r\n");
  const body = brief ? scope + "\r\n\r\n" + brief : scope;
  location.href = "mailto:info@nmclabs.dev?subject=" + encodeURIComponent(subject) +
    "&body=" + encodeURIComponent(body);
});

// Keep the direct email link usable even if the script fails to load.
request.hidden = false;
document.getElementById("request-instructions").hidden = false;
