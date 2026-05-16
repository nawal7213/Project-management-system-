// Login Functionality
const loginForm = document.getElementById('loginForm');
const loginMessage = document.getElementById('loginMessage');

loginForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    if(email && password) {
        loginMessage.innerHTML = 'Login Successful!';
        loginMessage.style.color = 'green';
    } else {
        loginMessage.innerHTML = 'Invalid Credentials';
        loginMessage.style.color = 'red';
    }
});

// Project Management
const projectForm = document.getElementById('projectForm');
const projectList = document.getElementById('projectList');
const totalProjects = document.getElementById('totalProjects');

let projectCount = 0;
projectForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const projectName = document.getElementById('projectName').value;
    const projectDescription = document.getElementById('projectDescription').value;
    const startDate = document.getElementById('startDate').value;
    const endDate = document.getElementById('endDate').value;

    const projectDiv = document.createElement('div');
    projectDiv.classList.add('project-item');

    projectDiv.innerHTML = `
        <h3>${projectName}</h3>
        <p>${projectDescription}</p>
        <p><strong>Start:</strong> ${startDate}</p>
        <p><strong>End:</strong> ${endDate}</p>
    `;

    projectList.appendChild(projectDiv);

    projectCount++;
    totalProjects.innerText = projectCount;

    projectForm.reset();
});
// Task Management
const taskForm = document.getElementById('taskForm');
const taskList = document.getElementById('taskList');

const completedTasks = document.getElementById('completedTasks');
const pendingTasks = document.getElementById('pendingTasks');
const reportCompleted = document.getElementById('reportCompleted');
const reportPending = document.getElementById('reportPending');
const progressPercent = document.getElementById('progressPercent');

let completedCount = 0;
let pendingCount = 0;
let totalTaskCount = 0;

function updateReports() {
    completedTasks.innerText = completedCount;
    pendingTasks.innerText = pendingCount;

    reportCompleted.innerText = completedCount;
    reportPending.innerText = pendingCount;

    let progress = 0;

    if(totalTaskCount > 0) {
        progress = (completedCount / totalTaskCount) * 100;
    }

    progressPercent.innerText = progress.toFixed(0) + '%';
}


taskForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const taskName = document.getElementById('taskName').value;
    const assignedUser = document.getElementById('assignedUser').value;
    const deadline = document.getElementById('deadline').value;
    const taskStatus = document.getElementById('taskStatus').value;

    const taskDiv = document.createElement('div');
    taskDiv.classList.add('task-item');

    taskDiv.innerHTML = `
        <h3>${taskName}</h3>
        <p><strong>Assigned To:</strong> ${assignedUser}</p>
        <p><strong>Deadline:</strong> ${deadline}</p>
        <p><strong>Status:</strong> ${taskStatus}</p>
    `;

    taskList.appendChild(taskDiv);

    totalTaskCount++;

    if(taskStatus === 'Completed') {
        completedCount++;
    } else {
        pendingCount++;
    }

    updateReports();

    taskForm.reset();
});
