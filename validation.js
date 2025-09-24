document.addEventListener('DOMContentLoaded', () => {

    // Helper functions for Local Storage
    const getTasks = () => JSON.parse(localStorage.getItem('tasks')) || [];
    const saveTasks = (tasks) => localStorage.setItem('tasks', JSON.stringify(tasks));
    const getUsers = () => JSON.parse(localStorage.getItem('users')) || [];

    // --- Authentication Logic (for signup.html and login.html) ---
    if (window.location.pathname.includes('index.html') || window.location.pathname.includes('login.html')) {
        const form = document.getElementById('form');
        const email_input = document.getElementById('email-input');
        const password_input = document.getElementById('password-input');
        const error_message = document.getElementById('error-message');
        const firstname_input = document.getElementById('firstname-input');
        const repeat_password_input = document.getElementById('repeat-password-input');
        const isSignupPage = !!firstname_input;

        const getValidationErrors = () => {
            if (isSignupPage) {
                return getSignupFormErrors(firstname_input.value, email_input.value, password_input.value, repeat_password_input.value);
            } else {
                return getLoginFormErrors(email_input.value, password_input.value);
            }
        };

        const getSignupFormErrors = (firstname, email, password, repeatPassword) => {
            const errors = [];
            if (!firstname) errors.push('Firstname is required');
            if (!email) errors.push('Email is required');
            if (!password) errors.push('Password is required');
            if (password && password.length < 8) errors.push('Password must have at least 8 characters');
            if (password !== repeatPassword) errors.push('Passwords do not match');
            return errors;
        };

        const getLoginFormErrors = (email, password) => {
            const errors = [];
            if (!email) errors.push('Email is required');
            if (!password) errors.push('Password is required');
            return errors;
        };

        const setInputClasses = () => {
            document.querySelectorAll('input').forEach(input => input.parentElement.classList.remove('incorrect'));
            if (!isSignupPage) {
                if (!email_input.value) email_input.parentElement.classList.add('incorrect');
                if (!password_input.value) password_input.parentElement.classList.add('incorrect');
            } else {
                if (!firstname_input.value) firstname_input.parentElement.classList.add('incorrect');
                if (!email_input.value) email_input.parentElement.classList.add('incorrect');
                if (!password_input.value || (password_input.value && password_input.value.length < 8)) password_input.parentElement.classList.add('incorrect');
                if (password_input.value !== repeat_password_input.value) {
                    password_input.parentElement.classList.add('incorrect');
                    repeat_password_input.parentElement.classList.add('incorrect');
                }
            }
        };

        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                const errors = getValidationErrors();
                setInputClasses();
                error_message.innerText = '';
                if (errors.length > 0) {
                    error_message.innerText = errors.join(". ");
                    return;
                }
                if (isSignupPage) {
                    const users = getUsers();
                    const userExists = users.find(u => u.email === email_input.value);
                    if (userExists) {
                        error_message.innerText = 'Account with this email already exists.';
                    } else {
                        users.push({ firstname: firstname_input.value, email: email_input.value, password: password_input.value });
                        localStorage.setItem('users', JSON.stringify(users));
                        alert('Signup successful! Redirecting to login.');
                        window.location.href = 'login.html';
                    }
                } else {
                    const users = getUsers();
                    const user = users.find(u => u.email === email_input.value && u.password === password_input.value);
                    if (user) {
                        localStorage.setItem('currentUser', user.email);
                        window.location.href = 'dashboard.html';
                    } else {
                        error_message.innerText = 'Invalid email or password.';
                        setInputClasses();
                    }
                }
            });

            document.querySelectorAll('input').forEach(input => {
                input.addEventListener('input', () => {
                    input.parentElement.classList.remove('incorrect');
                    error_message.innerText = '';
                });
            });
        }
    }

    // --- Dashboard Logic (for dashboard.html) ---
    if (window.location.pathname.includes('dashboard.html')) {
        const currentUser = localStorage.getItem('currentUser');
        if (!currentUser) {
            window.location.href = 'login.html';
            return;
        }
        const logoutBtn = document.getElementById('logout-btn');
        const taskForm = document.getElementById('task-form');
        const taskTitleInput = document.getElementById('task-title');
        const taskDescInput = document.getElementById('task-description');
        const taskDateInput = document.getElementById('task-due-date');
        const taskPriorityInput = document.getElementById('task-priority');
        const taskList = document.getElementById('task-list');

        const renderTasks = () => {
            taskList.innerHTML = '';
            const allTasks = getTasks();
            const userTasks = allTasks.filter(task => task.userEmail === currentUser);

            userTasks.forEach(task => {
                const taskCard = document.createElement('div');
                const completedClass = task.completed ? 'completed' : '';
                taskCard.className = `task-card ${task.priority} ${completedClass}`;
                taskCard.innerHTML = `
                    <h3>${task.title}</h3>
                    <p>${task.description}</p>
                    <p class="due-date">Due: ${task.dueDate}</p>
                    <div class="task-actions">
                        <button class="delete-btn" data-id="${task.id}">
                            <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 0 24 24" width="24px" fill="#000000">
                                <path d="M0 0h24v24H0V0z" fill="none"/>
                                <path d="M16 9v10H8V9h8m-1.5-6h-5l-1 1H5v2h14V4h-3.5l-1-1zM18 7H6v12c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7z"/>
                            </svg>
                        </button>
                        ${!task.completed ? `<button class="complete-btn" data-id="${task.id}">Complete</button>` : ''}
                    </div>
                `;
                taskList.appendChild(taskCard);
            });
            addDeleteListeners();
            addCompleteListeners();
        };

        const addDeleteListeners = () => {
            document.querySelectorAll('.delete-btn').forEach(button => {
                button.addEventListener('click', (e) => {
                    const taskId = parseInt(button.dataset.id); // Get ID directly from the button
                    const tasks = getTasks().filter(task => task.id !== taskId);
                    saveTasks(tasks);
                    renderTasks();
                });
            });
        };
        
        const addCompleteListeners = () => {
            document.querySelectorAll('.complete-btn').forEach(button => {
                button.addEventListener('click', (e) => {
                    const taskId = parseInt(button.dataset.id); // Get ID directly from the button
                    markTaskAsComplete(taskId);
                });
            });
        };
        
        const markTaskAsComplete = (taskId) => {
            const tasks = getTasks();
            const updatedTasks = tasks.map(task => {
                if (task.id === taskId) {
                    task.completed = true;
                }
                return task;
            });
            saveTasks(updatedTasks);
            renderTasks();
        };

        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            localStorage.removeItem('currentUser');
            window.location.href = 'login.html';
        });

        if (taskForm) {
            taskForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const newTask = {
                    id: Date.now(),
                    userEmail: currentUser,
                    title: taskTitleInput.value,
                    description: taskDescInput.value,
                    dueDate: taskDateInput.value,
                    priority: taskPriorityInput.value,
                    completed: false
                };
                const tasks = getTasks();
                tasks.push(newTask);
                saveTasks(tasks);
                renderTasks();
                taskForm.reset();
            });
        }
        renderTasks();
    }
    
    // --- Profile Page Logic (for profile.html) ---
    if (window.location.pathname.includes('profile.html')) {
        const currentUserEmail = localStorage.getItem('currentUser');
        if (!currentUserEmail) {
            window.location.href = 'login.html';
            return;
        }
        const users = getUsers();
        const currentUser = users.find(user => user.email === currentUserEmail);
        const profilePhoto = document.getElementById('profile-photo');
        const photoUpload = document.getElementById('photo-upload');

        if (currentUser) {
            document.getElementById('profile-firstname').textContent = currentUser.firstname;
            document.getElementById('profile-email').textContent = currentUser.email;

            if (currentUser.photo) {
                profilePhoto.src = currentUser.photo;
            } else {
                profilePhoto.src = 'default-profile.png';
            }
        } else {
            console.error('User data not found in local storage. Redirecting...');
            window.location.href = 'login.html';
            return;
        }

        photoUpload.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(event) {
                    const base64String = event.target.result;
                    
                    const updatedUsers = getUsers().map(user => {
                        if (user.email === currentUserEmail) {
                            user.photo = base64String; 
                        }
                        return user;
                    });
                    localStorage.setItem('users', JSON.stringify(updatedUsers));
                    
                    profilePhoto.src = base64String;
                };
                reader.readAsDataURL(file);
            }
        });

        const logoutBtn = document.getElementById('logout-btn');
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            localStorage.removeItem('currentUser');
            window.location.href = 'login.html';
        });
    }

    // --- Progress Page Logic (for progress.html) ---
    if (window.location.pathname.includes('progress.html')) {
        const currentUser = localStorage.getItem('currentUser');
        if (!currentUser) {
            window.location.href = 'login.html';
            return;
        }
        const tasks = getTasks().filter(task => task.userEmail === currentUser);
        const totalTasks = tasks.length;
        const completedTasks = tasks.filter(task => task.completed).length;
        const upcomingTasks = tasks.filter(task => !task.completed).length;

        document.getElementById('total-tasks').textContent = totalTasks;
        document.getElementById('completed-tasks').textContent = completedTasks;
        document.getElementById('upcoming-tasks').textContent = upcomingTasks;

        const upcomingDeadlinesList = document.getElementById('upcoming-deadlines-list');
        const today = new Date().toISOString().slice(0, 10);
        const upcomingTasksData = tasks.filter(task => task.dueDate >= today).sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));

        if (upcomingTasksData.length > 0) {
            upcomingDeadlinesList.innerHTML = '';
            upcomingTasksData.forEach(task => {
                const li = document.createElement('li');
                li.className = `deadline-item ${task.priority}`;
                li.innerHTML = `
                    <span>${task.title}</span>
                    <span>Due: ${task.dueDate}</span>
                `;
                upcomingDeadlinesList.appendChild(li);
            });
        } else {
            upcomingDeadlinesList.innerHTML = '<li>No upcoming deadlines.</li>';
        }

        const logoutBtn = document.getElementById('logout-btn');
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            localStorage.removeItem('currentUser');
            window.location.href = 'login.html';
        });
    }
});