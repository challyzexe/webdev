
document.getElementById('finaform').addEventListener('submit', function(event) {
    event.preventDefault();

    const perso = document.getElementById('name').value;
    const memail = document.getElementById('email').value;

    if (!perso || !memail) {
        alert("You need a name and email");
        return;
    }

    alert("Form Submitted!");

    document.getElementById('finaform').reset();
});
