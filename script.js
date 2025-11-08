// Appointment interface to define the structure
// Main class for appointment booking
var AppointmentBookingApp = /** @class */ (function () {
    function AppointmentBookingApp() {
        this.form = document.getElementById('appointmentForm');
        this.summaryDiv = document.getElementById('summary');
        this.initEventListeners();
        this.loadFromLocalStorage();
        this.updateSummary();
    }
    AppointmentBookingApp.prototype.initEventListeners = function () {
        var _this = this;
        // Form submission
        this.form.addEventListener('submit', function (e) { return _this.handleSubmit(e); });
        // Form inputs change
        var inputs = this.form.querySelectorAll('input, textarea');
        inputs.forEach(function (input) {
            input.addEventListener('change', function () {
                _this.saveToLocalStorage();
                _this.updateSummary();
            });
        });
        // Share buttons
        var emailShareBtn = document.getElementById('emailShareBtn');
        var whatsappShareBtn = document.getElementById('whatsappShareBtn');
        emailShareBtn === null || emailShareBtn === void 0 ? void 0 : emailShareBtn.addEventListener('click', function () { return _this.shareViaEmail(); });
        whatsappShareBtn === null || whatsappShareBtn === void 0 ? void 0 : whatsappShareBtn.addEventListener('click', function () { return _this.shareViaWhatsApp(); });
    };
    AppointmentBookingApp.prototype.handleSubmit = function (e) {
        e.preventDefault();
        if (this.validateForm()) {
            this.saveToLocalStorage();
            alert('Appointment booked successfully!');
            this.updateSummary();
        }
    };
    AppointmentBookingApp.prototype.validateForm = function () {
        var isValid = true;
        var requiredFields = this.form.querySelectorAll('[required]');
        requiredFields.forEach(function (field) {
            var input = field;
            if (!input.value.trim()) {
                isValid = false;
                input.classList.add('error');
            }
            else {
                input.classList.remove('error');
            }
        });
        return isValid;
    };
    AppointmentBookingApp.prototype.saveToLocalStorage = function () {
        var formData = new FormData(this.form);
        var appointmentData = {
            fullName: formData.get('fullName'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            date: formData.get('date'),
            time: formData.get('time'),
            category: formData.get('category'),
            location: formData.get('location'),
            notes: formData.get('notes')
        };
        localStorage.setItem('appointmentData', JSON.stringify(appointmentData));
    };
    AppointmentBookingApp.prototype.loadFromLocalStorage = function () {
        var savedData = localStorage.getItem('appointmentData');
        if (savedData) {
            var appointmentData = JSON.parse(savedData);
            document.getElementById('fullName').value = appointmentData.fullName;
            document.getElementById('email').value = appointmentData.email;
            document.getElementById('phone').value = appointmentData.phone || '';
            document.getElementById('date').value = appointmentData.date;
            document.getElementById('time').value = appointmentData.time;
            (document.querySelector("input[name=\"category\"][value=\"".concat(appointmentData.category, "\"]"))).checked = true;
            document.getElementById('location').value = appointmentData.location;
            document.getElementById('notes').value = appointmentData.notes || '';
        }
    };
    AppointmentBookingApp.prototype.updateSummary = function () {
        var formData = new FormData(this.form);
        var appointmentData = {
            fullName: formData.get('fullName'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            date: formData.get('date'),
            time: formData.get('time'),
            category: formData.get('category'),
            location: formData.get('location'),
            notes: formData.get('notes')
        };
        if (!appointmentData.fullName && !appointmentData.email && !appointmentData.date) {
            this.summaryDiv.innerHTML = '<p>No appointment details available. Please fill in the form.</p>';
            return;
        }
        // Format category for display
        var categoryMap = {
            'office': 'Office',
            'bank': 'Bank',
            'clinic': 'Clinic',
            'hospital': 'Hospital',
            'softwarehouse': 'Software House',
            'others': 'Others'
        };
        var formattedCategory = categoryMap[appointmentData.category] || appointmentData.category;
        this.summaryDiv.innerHTML = "\n            <h3>Appointment Summary</h3>\n            <p><strong>Name:</strong> ".concat(appointmentData.fullName, "</p>\n            <p><strong>Email:</strong> ").concat(appointmentData.email, "</p>\n            <p><strong>Phone:</strong> ").concat(appointmentData.phone || 'Not provided', "</p>\n            <p><strong>Date:</strong> ").concat(appointmentData.date, "</p>\n            <p><strong>Time:</strong> ").concat(appointmentData.time, "</p>\n            <p><strong>Category:</strong> ").concat(formattedCategory, "</p>\n            <p><strong>Location:</strong> ").concat(appointmentData.location, "</p>\n            <p><strong>Notes:</strong> ").concat(appointmentData.notes || 'None', "</p>\n        ");
    };
    AppointmentBookingApp.prototype.shareViaEmail = function () {
        var formData = new FormData(this.form);
        var appointmentData = {
            fullName: formData.get('fullName'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            date: formData.get('date'),
            time: formData.get('time'),
            category: formData.get('category'),
            location: formData.get('location'),
            notes: formData.get('notes')
        };
        // Format category for display
        var categoryMap = {
            'office': 'Office',
            'bank': 'Bank',
            'clinic': 'Clinic',
            'hospital': 'Hospital',
            'softwarehouse': 'Software House',
            'others': 'Others'
        };
        var formattedCategory = categoryMap[appointmentData.category] || appointmentData.category;
        var subject = encodeURIComponent("Appointment Details for ".concat(appointmentData.fullName));
        var body = encodeURIComponent("\n            Appointment Details:\n\n            Name: ".concat(appointmentData.fullName, "\n            Email: ").concat(appointmentData.email, "\n            Phone: ").concat(appointmentData.phone || 'Not provided', "\n            Date: ").concat(appointmentData.date, "\n            Time: ").concat(appointmentData.time, "\n            Category: ").concat(formattedCategory, "\n            Location: ").concat(appointmentData.location, "\n            Notes: ").concat(appointmentData.notes || 'None'));
        window.location.href = "mailto:?subject=".concat(subject, "&body=").concat(body);
    };
    AppointmentBookingApp.prototype.shareViaWhatsApp = function () {
        var formData = new FormData(this.form);
        var appointmentData = {
            fullName: formData.get('fullName'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            date: formData.get('date'),
            time: formData.get('time'),
            category: formData.get('category'),
            location: formData.get('location'),
            notes: formData.get('notes')
        };
        // Format category for display
        var categoryMap = {
            'office': 'Office',
            'bank': 'Bank',
            'clinic': 'Clinic',
            'hospital': 'Hospital',
            'softwarehouse': 'Software House',
            'others': 'Others'
        };
        var formattedCategory = categoryMap[appointmentData.category] || appointmentData.category;
        var text = encodeURIComponent("\n            Appointment Details:\n\n            Name: ".concat(appointmentData.fullName, "\n            Email: ").concat(appointmentData.email, "\n            Phone: ").concat(appointmentData.phone || 'Not provided', "\n            Date: ").concat(appointmentData.date, "\n            Time: ").concat(appointmentData.time, "\n            Category: ").concat(formattedCategory, "\n            Location: ").concat(appointmentData.location, "\n            Notes: ").concat(appointmentData.notes || 'None'));
        // Using WhatsApp Web API
        window.open("https://wa.me/?text=".concat(text), '_blank');
    };
    return AppointmentBookingApp;
}());
// Initialize the app when the DOM is loaded
document.addEventListener('DOMContentLoaded', function () {
    new AppointmentBookingApp();
});