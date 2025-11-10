// Backend Validation

module.exports = function validatePayment(body) {
    let valid = true;
    let errors = [];

    const namePattern = /^[a-zA-Z]{1,}$/;
    const messPattern = /^[a-zA-Z0-9]{10,}$/;
    const ccvPattern = /^[0-9]{3,4}$/;
    const cardNumPattern = /^\d{4}-\d{4}-\d{4}-\d{4}$/;
    const cardExpPattern = /^(0[1-9]|1[0-2])\/\d{4}$/;
    console.log("Body Object:", body)

    // Sender
    if (!namePattern.test(body['s-first'])) {
        errors.push("Sender first name cannot be empty.");
        valid = false;
    }

    if (!namePattern.test(body['s-last'])) {
        errors.push("Sender last name cannot be empty.");
        valid = false;
    }

    // Recipient
    if (!namePattern.test(body['r-first'])) {
        errors.push("Recipient first name cannot be empty.");
        valid = false;
    }

    if (!namePattern.test(body['r-last'])) {
        errors.push("Recipient last name cannot be empty.");
        valid = false;
    }

    if (!messPattern.test(body['r-message'])) {
        errors.push("Message must be 10 characters or longer.");
        valid = false;
    }

    // Notify Recipient
    const notif = body['radionotify'];

    const emailStr = String(body['r-email-box']);
    if (notif === "r-email") {
        if (emailStr.length === 0) {
            errors.push("Email must be entered.");
            valid = false;
        }
    }

    const numberStr = String(body['r-number']);
    if (notif === 'r-sms') {
        if (numberStr.length === 0) {
            errors.push("Phone number must be entered.");
            valid = false;
        }
    }
    

    //STU (OR) STUART DENT 
    const senderFirst = String(body['s-first']);
    const senderLast = String(body['s-last']);
    const recipFirst = String(body['r-first']);
    const recipLast = String(body['r-last']);
    if (senderFirst === 'Stu' && senderLast === 'Dent') {
        errors.push("Invalid Sender.");
        valid = false;
    }

    if (senderFirst === 'Stuart' && senderLast === 'Dent') {
        errors.push("Invalid Sender.");
        valid = false;
    }

    if (recipFirst === 'Stu' && recipLast === 'Dent') {
        errors.push("Invalid Recipient.");
        valid = false;
    }

    if (recipFirst === 'Stuart' && recipLast === 'Dent') {
        errors.push("Invalid Recipient.");
        valid = false;
    }

    // Payment
    if (!body['p-cardtype'] || body['p-cardtype'] === "") {
        errors.push("Card type must be selected.");
        valid = false;
    }

    if (body['p-cardnum'].length === 0) {
        errors.push("Card number is required.");
        valid = false;
    }
 
    if (!cardNumPattern.test(body['p-cardnum'])) {
        errors.push("Card number must follow `XXXX-XXXX-XXXX-XXXX` format.");
        valid = false;
    }

    const currDate = new Date();
    const currMonth = currDate.getMonth() + 1;
    const currYear = currDate.getFullYear();
    const userDate = String(body['p-exp']);
    const userMonth = parseInt(userDate.substring(0, 2), 10);
    const userYear = parseInt(userDate.substring(3, 7), 10);
    if (body['p-exp'] === "") {
        errors.push("Card expiration is required.");
        valid = false;
    } else if (!cardExpPattern.test(userDate)) {
        errors.push("Card expiration must follow format: `XX/XXXX`");
        valid = false;
    } else if (userYear === currYear) {
        if (userMonth < currMonth) {
            errors.push("Card is expired.");
            valid = false;
        }
    } else if (userYear < currYear) {
        errors.push("Card is expired.");
        valid = false;
    }

    if (body['p-ccv'].length === 0) {
        errors.push("CCV is required.");
        valid = false;
    }

    if (!ccvPattern.test(body['p-ccv'])) {
        errors.push("CCV must be 3 or 4 numbers long");
        valid = false;
    }    

    const amount = String(body['p-amt']);
    const parsedAmnt = parseFloat(amount);
    if (body['p-amt'].value === "") {
        errors.push("Amount is required.");
        valid = false;
    } else if (isNaN(parsedAmnt)) {
        errors.push("Amount must be a number, which may contain decimals.");
        valid = false;
    }



    if (!valid) {
        console.log(errors);
        return false;
    }
    return true;
};