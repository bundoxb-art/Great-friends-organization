const form = document.getElementById('signup-form');
form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const confirmpassword = document.getElementById('confirm-password').value;
    if(password !== confirmpassword){
        alert('Passwords do not match');
        return;
    }
    //send data to a server using AJAX or fetch API
    fetch('/signup', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            name,
            email,
            password
        })
    })
    .then((response) => response.json())
    .then((data) => {
        if(data.success){
            alert('sign up successful!');
            //Redirect to login page or dashboard
        } else {
            alert('Error signing up');
        }
    })
    .catch((error) => {
        console.error(error);
    });
});