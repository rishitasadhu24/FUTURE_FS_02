const leadForm = document.getElementById('leadForm');

const leadTableBody = document.getElementById('leadTableBody');

let leads = JSON.parse(localStorage.getItem('leads')) || [];

function updateStats(){

    document.getElementById('totalLeads').textContent =
    leads.length;

    document.getElementById('newLeads').textContent =
    leads.filter(lead => lead.status === 'New').length;

    document.getElementById('convertedLeads').textContent =
    leads.filter(lead => lead.status === 'Converted').length;

}

function displayLeads(){

    leadTableBody.innerHTML = '';

    leads.forEach((lead, index) => {

        const row = document.createElement('tr');

        row.innerHTML = `
            <td>${lead.name}</td>
            <td>${lead.email}</td>
            <td>${lead.status}</td>
            <td>${lead.notes}</td>
            <td>
                <button
                class="delete-btn"
                onclick="deleteLead(${index})">
                Delete
                </button>
            </td>
        `;

        leadTableBody.appendChild(row);

    });

    updateStats();

}

leadForm.addEventListener('submit', function(e){

    e.preventDefault();

    const lead = {

        name:document.getElementById('name').value,

        email:document.getElementById('email').value,

        status:document.getElementById('status').value,

        notes:document.getElementById('notes').value

    };

    leads.push(lead);

    localStorage.setItem('leads', JSON.stringify(leads));

    displayLeads();

    leadForm.reset();

});

function deleteLead(index){

    leads.splice(index, 1);

    localStorage.setItem('leads', JSON.stringify(leads));

    displayLeads();

}

displayLeads();