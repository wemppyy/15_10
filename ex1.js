let nameInput = document.getElementById('name');

nameInput.addEventListener('change', function() {
    nameInput.value = nameInput.value.replace(/[0-9]/g, '');
})