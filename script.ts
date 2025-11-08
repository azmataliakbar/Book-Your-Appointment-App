// Appointment interface to define the structure
interface Appointment {
    fullName: string;
    email: string;
    phone?: string;
    date: string;
    time: string;
    category: string;
    location: string;
    notes?: string;
}

// Main class for appointment booking
class AppointmentBookingApp {
    private form: HTMLFormElement;
    private summaryDiv: HTMLElement;
    
    constructor() {
        this.form = document.getElementById('appointmentForm') as HTMLFormElement;
        this.summaryDiv = document.getElementById('summary') as HTMLElement;
        
        this.initEventListeners();
        this.loadFromLocalStorage();
        this.updateSummary();
    }
    
    private initEventListeners(): void {
        // Form submission
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));
        
        // Form inputs change
        const inputs = this.form.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('change', () => {
                this.saveToLocalStorage();
                this.updateSummary();
            });
        });
        
        // Share buttons
        const emailShareBtn = document.getElementById('emailShareBtn') as HTMLButtonElement;
        const whatsappShareBtn = document.getElementById('whatsappShareBtn') as HTMLButtonElement;
        
        emailShareBtn?.addEventListener('click', () => this.shareViaEmail());
        whatsappShareBtn?.addEventListener('click', () => this.shareViaWhatsApp());
    }
    
    private handleSubmit(e: Event): void {
        e.preventDefault();
        
        if (this.validateForm()) {
            this.saveToLocalStorage();
            alert('Appointment booked successfully!');
            this.updateSummary();
        }
    }
    
    private validateForm(): boolean {
        let isValid = true;
        const requiredFields = this.form.querySelectorAll('[required]');
        
        requiredFields.forEach(field => {
            const input = field as HTMLInputElement;
            if (!input.value.trim()) {
                isValid = false;
                input.classList.add('error');
            } else {
                input.classList.remove('error');
            }
        });
        
        return isValid;
    }
    
    private saveToLocalStorage(): void {
        const formData = new FormData(this.form);
        const appointmentData: Appointment = {
            fullName: formData.get('fullName') as string,
            email: formData.get('email') as string,
            phone: formData.get('phone') as string,
            date: formData.get('date') as string,
            time: formData.get('time') as string,
            category: formData.get('category') as string,
            location: formData.get('location') as string,
            notes: formData.get('notes') as string
        };
        
        localStorage.setItem('appointmentData', JSON.stringify(appointmentData));
    }
    
    private loadFromLocalStorage(): void {
        const savedData = localStorage.getItem('appointmentData');
        if (savedData) {
            const appointmentData: Appointment = JSON.parse(savedData);
            
            (document.getElementById('fullName') as HTMLInputElement).value = appointmentData.fullName;
            (document.getElementById('email') as HTMLInputElement).value = appointmentData.email;
            (document.getElementById('phone') as HTMLInputElement).value = appointmentData.phone || '';
            (document.getElementById('date') as HTMLInputElement).value = appointmentData.date;
            (document.getElementById('time') as HTMLInputElement).value = appointmentData.time;
            (document.querySelector(`input[name="category"][value="${appointmentData.category}"]`) as HTMLInputElement).checked = true;
            (document.getElementById('location') as HTMLInputElement).value = appointmentData.location;
            (document.getElementById('notes') as HTMLTextAreaElement).value = appointmentData.notes || '';
        }
    }
    
    private updateSummary(): void {
        const formData = new FormData(this.form);
        const appointmentData: Appointment = {
            fullName: formData.get('fullName') as string,
            email: formData.get('email') as string,
            phone: formData.get('phone') as string,
            date: formData.get('date') as string,
            time: formData.get('time') as string,
            category: formData.get('category') as string,
            location: formData.get('location') as string,
            notes: formData.get('notes') as string
        };
        
        if (!appointmentData.fullName && !appointmentData.email && !appointmentData.date) {
            this.summaryDiv.innerHTML = '<p>No appointment details available. Please fill in the form.</p>';
            return;
        }
        
        // Format category for display
        const categoryMap: { [key: string]: string } = {
            'office': 'Office',
            'bank': 'Bank',
            'clinic': 'Clinic',
            'hospital': 'Hospital',
            'softwarehouse': 'Software House',
            'others': 'Others'
        };
        
        const formattedCategory = categoryMap[appointmentData.category] || appointmentData.category;
        
        this.summaryDiv.innerHTML = `
            <h3>Appointment Summary</h3>
            <p><strong>Name:</strong> ${appointmentData.fullName}</p>
            <p><strong>Email:</strong> ${appointmentData.email}</p>
            <p><strong>Phone:</strong> ${appointmentData.phone || 'Not provided'}</p>
            <p><strong>Date:</strong> ${appointmentData.date}</p>
            <p><strong>Time:</strong> ${appointmentData.time}</p>
            <p><strong>Category:</strong> ${formattedCategory}</p>
            <p><strong>Location:</strong> ${appointmentData.location}</p>
            <p><strong>Notes:</strong> ${appointmentData.notes || 'None'}</p>
        `;
    }
    
    private shareViaEmail(): void {
        const formData = new FormData(this.form);
        const appointmentData: Appointment = {
            fullName: formData.get('fullName') as string,
            email: formData.get('email') as string,
            phone: formData.get('phone') as string,
            date: formData.get('date') as string,
            time: formData.get('time') as string,
            category: formData.get('category') as string,
            location: formData.get('location') as string,
            notes: formData.get('notes') as string
        };
        
        // Format category for display
        const categoryMap: { [key: string]: string } = {
            'office': 'Office',
            'bank': 'Bank',
            'clinic': 'Clinic',
            'hospital': 'Hospital',
            'softwarehouse': 'Software House',
            'others': 'Others'
        };
        
        const formattedCategory = categoryMap[appointmentData.category] || appointmentData.category;
        
        const subject = encodeURIComponent(`Appointment Details for ${appointmentData.fullName}`);
        const body = encodeURIComponent(
            `Appointment Details:\n\n` +
            `Name: ${appointmentData.fullName}\n` +
            `Email: ${appointmentData.email}\n` +
            `Phone: ${appointmentData.phone || 'Not provided'}\n` +
            `Date: ${appointmentData.date}\n` +
            `Time: ${appointmentData.time}\n` +
            `Category: ${formattedCategory}\n` +
            `Location: ${appointmentData.location}\n` +
            `Notes: ${appointmentData.notes || 'None'}`
        );
        
        window.location.href = `mailto:?subject=${subject}&body=${body}`;
    }
    
    private shareViaWhatsApp(): void {
        const formData = new FormData(this.form);
        const appointmentData: Appointment = {
            fullName: formData.get('fullName') as string,
            email: formData.get('email') as string,
            phone: formData.get('phone') as string,
            date: formData.get('date') as string,
            time: formData.get('time') as string,
            category: formData.get('category') as string,
            location: formData.get('location') as string,
            notes: formData.get('notes') as string
        };
        
        // Format category for display
        const categoryMap: { [key: string]: string } = {
            'office': 'Office',
            'bank': 'Bank',
            'clinic': 'Clinic',
            'hospital': 'Hospital',
            'softwarehouse': 'Software House',
            'others': 'Others'
        };
        
        const formattedCategory = categoryMap[appointmentData.category] || appointmentData.category;
        
        const text = encodeURIComponent(
            `Appointment Details:\n\n` +
            `Name: ${appointmentData.fullName}\n` +
            `Email: ${appointmentData.email}\n` +
            `Phone: ${appointmentData.phone || 'Not provided'}\n` +
            `Date: ${appointmentData.date}\n` +
            `Time: ${appointmentData.time}\n` +
            `Category: ${formattedCategory}\n` +
            `Location: ${appointmentData.location}\n` +
            `Notes: ${appointmentData.notes || 'None'}`
        );
        
        // Using WhatsApp Web API
        window.open(`https://wa.me/?text=${text}`, '_blank');
    }
}

// Initialize the app when the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new AppointmentBookingApp();
});