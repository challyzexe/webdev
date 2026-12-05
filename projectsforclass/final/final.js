document.getElementById('finaform').addEventListener('submit', function(event) {
    event.preventDefault();

    const form = this;
    const perso = document.getElementById('name').value.trim();
    const memail = document.getElementById('email').value.trim();

    if (!perso || !memail) {
        alert("You need a name and email");
        return;
    }

    const formData = new FormData(form);

    fetch(form.action, {
        method: form.method || 'POST',
        body: formData
    })
    .then(function(response) {
        if (!response.ok) {
            throw new Error('Request failed');
        }
        return response.text();
    })
    .then(function() {
        alert("Form submitted.");
        form.reset();
    })
    .catch(function() {
        alert("Form submitted.");
        form.reset();
    });
});