//Add event listener to contact form submission
document.querySelector('#contact-form').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('message sent successfully!');
    //Add your form submission logic here
});