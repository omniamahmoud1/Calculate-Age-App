document.addEventListener('DOMContentLoaded', function() {
            const dayInput = document.getElementById('day');
            const monthInput = document.getElementById('month');
            const yearInput = document.getElementById('year');
            const calculateBtn = document.getElementById('calculate-btn');
            const yearsResult = document.getElementById('years');
            const monthsResult = document.getElementById('months');
            const daysResult = document.getElementById('days');
            
            // Add validation while typing
            [dayInput, monthInput, yearInput].forEach(input => {
                input.addEventListener('input', function() {
                    validateField(this);
                });
            });
            
            // Calculate button click event
            calculateBtn.addEventListener('click', function() {
                if (validateForm()) {
                    calculateAge();
                }
            });
            
            // Validate individual field
            function validateField(field) {
                const value = field.value.trim();
                const errorElement = field.nextElementSibling;
                
                if (!value) {
                    showError(field, 'This field is required');
                    return false;
                }
                
                if (field.id === 'day') {
                    if (value < 1 || value > 31) {
                        showError(field, 'Must be a valid day');
                        return false;
                    }
                } else if (field.id === 'month') {
                    if (value < 1 || value > 12) {
                        showError(field, 'Must be a valid month');
                        return false;
                    }
                } else if (field.id === 'year') {
                    const currentYear = new Date().getFullYear();
                    if (value < 1900 || value > currentYear) {
                        showError(field, 'Must be a valid year');
                        return false;
                    }
                }
                
                // If all checks pass, hide error
                hideError(field);
                return true;
            }
            
            // Validate all fields
            function validateForm() {
                let isValid = true;
                
                if (!validateField(dayInput)) isValid = false;
                if (!validateField(monthInput)) isValid = false;
                if (!validateField(yearInput)) isValid = false;
                
                // If all fields are valid, check if the date is valid
                if (isValid) {
                    const day = parseInt(dayInput.value);
                    const month = parseInt(monthInput.value);
                    const year = parseInt(yearInput.value);
                    
                    // Check if the date is valid (e.g., February 30)
                    const daysInMonth = new Date(year, month, 0).getDate();
                    if (day > daysInMonth) {
                        showError(dayInput, 'Must be a valid date');
                        isValid = false;
                    }
                    
                    // Check if birth date is not in the future
                    const birthDate = new Date(year, month - 1, day);
                    const today = new Date();
                    if (birthDate > today) {
                        showError(yearInput, 'Must be in the past');
                        isValid = false;
                    }
                }
                
                return isValid;
            }
            
            // Show error message
            function showError(field, message) {
                field.classList.add('error');
                const errorElement = field.nextElementSibling;
                errorElement.textContent = message;
            }
            
            // Hide error message
            function hideError(field) {
                field.classList.remove('error');
                const errorElement = field.nextElementSibling;
                errorElement.textContent = '';
            }
            
            // Calculate age
            function calculateAge() {
                const day = parseInt(dayInput.value);
                const month = parseInt(monthInput.value);
                const year = parseInt(yearInput.value);
                
                const birthDate = new Date(year, month - 1, day);
                const today = new Date();
                
                let years = today.getFullYear() - birthDate.getFullYear();
                let months = today.getMonth() - birthDate.getMonth();
                let days = today.getDate() - birthDate.getDate();
                
                // If current day is less than birth day
                if (days < 0) {
                    months--;
                    // Get the number of days in the previous month
                    const lastMonth = new Date(today.getFullYear(), today.getMonth(), 0);
                    days += lastMonth.getDate();
                }
                
                if (months < 0) {
                    years--;
                    months += 12;
                }
                
                // Display results
                yearsResult.textContent = years;
                monthsResult.textContent = months;
                daysResult.textContent = days;
            }
        });