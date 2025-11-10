export default function validateForm(event) {
    const form = document.querySelector('form');

    const sendFirstInput = form.querySelector('#s-first');
    const sendLastInput = form.querySelector('#s-last');
    const sendImageInput = form.querySelector('#imageInput');

    const recipFirstInput = form.querySelector('#r-first');
    const recipLastInput = form.querySelector('#r-last');
    const recipMessage = form.querySelector('#r-message');
    const recipEmail = form.querySelector('#r-email');
    const recipSMS = form.querySelector('#r-sms');
    const recipDoNotNotify = form.querySelector('#r-donotnotify');
    const recipEmailBox = form.querySelector('#r-email-box');
    const recipNumberInput = form.querySelector('#r-number');
    
    const payCardTypeInput = form.querySelector('#p-cardtype');
    const payCardNumInput = form.querySelector('#p-cardnum');
    const payCardExpInput = form.querySelector('#p-exp');
    const payCCVInput = form.querySelector('#p-ccv');
    const payAmountInput = form.querySelector('#p-amt');
    const payTermsInput = form.querySelector('#p-terms');
    const cardNumFormat = /^\d{4}-\d{4}-\d{4}-\d{4}$/;
    const cardExpPattern = /^(0[1-9]|1[0-2])\/\d{4}$/;

    let valid = true;
    let errors = [];

    // Stu Dent or Stuart Dent
    sendFirstInput.setCustomValidity("");
    sendLastInput.setCustomValidity("");
    if ( (sendFirstInput.value.toLowerCase() === 'Stu' || sendFirstInput.value.toLowerCase() === 'Stuart') && sendLastInput.value.toLowerCase() === 'Dent') {
        errors.push("Stu/Stuart Dent is not allowed.");
        sendFirstInput.setCustomValidity("Stu/Stuart Dent is not allowed.");
        sendLastInput.setCustomValidity("Stu/Stuart Dent is not allowed.");
        valid = false;
    }

    recipFirstInput.setCustomValidity("");
    recipLastInput.setCustomValidity("");
    if ( (recipFirstInput.value.toLowerCase() === 'Stu' || recipFirstInput.value.toLowerCase() ==='Stuart') && recipLastInput.value.toLowerCase() === 'Dent') {
        errors.push("Stu/Stuart Dent is not allowed.");
        recipFirstInput.setCustomValidity("Stu/Stuart Dent is not allowed.");
        recipLastInput.setCustomValidity("Stu/Stuart Dent is not allowed.");
        valid = false;
    }

    // Sender
    sendFirstInput.setCustomValidity("");
    if (!sendFirstInput.checkValidity()) {
        errors.push("First name must be entered.");
        sendFirstInput.setCustomValidity("First name must be entered.");
        valid = false;
    }

    sendLastInput.setCustomValidity("");
    if (!sendLastInput.checkValidity()) {
        errors.push("Last name must be entered.");
        sendFirstInput.setCustomValidity("Last name must be entered.");
        valid = false;
    }

    // Image
    const file = sendImageInput.files[0];
    sendImageInput.setCustomValidity("");
    if (!file) {
        errors.push("An image is required.");
        sendImageInput.setCustomValidity("An image is required.");
        valid = false;
    } else if (file.size > 200000) {
        errors.push("File is too large. Must be 200KB or smaller.");
        sendImageInput.setCustomValidity("File is too large. Must be 200KB or smaller.");
        valid = false;
    }

    // Recipient
    recipFirstInput.setCustomValidity("");
    if (!recipFirstInput.checkValidity()) {
        errors.push("First name must be entered.");
        recipFirstInput.setCustomValidity("First name must be entered.");
        valid = false;
    }

    recipLastInput.setCustomValidity("");
    if (!recipLastInput.checkValidity()) {
        errors.push("Last name must be entered.");
        recipLastInput.setCustomValidity("Last name must be entered.");
        valid = false;
    }

    recipMessage.setCustomValidity("");
    if (!recipMessage.checkValidity()) {
        errors.push("Message must be entered.");
        recipMessage.setCustomValidity("Message must be entered.");
        valid = false;
    } else if (recipMessage.value.length < 10) {
        errors.push("Message must be at least 10 characters long.");
        recipMessage.setCustomValidity("Message must be at least 10 characters long.");
        valid = false;
    }
    

    // Notify Recipient
    recipDoNotNotify.setCustomValidity("");
    if (!recipDoNotNotify.checked && (!recipEmail.checked && !recipSMS.checked)) {
        errors.push("A button must be pressed.");
        recipDoNotNotify.setCustomValidity("A button must be pressed.");
        valid = false;
    }

    recipEmail.setCustomValidity("");
    if (recipEmail.checked) {
        if (recipEmailBox.value.length === 0) {
            errors.push("Email must be entered.");
            recipEmailBox.setCustomValidity("Email must be entered.");
            valid = false;
        }
    }

    recipSMS.setCustomValidity("");
    if (recipSMS.checked) {
        if (recipNumberInput.value.length === 0) {
            errors.push("Phone Number must be entered.");
            recipNumberInput.setCustomValidity("Phone Number must be entered.");
            valid = false;
        }
    }

    // Payment Details
    payCardTypeInput.setCustomValidity("");
    if (!payCardTypeInput.checkValidity()) {
        errors.push("A card type must be selected.");
        payCardTypeInput.setCustomValidity("A card type must be selected.");
        valid = false;
    }

    payCardNumInput.setCustomValidity("");
    if (!payCardNumInput.checkValidity()) {
        errors.push("Card Number is required.");
        payCardNumInput.setCustomValidity("Card Number is required.");
        valid = false;
    } else if (!cardNumFormat.test(payCardNumInput.value)) {
        errors.push("Card Number must follow format: XXXX-XXXX-XXXX-XXXX.");
        payCardNumInput.setCustomValidity("Card number must follow format: XXXX-XXXX-XXXX-XXXX.");
        valid = false;
    }

    
    payCardExpInput.setCustomValidity("");
    const currDate = new Date();
    const currMonth = currDate.getMonth() + 1;
    const currYear = currDate.getFullYear();
    const userDate = payCardExpInput.value;
    const userMonth = parseInt(userDate.substring(0, 2), 10);
    const userYear = parseInt(userDate.substring(3, 7), 10);
    console.log(userMonth);
    console.log(userYear);
    console.log(currYear);
    if (!payCardExpInput.checkValidity()) {
        errors.push("Card Expiration is required.");
        payCardExpInput.setCustomValidity("Card Expiration is required.")
        valid = false;
    } else if (!cardExpPattern.test(payCardExpInput.value)) {
        errors.push("Card expiration must follow format: `XX/XXXX`");
        payCardExpInput.setCustomValidity("Card expiration must follow format: `XX/XX`");
        valid = false;
    } else if (userYear === currYear) {
        const numUserMonth = parseFloat(userMonth);
        const numCurrMonth = parseFloat(currMonth);
        console.log(numUserMonth);
        console.log(numCurrMonth);
        if (numUserMonth < numCurrMonth) {
            errors.push("Card is expired.");
            payCardExpInput.setCustomValidity("Card is expired.");
            valid = false;
        }
    } else if (userYear < currYear) {
        errors.push("Card is expired.");
        payCardExpInput.setCustomValidity("Card is expired.");
        valid = false;
    }

    payCCVInput.setCustomValidity("");
    if (!payCCVInput.checkValidity()) {
        errors.push("CCV is required.");
        payCardNumInput.setCustomValidity("CCV is required.");
        valid = false;
    } else if (payCCVInput.value.length !== 3 && payCCVInput.value.length !== 4) {
        errors.push("CCV must be 3 or 4 numbers.");
        payCCVInput.setCustomValidity("CCV must be 3 or 4 numbers.");
        valid = false;
    }

    payAmountInput.setCustomValidity("");
    if (!payAmountInput.checkValidity()) {
        errors.push("Payment Amount is required.");
        payAmountInput.setCustomValidity("Payment Amount is required.");
        valid = false;
    } else {
        const val = parseFloat(payAmountInput.value);
        if (isNaN(val)) {
            errors.push("Payment Amount should be a number, which may include decimal values.");
            payAmountInput.setCustomValidity("Payment Amount should be a number, which may include decimal values.");
            valid = false;
        }
    }

    payTermsInput.setCustomValidity("");
    if (!payTermsInput.checkValidity()) {
        errors.push("You must accept the terms and conditions.");
        payTermsInput.setCustomValidity("You must accept the terms and conditions.");
        valid = false;
    }

    if (!valid) {
        console.log(errors);
        form.reportValidity();
        event.preventDefault();
    }
}