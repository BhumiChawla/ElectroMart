const buttons = document.querySelectorAll('.payment-options button'); 
const creditCardForm = document.querySelector('.credit-card-content'); 
const upiForm = document.querySelector('.upi-content'); 
const netBankingForm = document.querySelector('.netbanking-content'); 
const emiForm = document.querySelector('.EMI-content'); 

buttons.forEach((button,index) => {
    button.addEventListener('click', () => {
        // Hide all forms
        creditCardForm.style.display = 'none';
        upiForm.style.display = 'none';
        netBankingForm.style.display = 'none';
        emiForm.style.display = 'none';

        if (button.id === '1') {
            creditCardForm.style.display = 'block';
        } else if (button.id === '2') {
            upiForm.style.display = 'block';
        } else if (button.id === '3') {
            netBankingForm.style.display = 'block';
        } else if (button.id === '4') {
            emiForm.style.display = 'block';
        }
    });
});