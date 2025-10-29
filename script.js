// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCzQue77h7EYnjUPyQJAG8aB9x6wXZdzG0",
  authDomain: "saylani-admission-form-99019.firebaseapp.com",
  projectId: "saylani-admission-form-99019",
  storageBucket: "saylani-admission-form-99019.appspot.com",
  messagingSenderId: "680103053143",
  appId: "1:680103053143:web:b6d1edba47e1b9abd0e012"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

// Show alert function
function showAlert(message, type) {
  const alert = document.getElementById('alert');
  alert.textContent = message;
  alert.classList.add(type);
  
  setTimeout(() => {
    alert.classList.remove(type);
    alert.textContent = '';
  }, 3000);
}

// Form submission handling
document.getElementById('registration-form').addEventListener('submit', async function (e) {
  e.preventDefault();

  const submitBtn = document.getElementById('submit-btn');
  submitBtn.disabled = true;
  submitBtn.textContent = 'Submitting...';

  try {
    // Get form values
    const formData = {
      country: document.getElementById('country').value,
      city: document.getElementById('city').value,
      course: document.getElementById('course').value,
      proficiency: document.getElementById('proficiency').value,
      fullname: document.getElementById('fullname').value,
      fathername: document.getElementById('fathername').value,
      email: document.getElementById('email').value,
      phone: document.getElementById('phone').value,
      cnic: document.getElementById('cnic').value,
      fatherCnic: document.getElementById('fatherCnic') ? document.getElementById('fatherCnic').value : '',
      dob: document.getElementById('dob').value,
      gender: document.getElementById('gender').value,
      laptop: document.getElementById('laptop').value,
      qualification: document.getElementById('qualification').value,
      picture: document.getElementById('picture').files[0] ? document.getElementById('picture').files[0].name : '',
      timestamp: new Date()
    };

    // Save to Firestore
    await db.collection('registrations').add(formData);

    // Success message
    showAlert('✅ Data stored successfully in Firestore!', 'success');

    // Reset form
    this.reset();
  } catch (error) {
    console.error('Error saving data: ', error);
    showAlert('❌ Error saving data. Please try again.', 'error');
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = 'Submit Registration';
  }
});

// Action buttons
const actionButtons = document.querySelectorAll('.action-btn');
actionButtons.forEach(button => {
  button.addEventListener('click', function () {
    actionButtons.forEach(btn => btn.classList.remove('active'));
    this.classList.add('active');
    alert(`You clicked: ${this.textContent}`);
  });
});

// CNIC formatting (5-7-1 format)
function formatCnicInput(input) {
  let v = input.value.replace(/\D/g, '');
  if (v.length > 5 && v.length <= 12) v = v.slice(0, 5) + '-' + v.slice(5);
  if (v.length > 13) v = v.slice(0, 5) + '-' + v.slice(5, 12) + '-' + v.slice(12, 13);
  input.value = v;
}

document.getElementById('cnic').addEventListener('input', function (e) {
  formatCnicInput(e.target);
});

const fatherCnicInput = document.getElementById('fatherCnic');
if (fatherCnicInput) {
  fatherCnicInput.addEventListener('input', function (e) {
    formatCnicInput(e.target);
  });
}

// City options based on country selection
document.getElementById('country').addEventListener('change', function () {
  const country = this.value;
  const citySelect = document.getElementById('city');
  citySelect.innerHTML = '<option value="">Select city</option>';

  let cities = [];
  if (country === 'Pakistan') {
    cities = ['Karachi', 'Lahore', 'Islamabad', 'Rawalpindi', 'Peshawar', 'Quetta', 'Multan', 'Faisalabad'];
  } else if (country === 'India') {
    cities = ['Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Kolkata', 'Hyderabad'];
  } else if (country === 'Turkey') {
    cities = ['Istanbul', 'Ankara', 'Izmir', 'Bursa', 'Antalya'];
  } else if (country === 'Yemen') {
    cities = ['Sana\'a', 'Aden', 'Taiz', 'Al Hudaydah', 'Ibb'];
  }

  if (cities.length === 0) {
    const option = document.createElement('option');
    option.value = '';
    option.textContent = 'No cities available';
    citySelect.appendChild(option);
  } else {
    cities.forEach(city => {
      const option = document.createElement('option');
      option.value = city;
      option.textContent = city;
      citySelect.appendChild(option);
    });
  }
});

// Student Portal button
document.querySelector('.student-portal-btn').addEventListener('click', function () {
  alert('Student Portal feature would open here in a real implementation');
});
